# UiColumnHeaderTestParts

The [column header test](UiColumnHeaderTest.md) returns three Playwright locators.

## API

### Import

```ts
import type { UiColumnHeaderTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiColumnHeaderTestParts {
  caption: Locator
  sortTarget: Locator
  sortIndicator: Locator
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `caption` | `Locator` | Locate the header's visible caption. |
| `sortTarget` | `Locator` | Locate the real interaction target for sorting. |
| `sortIndicator` | `Locator` | Locate the rendered sort indicator. |

## Usage

- `caption` identifies the rendered text container for the column caption.
- `sortTarget` identifies the actual keyboard and pointer sort target. It can
  be the header cell or a control inside it.
- `sortIndicator` identifies the rendered sort affordance. Its bounds can
  represent sorting's position when the sort target is the entire cell.

The two sort locators match nothing when the header has no sorting treatment.
