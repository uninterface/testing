# uiNativeTestAdapter

Reusable version-1 adapter for native select and checkbox presentation.

## API

### Import

```ts
import { uiNativeTestAdapter } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export declare const uiNativeTestAdapter: UiTestAdapter
```

### Value

| Value type | Meaning |
| --- | --- |
| [`UiTestAdapter`](UiTestAdapter.md) | Version-1 mappings for native controls. |

## Usage

The select itself is the trigger; `option:checked` supplies displayed selection. Native choose uses Playwright `selectOption`, not a model setter. Use only with native select backends; mismatched interaction models fail. Verify selected value and visible-label semantics separately from OS popup geometry.

Its field mapping uses the associated HTML label and the nearest Uninterface
input frame, falling back to the editor as the surface. The label can host
generated required asterisks. Backends with explicit markers or duplicate
labels must override the mapping.

Its navigation mapping identifies named submenu buttons and href links marked as actual navigation entries. Backends using native menuitem roles override it. Discovery retains scope, visible-entry filtering and Playwright strictness; callers open parent menus and assert the resulting navigation.

Its choice mapping resolves marked options by stable key and returns the
semantic radio or checkbox. A wrapping label receives pointer input when
present. Otherwise, the input itself receives the click.
