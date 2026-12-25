// ==========================================================================

// Smith Plugin for Craft CMS
// Author: Verbb - https://verbb.io/

// ==========================================================================

if (typeof Craft.Smith === typeof undefined) {
    Craft.Smith = {};
}

(function($) {

Craft.Smith.Init = Garnish.Base.extend({
    init: function(options) {
        // Initialize Smith on new Matrix entries
        Garnish.on(Craft.MatrixInput, 'entryAdded', $.proxy(this, 'entryAdded'));

        // Initialize again when opening an element slideout
        Garnish.on(Craft.CpScreenSlideout, 'load', this.initSmith.bind(this));

        this.initSmith();
    },

    initSmith: function() {
        Garnish.requestAnimationFrame($.proxy(function() {
            var $matrixFields = Garnish.$doc.find('.matrix-field');

            for (var i = 0; i < $matrixFields.length; i++) {
                var $matrixField = $($matrixFields[i]);
                var $matrixBlocks = $matrixField.find('> .blocks > .matrixblock');

                for (var j = 0; j < $matrixBlocks.length; j++) {
                    var $matrixBlock = $($matrixBlocks[j]);
                    this.addMenu($matrixField, $matrixBlock);
                }
            }
        }, this));
    },

    entryAdded: function(e, attempt) {
        attempt = attempt || 0;

        Garnish.requestAnimationFrame($.proxy(function() {
            var $matrixField = e.target.$container;
            var $matrixBlock = $(e.$entry);

            if (!this.addMenu($matrixField, $matrixBlock) && attempt < 60) {
                this.entryAdded(e, attempt + 1);
            }
        }, this));
    },

    addMenu: function($matrixField, $matrixBlock) {
        if ($matrixBlock.hasClass('static') || $matrixBlock.data('renderedSmith')) {
            return true;
        }

        var blockInstance = $matrixBlock.data('entry');

        if (!blockInstance) {
            return false;
        }

        // Craft 5.7+ provides its own Matrix copy, paste and duplicate actions.
        if (blockInstance.$actionMenu.find('[data-action="copy"]').length) {
            $matrixBlock.data('renderedSmith', true);

            return true;
        }

        new Craft.Smith.Menu($matrixField, $matrixBlock);

        return true;
    },
});

Craft.Smith.Menu = Garnish.Base.extend({
    init: function($matrixField, $matrixBlock) {
        this.$matrixField = $matrixField;
        this.$matrixBlock = $matrixBlock;

        if (this.$matrixBlock.data('renderedSmith')) {
            return;
        }

        this.blockInstance = this.$matrixBlock.data('entry');

        // Keep track of the delete option - we want to insert before that
        var $deleteOption = this.blockInstance.$actionMenu.find('[data-action="delete"]').parents('ul');

        // Create our buttons
        this.$copyBtn = this._createActionButton('copy', 'Copy');
        this.$pasteBtn = this._createActionButton('paste', 'Paste');
        this.$cloneBtn = this._createActionButton('clone', 'Clone');

        // Add new menu items to the DOM
        const $ul = $('<ul/>');
        this.$copyBtn.appendTo($ul).wrap('<li/>');
        this.$pasteBtn.appendTo($ul).wrap('<li/>');
        this.$cloneBtn.appendTo($ul).wrap('<li/>');
        $ul.insertBefore($deleteOption);
        $('<hr class="padded">').insertBefore($deleteOption);

        this.addListener(this.$copyBtn, 'activate', this.handleClick);
        this.addListener(this.$pasteBtn, 'activate', this.handleClick);
        this.addListener(this.$cloneBtn, 'activate', this.handleClick);

        // Perform some checks
        this.checkPaste();

        // Blocks can be copied from another block's menu or another tab, so check again each time this menu opens
        this.blockInstance.actionDisclosure.on('show', $.proxy(this, 'checkPaste'));

        // Prevent double-binding
        this.$matrixBlock.data('renderedSmith', true);
    },

    _createActionButton: function(action, label) {
        return $('<button/>', {
            type: 'button',
            class: 'menu-item',
            'data-action': action,
        }).append($('<span/>', {
            class: 'menu-item-label',
            text: Craft.t('app', label),
        }));
    },

    handleClick: function(e) {
        var $option = $(e.currentTarget);

        if ($option.hasClass('disabled') || $option.hasClass('sel')) {
            return;
        }

        if ($option.data('action') == 'copy') {
            this.copyBlock(e);
        }

        if ($option.data('action') == 'paste') {
            this.pasteBlock(e);
        }

        if ($option.data('action') == 'clone') {
            this.cloneBlock(e);
        }

        this.blockInstance.actionDisclosure.hide();
    },


    checkPaste: function() {
        var canPaste = false;

        try {
            var data = JSON.parse(localStorage.getItem('smith:block'));
            var matrixField = this.$matrixField.data('matrix');
            var sourceFieldId = Number(data && data.fieldId);
            var targetFieldId = Number(matrixField.settings.fieldId);

            // Only allow copy data from the same Matrix field
            if (Number.isInteger(sourceFieldId) && sourceFieldId === targetFieldId) {
                canPaste = true;
            }
        } catch(e) { }

        if (!canPaste) {
            this.$pasteBtn.disable();
        } else {
            this.$pasteBtn.enable();
        }
    },

    copyBlock: function(e) {
        var elementEditor = this.$matrixField.data('matrix').elementEditor;
        var saveChanges = Promise.resolve();

        // Save any pending changes first, so the copy includes them
        if (elementEditor && typeof elementEditor.checkForm === 'function') {
            saveChanges = Promise.resolve(elementEditor.checkForm());
        }

        saveChanges
            .then(() => {
                var data = this._serializeBlocks();

                localStorage.setItem('smith:block', JSON.stringify(data));

                var count = data.blocks.length;
                var message = count == 1 ? '1 block copied' : '{n} blocks copied';

                Craft.cp.displayNotice(Craft.t('app', message, { n: count }));

                this.checkPaste();
            })
            .catch((error) => {
                this._displayPasteError(error);
            });
    },

    pasteBlock: function(e, data) {
        var $spinner;

        try {
            if (!data) {
                var data = JSON.parse(localStorage.getItem('smith:block'));
            }

            var $blockContainer = this.$matrixField.find('.blocks');
            $spinner = $('<div class="spinner smith-spinner"></div>').insertAfter(this.$matrixBlock);

            // Get the Matrix field JS instance
            var matrixField = this.$matrixField.data('matrix');

            if (!matrixField.canAddMoreEntries(data.blocks.length)) {
                Craft.cp.displayError(Craft.t(
                    'app',
                    'Entry could not be added. Maximum number of entries reached.'
                ));
                $spinner.remove();
                return;
            }

            // Figure out the next block, to instruct Matrix to insert before that one
            var $insertBefore = $spinner;

            var prepareDraft = Promise.resolve();

            if (matrixField.elementEditor) {
                prepareDraft = matrixField.elementEditor.setFormValue(
                    matrixField.settings.baseInputName,
                    '*'
                );
            }

            prepareDraft
                .then(() => {
                    var queue = matrixField.elementEditor && matrixField.elementEditor.queue ?
                        matrixField.elementEditor.queue :
                        Craft.queue;

                    return queue.push(() => {
                        // Add in information about where we're pasting into
                        data.target = {
                            fieldId: matrixField.settings.fieldId,
                            ownerId: matrixField.settings.ownerId,
                            ownerElementType: matrixField.settings.ownerElementType,
                            siteId: matrixField.settings.siteId,
                            namespace: matrixField.settings.namespace,
                        };

                        // Use the latest saved version of each block, now that the draft is saved
                        data.blocks.forEach((block) => {
                            block.id = this._getDraftElementId(matrixField, block.id);
                        });

                        // Fetch the blocks, rendered with values
                        return Craft.sendActionRequest('POST', 'smith/field/render-matrix-blocks', { data })
                            .then((response) => {
                                var pauseEditor = matrixField.elementEditor ? matrixField.elementEditor.pause() : Promise.resolve();

                                return pauseEditor
                                    .then(() => {
                                        for (var i = 0; i < response.data.blocks.length; i++) {
                                            var blockData = response.data.blocks[i];

                                            const $entry = $(blockData.blockHtml);

                                            $entry.insertBefore($insertBefore);

                                            matrixField.trigger('entryAdded', {
                                                $entry: $entry,
                                            });

                                            Craft.initUiElements($entry.children('.fields'));
                                            Craft.appendHeadHtml(blockData.headHtml);
                                            Craft.appendBodyHtml(blockData.bodyHtml);

                                            new Craft.MatrixInput.Entry(matrixField, $entry);

                                            matrixField.entrySort.addItems($entry);
                                            matrixField.entrySelect.addItems($entry);
                                            matrixField.updateAddEntryBtn();
                                        }
                                    })
                                    .finally(() => {
                                        if (matrixField.elementEditor) {
                                            matrixField.elementEditor.resume();
                                        }
                                    });
                            });
                    });
                })
                .catch((error) => {
                    this._displayPasteError(error);
                })
                .finally(() => {
                    $spinner.remove();
                });
        } catch(error) {
            if ($spinner) {
                $spinner.remove();
            }

            this._displayPasteError(error);
        }
    },

    _displayPasteError: function(error) {
        var message = error && error.response && error.response.data ?
            error.response.data.message :
            null;

        Craft.cp.displayError(
            message || Craft.t('app', 'An error occurred while processing your request.')
        );

        console.error(error);
    },

    cloneBlock: function(e) {
        var data = this._serializeBlocks();

        this.pasteBlock(e, data);
    },

    _getDraftElementId: function(matrixField, id) {
        // The element editor saves edited nested entries as new elements owned by the draft
        if (id && matrixField.elementEditor && typeof matrixField.elementEditor.getDraftElementId === 'function') {
            return matrixField.elementEditor.getDraftElementId(id) || id;
        }

        return id;
    },

    _serializeBlocks: function() {
        var matrixField = this.$matrixField.data('matrix');
        var $selectedItems = matrixField.entrySelect.$selectedItems;

        var data = {
            fieldId: matrixField.settings.fieldId,
            blocks: []
        };

        // Only act on the selection when several blocks are selected and this block is one of them
        if ($selectedItems.length < 2 || !$selectedItems.is(this.$matrixBlock)) {
            $selectedItems = this.$matrixBlock;
        }

        for (var i = 0; i < $selectedItems.length; i++) {
            var $blockItem = $($selectedItems[i]);

            data.blocks.push({
                id: this._getDraftElementId(matrixField, $blockItem.data('id')),
                uid: $blockItem.data('uid'),
                fieldId: matrixField.settings.fieldId,
                entryTypeId: $blockItem.data('type-id'),
                ownerId: matrixField.settings.ownerId,
                ownerElementType: matrixField.settings.ownerElementType,
                siteId: matrixField.settings.siteId,
                namespace: matrixField.settings.namespace,
            });
        }

        return data;
    },
});


})(jQuery);
