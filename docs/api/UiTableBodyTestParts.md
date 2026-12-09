# UiTableBodyTestParts

Returned by `ui.tableBody(table)`. Scope each part to the supplied table.
Use the column-header API to inspect the sorted header.

## API

### Import

```ts
import type { UiTableBodyTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiTableBodyTestParts<Part = Locator> {
  body: Part
  scrollSurface: Part
  emptyState: Part
  errorState: Part
}
```

### Type parameters

| Type parameter | Default | Meaning |
| --- | --- | --- |
| `Part` | `Locator` | Representation of a rendered part in the test runner. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `body` | `Part` | Locate the row host or the region owning both rows and empty content if those are rendered separately. |
| `scrollSurface` | `Part` | Locate the element that scrolls table content. |
| `emptyState` | `Part` | Locate the empty-result presentation. |
| `errorState` | `Part` | Locate the initial failure presentation in the collection scope. |

## Usage

See [presentation mappings](presentation-parts.md).
