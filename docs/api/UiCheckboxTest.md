# UiCheckboxTest

A Playwright harness for operating a rendered checkbox.

## API

### Import

```ts
import type { UiCheckboxTest } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiCheckboxTest {
  readonly control: Locator
  setChecked(checked: boolean): Promise<void>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `control` | `Locator` | Read-only. Locator for the semantic control used by the harness. |
| `setChecked` | `(checked: boolean) => Promise<void>` | Bring the semantic checkbox to the requested checked state. |

## Usage

`setChecked()` asserts enabled state, clicks the mapped pointer surface only if needed, and waits for semantic checked state. Backends must reflect native/ARIA checked and disabled states correctly. Verify idempotence, disabled behavior and covered-target failure.

When setChecked starts from mixed state it first resolves the checkbox through ordinary activation, then toggles again if needed to reach false. It never sets the model or indeterminate property directly.
