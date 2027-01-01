# Changelog

## Unreleased

### Deprecated

- **`sc-table` is deprecated.** It still works. For new tables use a native `<table class="sc-table">` inside `<div class="sc-table-wrap">`, and `sc-paginator` for the pages. "Table styles" in the README shows how to replace it. The component has been marked as deprecated in the code since the 21.1 beta versions, but the README and this changelog did not say so.

## 21.3.1

### Check after you upgrade

- **`lodash`, `@paralleldrive/cuid2` and `@angular/animations` are no longer peer dependencies.** If your app uses one of them, for example through `provideAnimations()`, add it to your own `package.json`.
- `getChangedProperties` of `ScHelperService` compares `Map`, `Set` and other built-in types by reference. Simple values, dates, arrays and objects are compared by content, as before.
- Generated element ids look like `sc-1`. Rows of `sc-table` have ids like `sc-1-0`.

## 21.3.0

### Change this before you upgrade

- **`sc-searchable-select` no longer writes the typed text into the form value.** The value changes only when the user selects or clears an option. If you load the options while the user types, use the new `(searchChange)` output instead of `valueChanges`:

  ```html
  <!-- before: the control emitted "G", "GR", … -->
  <sc-searchable-select formControlName="port" [options]="ports()" />

  <!-- now -->
  <sc-searchable-select formControlName="port" [options]="ports()" (searchChange)="loadPorts($event)" />
  ```

  With `addTag`, a new value has to be confirmed with Enter or a click. Text that is only typed is dropped.

- **Import `seacotools.css` in your `styles.css`, not in `angular.json`.** Since 21.1.14-beta `sc-button` uses the `sc-*` colors, and Tailwind only knows them when the file is imported in `styles.css`. Otherwise the blue button has no color. Remove the file from the `styles` array of `angular.json` and add this after the ng-select theme:

  ```css
  @import "seacotools/styles/seacotools.css";
  ```

  If your app changed the button color through `--color-blue-700` and `--color-blue-800`, set `--sc-accent` and `--sc-accent-hover` instead. Outline buttons still use `--color-blue-700`.

- **`flatpickr`, `@angular/forms` and `@angular/platform-browser` are now listed as peer dependencies.** npm 7 and later installs them for you.

### Check after you upgrade

- `sc-icon` is 20px when it has no `class`. Before, it filled its container.
- `sc-select`, `sc-searchable-select`, `sc-multi-select` and `sc-checkbox` mark their control as touched when the user leaves them. Your own messages that depend on `touched` can appear earlier than before.
- Clearing `sc-searchable-select` gives `null` instead of `undefined`.
- `sc-search-input` and `sc-year-picker` have the height, background and border of the other fields. `sc-textarea` is 6px taller.
- `sc-paginator` takes the full width of its container and shows page numbers from a width of 28rem. In a narrower container it shows "3 / 24".
- `showAllErrors` of `sc-flatpicker` is a signal input. Templates stay the same; code that reads it from the component must call `showAllErrors()`.

### Added

- `sc-searchable-select`: `(searchChange)` emits the typed text.
- `sc-paginator`: `[(currentPage)]` works both ways.
- `@import "seacotools/styles/seacotools.css"` works. The package did not export the file before.
- Validators can return their message as text: `{ yourKey: 'Your text' }`.

### Fixed

- `sc-flatpicker` kept the old date in the form when the user typed or removed a date and then clicked elsewhere.
- `sc-flatpicker` could replace a date chosen by the user with an earlier one that had been out of range.
- `sc-flatpicker` and `sc-textarea` show the red border together with the error text when `showAllErrors` is set.
- `sc-time-picker` marked the form as changed when the user passed through the empty field.
- `sc-paginator` went back to page 1, and to the first page size, when `total` changed.
- `sc-paginator` showed a wrong number of rows when `limit` was not one of `pageSizeOptions`, and "NaN" when a value was missing.
- `sc-select`, `sc-searchable-select`, `sc-multi-select`, `sc-search-input` and `sc-flatpicker` have the same background as the other fields in dark mode and when disabled.
- `ValidatorHelperService.getFormErrors(form, true)` marks all fields as touched. The second argument had no effect before.
- `CustomValidators.match` with your own error key shows its message instead of "Invalid input.".

### Removed

- The file upload component. It was never exported.
