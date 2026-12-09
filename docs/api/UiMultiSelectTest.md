# UiMultiSelectTest

A Playwright harness for inspecting and changing membership in a rendered multiple-selection control.

## API

### Import

```ts
import type { UiMultiSelectTest } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiMultiSelectTest {
  readonly control: Locator
  open(): Promise<void>
  close(): Promise<void>
  candidates(): Promise<Locator>
  setSelected(key: string, selected: boolean): Promise<void>
  expectSelected(key: string, selected?: boolean): Promise<void>
  clear(): Promise<void>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `control` | `Locator` | Read-only. Locator for the semantic control used by the harness. |
| `open` | `() => Promise<void>` | Open a composite popup when used by the control. |
| `close` | `() => Promise<void>` | Close the composite popup. |
| `candidates` | `() => Promise<Locator>` | Locate the current option elements. |
| `setSelected` | `(key: string, selected: boolean) => Promise<void>` | Set membership for the named option using normal interaction. |
| `expectSelected` | `(key: string, selected?: boolean) => Promise<void>` | Check whether the named key is selected. |
| `clear` | `() => Promise<void>` | Clear selection through the rendered action. |

## Usage

Returned by `uiTest.multiSelect(target)`. Exposes `control`, `open()`, `candidates()`, `setSelected(key, selected)`, `expectSelected(key, selected = true)` and `clear()`. Native multiple listboxes need no popup opening. Composite pickers use backend-mapped triggers and candidates. Clear may retain locked selections. Actions check enabled state and use normal clicks or native selectOption; they never force interaction or set application model state. Verify empty/special keys, disabled values and retained memberships.

`close()` dismisses a composite popup with Escape and is a no-op for a native listbox. setSelected(), expectSelected() and clear() leave the popup closed, so subsequent actions are not blocked by an owned popup. open()/candidates() deliberately leave it open for inspection. Shared operations remain backend-independent; adapters only identify parts.
