# createUiTest

Creates a scoped component harness.

## API

### Import

```ts
import { createUiTest } from '@uninterface/testing/playwright'
```

### Declaration

```ts
import type { Page } from '@playwright/test'
import type { UiTest, UiTestAdapter } from '@uninterface/testing/playwright'

export declare function createUiTest(page: Page, adapter: UiTestAdapter): UiTest
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `page` | `Page` | Playwright page containing the application under test. |
| `adapter` | [`UiTestAdapter`](UiTestAdapter.md) | Version-1 [mapping](UiTestAdapter.md) for the controls rendered by the selected backend. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiTest`](UiTest.md) | Locates and operates rendered controls through the supplied mappings. |

## Usage

Configure the harness once in a [Playwright fixture](../setup.md#configure-playwright). Use
ordinary interactions and assert the saved business result, especially when controls repeat or
choices share a label.
