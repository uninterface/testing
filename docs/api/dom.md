# Mounted DOM testing

Use [rendered presentation parts](presentation-parts.md) to inspect mounted field, card, table, temporal and menu presentation, or card regions in parsed server HTML.

Use `@uninterface/testing/dom` with your own mounted fixture and DOM environment. The adapter identifies the rendered parts. The test supplies the business key, expected text, and expected outcome.

See the [command-menu example](UiMenuTest.md#mounted-dom) for keyed entry lookup.

## API

### Import

```ts
import {
  createUiDomTest,
  domFieldFeedbackParts,
  domFieldParts,
  uiNativeDomTestAdapter,
} from '@uninterface/testing/dom'
import type {
  UiDomCardTestParts,
  UiDomFieldFeedbackTestParts,
  UiDomFieldGroupTestParts,
  UiDomFieldSelectors,
  UiDomFieldTestParts,
  UiDomMenuEntryIconTestParts,
  UiDomMenuTest,
  UiDomNavigationEntryTarget,
  UiDomSelectTest,
  UiDomSelectTestParts,
  UiDomTableBodyTestParts,
  UiDomTemporalPickerTestParts,
  UiDomTest,
  UiDomTestAdapter,
} from '@uninterface/testing/dom'
```

### createUiDomTest

#### Declaration

```ts
export declare function createUiDomTest(
  adapter: UiDomTestAdapter,
  options?: {
    settle?: () => void | Promise<unknown>
  },
): UiDomTest
```

Observations are synchronous.

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `adapter` | [`UiDomTestAdapter`](#uidomtestadapter) | Backend mappings for the mounted DOM. |
| `options` | `{ settle?: () => void \| Promise<unknown> }` | Optional. Supply `settle` to flush rendering between an interaction and subsequent inspection. |

#### Returns

| Return value | Meaning |
| --- | --- |
| [`UiDomTest`](#uidomtest) | A mounted DOM harness using the supplied adapter. |

### uiNativeDomTestAdapter

#### Declaration

```ts
export declare const uiNativeDomTestAdapter: UiDomTestAdapter
```

#### Value

| Value type | Meaning |
| --- | --- |
| [`UiDomTestAdapter`](#uidomtestadapter) | Version-1 mappings for native selects and rendered navigation entries. |

Use the adapter with native controls that follow the [rendered metadata contract](../adapter-contract.md#dom-select).

### Field mapping helpers

Use these helpers in backend adapters to locate one editor’s mounted field or feedback parts.

### domFieldParts

#### Declaration

```ts
export declare function domFieldParts(
  editor: Element,
  selectors: UiDomFieldSelectors,
): UiDomFieldTestParts
```

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `editor` | `Element` | Mounted semantic editor. |
| `selectors` | [`UiDomFieldSelectors`](#uidomfieldselectors) | Uses the root, surface and required selectors. |

#### Returns

| Return value | Meaning |
| --- | --- |
| [`UiDomFieldTestParts`](#uidomfieldtestparts) | Mounted label, surface and required markers. |

### domFieldFeedbackParts

#### Declaration

```ts
export declare function domFieldFeedbackParts(
  editor: Element,
  selectors: UiDomFieldSelectors,
): UiDomFieldFeedbackTestParts
```

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `editor` | `Element` | Mounted semantic editor. |
| `selectors` | [`UiDomFieldSelectors`](#uidomfieldselectors) | Uses the root and invalid selectors. |

#### Returns

| Return value | Meaning |
| --- | --- |
| [`UiDomFieldFeedbackTestParts`](#uidomfieldfeedbacktestparts) | Associated validation message, tooltip and invalid surface. |

### UiDomFieldTestParts

#### Declaration

```ts
export interface UiDomFieldTestParts {
  label: Element | null
  labelTarget: Element | null
  surface: Element
  required: {
    elements: Element[]
    before: Element | null
    after: Element | null
  }
}
```

#### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `label` | `Element \| null` | Associated rendered label, when present. |
| `labelTarget` | `Element \| null` | Element at the label’s pointer target, when present. |
| `surface` | `Element` | Painted surface for the editor. |
| `required` | `{ elements: Element[]; before: Element \| null; after: Element \| null }` | Explicit required markers and hosts of generated before/after markers. |

### UiDomFieldSelectors

#### Declaration

```ts
export interface UiDomFieldSelectors {
  root: string
  surface: string
  required: string
  invalid: string
}
```

#### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `root` | `string` | Selector for the editor’s owning field root. |
| `surface` | `string` | Selector for the painted editor surface. |
| `required` | `string` | Selector for explicit required markers. |
| `invalid` | `string` | Selector for the invalid surface. |

### UiDomSelectTestParts

#### Declaration

```ts
export interface UiDomSelectTestParts {
  kind: 'native' | 'composite'
  selection(): Element | null
  popup?(owned: Element): Element | null
}
```

#### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | `'native' \| 'composite'` | Identify a native select or a composite picker. |
| `selection` | `() => Element \| null` | Read the element displaying the selected label. |
| `popup` | `(owned: Element) => Element \| null` | Optional. Resolve the rendered popup within the control’s owned surface. |

### UiDomNavigationEntryTarget

#### Declaration

```ts
export interface UiDomNavigationEntryTarget {
  name: string | RegExp
  kind: 'submenu' | 'destination'
}
```

#### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `name` | `string \| RegExp` | Match the rendered accessible name exactly or by regular expression. |
| `kind` | `'submenu' \| 'destination'` | Choose submenu triggers or navigable destinations. |

### UiDomTestAdapter

#### Declaration

```ts
export interface UiDomTestAdapter {
  version: 1
  card?(card: Element): UiDomCardTestParts
  emptyState?(scope: Element): Element | null
  tableBody?(scope: Element): UiDomTableBodyTestParts
  temporalPicker?(picker: Element): UiDomTemporalPickerTestParts
  menuEntryIcon?(entry: Element): UiDomMenuEntryIconTestParts
  fieldFeedback?(editor: Element): UiDomFieldFeedbackTestParts
  fieldGroup?(group: Element): UiDomFieldGroupTestParts
  field?(editor: Element): UiDomFieldTestParts
  navigationEntries?(
    scope: ParentNode,
    kind: UiDomNavigationEntryTarget['kind'],
  ): Iterable<HTMLElement>
  select(control: Element): UiDomSelectTestParts
}
```

#### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `version` | `1` | Adapter protocol version. |
| `card` | `(card: Element) =>` [`UiDomCardTestParts`](#uidomcardtestparts) | Optional. Map the rendered card regions. |
| `emptyState` | `(scope: Element) => Element \| null` | Optional. Locate the empty result under the supplied scope. |
| `tableBody` | `(scope: Element) =>` [`UiDomTableBodyTestParts`](#uidomtablebodytestparts) | Optional. Map the rendered body, scrolling and status parts. |
| `temporalPicker` | `(picker: Element) =>` [`UiDomTemporalPickerTestParts`](#uidomtemporalpickertestparts) | Optional. Map the rendered date/time surfaces and controls. |
| `menuEntryIcon` | `(entry: Element) =>` [`UiDomMenuEntryIconTestParts`](#uidommenuentryicontestparts) | Optional. Map the rendered menu entry icon and column. |
| `fieldFeedback` | `(editor: Element) =>` [`UiDomFieldFeedbackTestParts`](#uidomfieldfeedbacktestparts) | Optional. Map message, tooltip and invalid presentation. |
| `fieldGroup` | `(group: Element) =>` [`UiDomFieldGroupTestParts`](#uidomfieldgrouptestparts) | Optional. Map the field group label and shared control area. |
| `field` | `(editor: Element) =>` [`UiDomFieldTestParts`](#uidomfieldtestparts) | Optional. Map the mounted field presentation of this editor. |
| `navigationEntries` | `(scope: ParentNode, kind:` [`UiDomNavigationEntryTarget`](#uidomnavigationentrytarget)`['kind']) => Iterable<HTMLElement>` | Optional. Return candidates of the requested kind within the supplied scope. |
| `select` | `(control: Element) =>` [`UiDomSelectTestParts`](#uidomselecttestparts) | Map a semantic select control to its rendered parts. |

### UiDomTest

#### Declaration

```ts
export interface UiDomTest {
  card(card: Element): UiDomCardTestParts
  emptyState(scope: Element): Element | null
  tableBody(scope: Element): UiDomTableBodyTestParts
  temporalPicker(picker: Element): UiDomTemporalPickerTestParts
  menuEntryIcon(entry: Element): UiDomMenuEntryIconTestParts
  fieldFeedback(editor: Element): UiDomFieldFeedbackTestParts
  fieldGroup(group: Element): UiDomFieldGroupTestParts
  field(editor: Element): UiDomFieldTestParts
  navigationEntry(
    scope: ParentNode,
    target: UiDomNavigationEntryTarget,
  ): HTMLElement | null
  menu(surface: Element): UiDomMenuTest
  select(control: Element): UiDomSelectTest
}
```

#### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `card` | `(card: Element) =>` [`UiDomCardTestParts`](#uidomcardtestparts) | Inspect a mounted card. |
| `emptyState` | `(scope: Element) => Element \| null` | Inspect the empty result in the supplied scope. |
| `tableBody` | `(scope: Element) =>` [`UiDomTableBodyTestParts`](#uidomtablebodytestparts) | Inspect table body, status and scrolling parts. |
| `temporalPicker` | `(picker: Element) =>` [`UiDomTemporalPickerTestParts`](#uidomtemporalpickertestparts) | Inspect the mounted temporal picker. |
| `menuEntryIcon` | `(entry: Element) =>` [`UiDomMenuEntryIconTestParts`](#uidommenuentryicontestparts) | Inspect a menu entry’s icon artwork and allocation. |
| `fieldFeedback` | `(editor: Element) =>` [`UiDomFieldFeedbackTestParts`](#uidomfieldfeedbacktestparts) | Inspect the editor’s mounted validation feedback. |
| `fieldGroup` | `(group: Element) =>` [`UiDomFieldGroupTestParts`](#uidomfieldgrouptestparts) | Inspect the field group label and shared control area. |
| `field` | `(editor: Element) =>` [`UiDomFieldTestParts`](#uidomfieldtestparts) | Inspect the mounted presentation of a semantic editor. |
| `navigationEntry` | `(scope: ParentNode, target:` [`UiDomNavigationEntryTarget`](#uidomnavigationentrytarget)`) => HTMLElement \| null` | Find a unique rendered navigation entry or return null. |
| `menu` | `(surface: Element) =>` [`UiDomMenuTest`](#uidommenutest) | Scope command-menu observation to the supplied surface. |
| `select` | `(control: Element) =>` [`UiDomSelectTest`](#uidomselecttest) | Borrow interaction and observation helpers for one mounted select. |

### UiDomMenuTest

#### Declaration

```ts
export interface UiDomMenuTest {
  entry(target: { key: string }): HTMLElement | null
}
```

#### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `entry` | `(target: { key: string }) => HTMLElement \| null` | Find the entry by its exact key. Absent entries return `null`, and duplicate matches throw. |

See the [mounted DOM example](UiMenuTest.md#mounted-dom).

### UiDomSelectTest

#### Declaration

```ts
export interface UiDomSelectTest {
  readonly control: Element
  isNative(): boolean
  popup(): Element | null
  sourceStatus(): Element
  candidates(): Element[]
  candidateKey(candidate: Element): string | undefined
  displayedLabel(): string
  open(): Promise<void>
  choose(choice: { key: string }): Promise<void>
  expectLabel(label: string): void
  expectSourceState(
    state: 'idle' | 'loading' | 'refreshing' | 'ready' | 'error',
  ): void
  expectStatus(message: string, label: string): void
  expectLoading(label?: string): void
}
```

#### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `control` | `Element` | Read-only. The supplied semantic target. |
| `isNative` | `() => boolean` | Report whether the target is a native select. |
| `popup` | `() => Element \| null` | Return the owned composite surface when mounted, or the native select. |
| `sourceStatus` | `() => Element` | Return the element carrying the source announcement. |
| `candidates` | `() => Element[]` | Return rendered business options, including disabled choices. Open a composite picker first. |
| `candidateKey` | `(candidate: Element) => string \| undefined` | Read the exact business key on an option. |
| `displayedLabel` | `() => string` | Read the current label or placeholder. |
| `open` | `() => Promise<void>` | Send ArrowDown to a closed composite picker and check that it opens its owned popup. Native options are already available. |
| `choose` | `(choice: { key: string }) => Promise<void>` | Open the picker if needed, then find and activate one enabled choice by key. |
| `expectLabel` | `(label: string) => void` | Assert the rendered selected label or placeholder. |
| `expectSourceState` | `(state: 'idle' \| 'loading' \| 'refreshing' \| 'ready' \| 'error') => void` | Check the source announcement. Pending states must also expose `aria-busy`. |
| `expectStatus` | `(message: string, label: string) => void` | Check the source announcement and label. For an open composite or native picker, also check the message and that status rows cannot be selected. |
| `expectLoading` | `(label?: string) => void` | Check the pending state and announcement, optionally verifying the retained label. |

### UiDomCardTestParts

#### Declaration

```ts
export type UiDomCardTestParts = UiCardTestParts<Element | null>
```

Field meanings follow [`UiCardTestParts`](UiCardTestParts.md#fields). Parts are mounted or parsed DOM elements, with `null` for an omitted part.

### UiDomFieldFeedbackTestParts

#### Declaration

```ts
export type UiDomFieldFeedbackTestParts =
  UiFieldFeedbackTestParts<Element | null>
```

Field meanings follow [`UiFieldFeedbackTestParts`](UiFieldFeedbackTestParts.md#fields). Parts are mounted or parsed DOM elements, with `null` for an omitted part.

### UiDomFieldGroupTestParts

#### Declaration

```ts
export type UiDomFieldGroupTestParts = Pick<
  UiFieldGroupTestParts<Element | null>,
  'label' | 'controlArea'
>
```

The `label` and `controlArea` fields follow [`UiFieldGroupTestParts`](UiFieldGroupTestParts.md#fields). Both fields can be `null`. Inspect an individual editor for required decoration.

### UiDomMenuEntryIconTestParts

#### Declaration

```ts
export type UiDomMenuEntryIconTestParts =
  UiMenuEntryIconTestParts<Element | null>
```

Field meanings follow [`UiMenuEntryIconTestParts`](UiMenuEntryIconTestParts.md#fields). Parts are mounted or parsed DOM elements, with `null` for an omitted part.

### UiDomTableBodyTestParts

#### Declaration

```ts
export type UiDomTableBodyTestParts = UiTableBodyTestParts<Element | null>
```

Field meanings follow [`UiTableBodyTestParts`](UiTableBodyTestParts.md#fields). Parts are mounted or parsed DOM elements, with `null` for an omitted part.

### UiDomTemporalPickerTestParts

#### Declaration

```ts
export type UiDomTemporalPickerTestParts =
  UiTemporalPickerTestParts<Element | null>
```

Field meanings follow [`UiTemporalPickerTestParts`](UiTemporalPickerTestParts.md#fields). Parts are mounted or parsed DOM elements, with `null` for an omitted part.

## Navigation

`ui.navigationEntry(scope, { name, kind })` returns a rendered
`HTMLElement` or `null`. Set `kind` to `'submenu'` for a branch trigger or
`'destination'` for an href destination. `name` is the rendered
`aria-label` as an exact string or a regular expression. The lookup ignores
hidden entries and throws when more than one entry matches.

```js
const trigger = ui.navigationEntry(mainNavigation, {
  name: 'Examples',
  kind: 'submenu',
})
assert.ok(trigger)
trigger.click()
await fixture.flush()

const popup = trigger.ownerDocument.getElementById(
  trigger.getAttribute('aria-controls'),
)
assert.ok(popup)
const menus = ui.navigationEntry(popup, { name: 'Menus', kind: 'destination' })
assert.equal(menus?.getAttribute('aria-current'), 'page')
```

Pass the popup as a separate scope when it is teleported. The fixture and test
own actions and assertions. Use [Playwright navigation helpers](UiTest.md) to
test browser actionability and keyboard behavior.

## Select

```js
import { createUiDomTest } from '@uninterface/testing/dom'
import { uiDomTestAdapter } from '@uninterface/backend/testing/dom'

const ui = createUiDomTest(uiDomTestAdapter, { settle: fixture.flush })
const category = ui.select(fixture.host.querySelector('[data-testid="category"]'))
await category.choose({ key: 'services' })
category.expectLabel('Services')
assert.equal(fixture.category(), 'services')
```

The example assumes a mounted fixture, a flush function, and `assert` from `node:assert/strict`. Configure the backend adapter once in test setup. Pass the native select or semantic combobox element to `ui.select(control)`.

For a successful empty result, open the picker and assert `expectSourceState('ready')` and zero `candidates()`. This distinguishes an empty result from loading and source failure. Open a composite picker before checking loading or error if the test needs to cover the popup presentation. A closed composite can still announce its source state.

The choice and label operations also work with `UiPaginatorSizeSelect`.
Pass the page size as a string key, such as `{ key: '20' }`. Source assertions
apply to controls that render a source announcement.

Use [`uiNativeDomTestAdapter`](#uinativedomtestadapter) for native selects that follow the [rendered metadata contract](../adapter-contract.md#dom-select).

Use a browser test for hit testing, placement, keyboard behavior in the browser, and the appearance of a native popup. The DOM harness dispatches synthetic events and observes the resulting DOM.
