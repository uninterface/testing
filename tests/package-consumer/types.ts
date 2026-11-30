import type { Page } from '@playwright/test'
import {
  createUiTest,
  uiNativeTestAdapter,
  type UiIndicatorTestParts,
  type UiTest,
} from '@uninterface/testing/playwright'
import { createUiDomTest } from '@uninterface/testing/dom'
import { buildFixture } from '@uninterface/testing/fixture-build'
import { mountCollectionFixture } from '@uninterface/testing/fixtures/collection'

declare const page: Page
const ui: UiTest = createUiTest(page, uiNativeTestAdapter)
void ui.select({ name: 'Category' }).choose({ key: 'services' })
const marker: UiIndicatorTestParts = ui.indicator(page.getByTestId('unread'))
void marker.surface
void createUiDomTest
void buildFixture
void mountCollectionFixture
