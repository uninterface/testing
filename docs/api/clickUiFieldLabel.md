# clickUiFieldLabel

Clicks the rendered field label through its mapped pointer target.

## API

### Import

```ts
import { clickUiFieldLabel } from '@uninterface/testing/playwright'
```

### Declaration

```ts
import type { UiFieldTestParts } from '@uninterface/testing/playwright'

export declare function clickUiFieldLabel(
  parts: UiFieldTestParts,
): Promise<void>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `parts` | [`UiFieldTestParts`](UiFieldTestParts.md) | [Field test parts](UiFieldTestParts.md) from [ui.field(editor)](UiTest.md#uitest), including the visible label and its pointer target. |

### Returns

| Return value | Meaning |
| --- | --- |
| `Promise<void>` | Resolves after the click through Playwright. The caller checks the resulting focus and control state. |

## Usage

The helper clicks the center of the visible label. It scrolls the
label into view, waits for its presentation to settle, and uses ordinary
Playwright pointer actionability. This excerpt assumes a scenario with a Period radio group
and the configured `ui` fixture and Playwright assertions.

```ts
import { clickUiFieldLabel } from '@uninterface/testing/playwright'

const period = ui.radioGroup({ name: 'Period' })
await clickUiFieldLabel(await ui.field(period.control))
await expect(period.option('week')).toBeFocused()
await expect(period.option('week')).toBeChecked()
```

The caller asserts the resulting focus and state. The adapter identifies
the visible label and actual pointer receiver, which can be different
elements when the toolkit's label passes clicks through. See
[`UiFieldTestParts`](UiFieldTestParts.md).
