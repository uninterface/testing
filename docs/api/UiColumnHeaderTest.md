# UiColumnHeaderTest

Use `ui.columnHeaders(table)` to find the column header cells of a rendered
`UiTable`. Pass one of those cells to `await ui.columnHeader(header).parts()`
to resolve its [rendered header parts](UiColumnHeaderTestParts.md).

## API

### Import

```ts
import type { UiColumnHeaderTest } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiColumnHeaderTest {
  parts(): Promise<UiColumnHeaderTestParts>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `parts` | `() => Promise<`[`UiColumnHeaderTestParts`](UiColumnHeaderTestParts.md)`>` | Resolve the current caption and sorting presentation for this header. |

## Usage

Find filter buttons and named column resize separators through their accessible
roles within that header.
