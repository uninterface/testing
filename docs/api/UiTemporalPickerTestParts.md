# UiTemporalPickerTestParts

Returned by `ui.temporalPicker(picker)` for one picker or its native input
scope. Open and navigate the picker before targeting a day or time segment.
Check the application value after the input or selection.

## API

### Import

```ts
import type { UiTemporalPickerTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiTemporalPickerTestParts<Part = Locator> {
  dateInput: Part
  timeInput: Part
  day(isoDate: string): Part
  timeSegment(unit: 'hour' | 'minute' | 'second'): Part
}
```

### Type parameters

| Type parameter | Default | Meaning |
| --- | --- | --- |
| `Part` | `Locator` | Representation of a rendered part in the test runner. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `dateInput` | `Part` | Locate the rendered date input. |
| `timeInput` | `Part` | Locate the rendered time input. |
| `day` | `(isoDate: string) => Part` | Locate a day by its ISO date. |
| `timeSegment` | `(unit: 'hour' \| 'minute' \| 'second') => Part` | Locate the chosen hour, minute or second control. |

## Usage

See [presentation mappings](presentation-parts.md).
