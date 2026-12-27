# Changelog

## 3.1.6 - 2026-12-28

### Changed
- Updated the frontend build toolchain to Vite 8.4.6.

### Fixed
- Fixed **Paste** staying disabled in other Matrix blocks’ menus after copying a block, until the page was reloaded.

## 3.1.5 - 2026-11-29

### Fixed
- Fixed cloning or copying a Matrix block using its last saved content instead of unsaved changes, such as reordered table rows. ([#31](https://github.com/verbb/smith/issues/31))
- Fixed cloning or copying a previously-selected Matrix block instead of the block whose menu was used. ([#15](https://github.com/verbb/smith/issues/15))

## 3.1.4 - 2026-10-22

### Changed
- Updated the frontend build toolchain to Vite 8.3.4.

## 3.1.3 - 2026-10-02

### Changed
- Updated the required version of `verbb/base` to 3.0.19.

### Fixed
- Fixed a low-severity information disclosure vulnerability.
- Fixed a low-severity authorization vulnerability.
- Fixed copied Matrix blocks being saved before their owner element was saved.
- Fixed Matrix entries being pasted into the wrong field.
- Fixed newly-added Matrix entries not being able to be copied or cloned.
- Fixed duplicate and keyboard-inaccessible Matrix actions.
- Fixed Smith assets loading on control panel pages where they aren’t needed.
- Fixed paste and clone errors not being shown in the control panel.
- Fixed Smith actions not appearing on newly-added Matrix blocks.

## 3.1.2 - 2026-09-14

### Changed
- Align documentation filenames with page titles and update internal links.
- Updated documentation for clearer, more consistent guidance.

## 3.1.0 - 2024-08-09

### Changed
- Now requires Craft 5.1+.

### Fixed
- Fix an issue when cloning and pasting blocks, where the source field would have their blocks duplicated.
- Fix an error working with non-primary site elements.

## 3.0.0 - 2024-05-18

### Changed
- Now requires PHP `8.2.0+`.
- Now requires Craft `5.0.0+`.

## 2.0.2 - 2025-07-18

### Changed
- Update non-English translations.
- Update English translations.

## 2.0.1 - 2024-04-10

### Fixed
- Fix plugin not working correctly in element slide-out editors.

## 2.0.0 - 2022-06-03

### Changed
- Now requires PHP `8.0.2+`.
- Now requires Craft `4.0.0+`.

## 1.2.3 - 2022-04-04

### Fixed
- Add support for cloning complex Matrix fields, when nested in Super Table fields.

## 1.2.2 - 2022-04-02

### Fixed
- Fix un-saved Super Table and Matrix combinations not being able to be cloned.

## 1.2.1 - 2022-03-24

### Fixed
- Fix an error when viewing a revision for an entry/element.

## 1.2.0 - 2022-01-11

### Changed
- Now requires Craft 3.7.31+.

### Fixed
- Fix compatibility with Craft 3.7.31.
- Fix potential error with MatrixMate and cloning blocks.

## 1.1.14 - 2021-05-30

### Fixed
- Fix cloned or pasted block not always appearing in some instances.
- Fix incorrectly rendering Matrix blocks for Craft 3.5+.

## 1.1.13 - 2021-03-17

### Fixed
- Fix translations not working.

## 1.1.12 - 2021-01-19

### Fixed
- Fix cloned blocks on un-saved elements not always appearing after cloned source block.
- Fix potentially incorrect blocks being cloned.

## 1.1.11 - 2021-01-15

### Fixed
- Fix being unable to clone or copy/paste unsaved blocks.

## 1.1.10 - 2020-10-21

### Fixed
- Fix error when cloning or pasting blocks where multiple Matrix fields with the same handle existed.

## 1.1.9 - 2020-10-18

### Fixed
- Fix nested Matrix + Super Table fields, where excessively large POST data was being sent to the server.

## 1.1.8 - 2020-09-05

### Fixed
- Fix pasting into new matrix fields, not using the correct `placeholderKey` for the destination field.

## 1.1.7 - 2020-08-31

### Fixed
- Fix error when selecting one or multiple blocks and trying to copy.

## 1.1.6 - 2020-08-10

### Changed
- Updated handling to cater for the latest changes in Matrix and Super Table, with `placeholderKey`.
- Now requires Craft 3.4.30+.

## 1.1.5 - 2020-07-26

### Fixed
- Fix paste-checks not being done each time the menu is opened. Causing previously-copied blocks (from other fields) to show they can be pasted.
- Fix being unable to post for Super Table in Matrix fields.
- Fix JS error in Safari

## 1.1.4 - 2020-07-23

### Fixed
- Fix being unable to clone Matrix blocks when they contained a Super Table Field.
- Fix being unable to clone Matrix blocks when in Neo fields.
- Fix menu option not being added for Matrix blocks nested in Super Table or Neo fields.
- Fix newly cloned blocks when nested in Super Table or Neo fields not cloning properly.
- Fix Neo support to allow for nested Matrix fields more than 2 levels deep.

## 1.1.3 - 2020-04-16

### Fixed
- Fix logging error `Call to undefined method setFileLogging()`.

## 1.1.2 - 2020-04-15

### Changed
- File logging now checks if the overall Craft app uses file logging.
- Log files now only include `GET` and `POST` additional variables.

## 1.1.1 - 2020-02-12

### Fixed
- Fix issue with pasting blocks.

## 1.1.0 - 2020-02-11

### Added
- Add Craft 3.4 support.

### Changed
- Now requires Craft 3.4+.

## 1.0.0 - 2019-04-14

- Initial release.
