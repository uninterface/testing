# UiIndicatorTestParts

Rendered marker and surface returned by `ui.indicator(indicator)`.

## API

### Import

```ts
import type { UiIndicatorTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiIndicatorTestParts {
  marker: Locator
  surface: Locator
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `marker` | `Locator` | Locate the dot or count. Inspect count text and accessibility attributes here. |
| `surface` | `Locator` | Locate the painted surface. Use its bounds for alignment checks. |

## Usage

Both locators resolve against the live indicator. They match nothing when the
indicator omits the marker. Use a visibility assertion for hidden states.
Check the host's accessible description and focus through its own locator.

[Presentation mappings](presentation-parts.md) · [Adapter contract](../adapter-contract.md#indicator-inspection)
