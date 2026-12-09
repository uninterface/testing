# UiTableTest

Use `await ui.table(table).headerSeparator()` to measure the rendered divider
between the table header and the body rows. It returns viewport-relative `x`,
`y`, `width` and `height`. The divider may be a separate element or the bottom
borders of the header cells. The call throws when the mapping or rendered
divider is absent. Measure it again after changing the layout or scrolling.

## API

### Import

```ts
import type { UiTableTest } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiTableTest {
  headerSeparator(): Promise<{
    x: number
    y: number
    width: number
    height: number
  }>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `headerSeparator` | `() => Promise<{ x: number; y: number; width: number; height: number }>` | Measure the rendered header separator in viewport-relative coordinates. |

## Usage

Use [`UiColumnHeaderTest`](UiColumnHeaderTest.md) to inspect parts of an
individual header cell.
