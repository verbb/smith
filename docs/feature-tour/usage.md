# Usage
Smith adds these functions to the actions menu (the ellipsis button) in the top-right of each Matrix block.

:::tip
Craft 5.7 and later include their own copy, paste and duplicate actions for Matrix fields, so Smith does nothing on those versions and you can uninstall it.
:::

![Smith actions in a Matrix block menu](../../screenshots/smith-matrix-actions.png)

### Clone
To clone a block, select `Clone` in the actions menu for a block. This adds a new block straight after that one, with the content duplicated. To clone several blocks together, select them using the checkbox beside the actions menu in the top-right of each block, then select `Clone` in the actions menu for any of the selected blocks.

### Copy
To copy a block, select `Copy` in the actions menu for a block. You can also select multiple blocks to be copied using the checkbox beside the actions menu in the top-right of each block. Smith remembers which blocks you copied in your browser's local storage, for pasting later. Their content is read when you paste, so keep the original blocks until you've pasted them.

### Paste
To paste a single block, or multiple blocks, select `Paste` in the actions menu for a block. This pastes all copied blocks straight after that block.

You can only paste from blocks that were copied from the same Matrix field. However, this will work across entries and sections. You cannot copy blocks from one matrix field to another (the blocks will most likely be different).

## Reuse Content Between Entries

For example, open an entry with a Matrix field containing a heading and text block. Copy the block, open another entry using that same field, and paste it. Check the copied text, its position and any asset or entry relations, then save the destination entry.

Cloning is useful when the copy belongs on the same entry. Copy and paste is useful when it belongs elsewhere. A pasted block is separate content: edit its text on the destination entry and confirm the source still has its original text. Use the same Matrix field on both entries; a different field with a similar label is not a compatible destination.
