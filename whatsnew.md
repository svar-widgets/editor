## 2.7.2

- Using Svelte Core v2.6.3

## 2.7.1

- Using Svelte Core v2.6.2

### Fixes

- Event and hotkey props of Editor and Form are missing in the type definitions
- The `format` prop of the ReadOnly section is missing in the type definitions
- Editor locales have no type definitions

## 2.7.0

- TinyMCE and CodeMirror sections
- File attachments section
- fullscreen layout option
- ability to register form items for the `readonly` mode

## 2.6.1

- Using React Core v2.6.1

## 2.6.0

### Fixes

- Sidebar Editor closes when clicking popups of inner controls
- Support for multi-row toolbar
- Impossible to register Tabs/Segmented as Editor item to use for switching batches
- Incorrect height of Editor wth sidebar placement

## Editor 2.5.3

### Fixes

- Support for multi-row toolbar

## Editor 2.5.2

### Fixes

- Impossible to register Tabs/Segmented as Editor item to use for switching batches

## Editor 2.5.1

### Fixes

- Incorrect height of Editor wth sidebar placement

## Editor 2.5.0

- Using Svelte Core v2.5.0

## Editor 2.4.1

- Using Svelte Core v2.4.1

## Editor 2.4.0

### New features

- Ability to configure custom hotkeys

### Fixes

- Handling primitive values from Comments and Tasklist
- Validation marks are present on resetting values

## Editor 2.3.0

### New features

- TypeScript definitions

### Updates

- Item `activeSection` parameter is added to define initial section state
- Item `comp` can point directly to Svelte Component without registering

## Editor 2.2.0

### New features

- Overlay for readonly mode in case of empty fields
- Hotkeys for common actions

### Updates

- Events in `autoSave` modes are enhanced:
    - true: `onsave` event is triggered for each field change
    - false: `onsave` event is triggered on "Save" button click if data was changed
- Validation is enhanced:
    - it is triggered for each changed field if `autoSave` is switched on
    - it is triggered for the whole form if `autoSave` is switched off
    - `onsave` event is triggered only if all data is valid
- Ability to mutate Editor values within the `onchange` event handler

### Breaking changes

- `autoApply` event was removed

## Editor 2.1.3

### Fixes

- Impossible to set focus for topmost Editor field

## Editor 2.1.2

### Fixes

- Editor en-US locale is not applied by default

## Editor 2.1.1

### Fixes

- Section bars have light styling in WillowDark skin
- Section bars are not clickable for inline Editor
- Content overflow for inline Editor

## Editor 2.1.0

### New features

- TextArea and Checkbox as built-in types

### Fixes

- values are not changed until recreated

## Editor 2.0.1

- Public release

### New features

- Svelte 5 support
- Pre-built and custom editor fields
- Comments and TaskList
- Splitting into sections and columns
- Sidebar, modal and inline placement
- Validation
- Light and Dark themes
