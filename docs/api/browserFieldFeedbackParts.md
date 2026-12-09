# browserFieldFeedbackParts

Maps a rendered editor to its feedback parts.

## API

### Import

```ts
import { browserFieldFeedbackParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
import type { Locator } from '@playwright/test'
import type { UiFieldFeedbackTestParts } from '@uninterface/testing/playwright'

export declare function browserFieldFeedbackParts(
  editor: Locator,
  invalidSelector: string,
): Promise<UiFieldFeedbackTestParts>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `editor` | `Locator` | Locator for the actual rendered editor. It must have its stable field ID. |
| `invalidSelector` | `string` | Backend selector for the invalid surface. It must match the editor or an actual ancestor. |

### Returns

| Return value | Meaning |
| --- | --- |
| `Promise<`[`UiFieldFeedbackTestParts`](UiFieldFeedbackTestParts.md)`>` | Resolves to locators for the feedback parts. Rejects if the editor has no ID. |

## Usage

The field ID identifies its error description and associated floating tooltip. Check visible
paint and accessible semantics separately.

See [presentation mappings](presentation-parts.md).
