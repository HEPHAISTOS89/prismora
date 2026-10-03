# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authenticated-flows.spec.ts >> creator activity stays anonymized and responsive on mobile
- Location: e2e/authenticated-flows.spec.ts:528:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Aug 1, 2026').filter({ visible: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Aug 1, 2026').filter({ visible: true })

```

```yaml
- link "Skip to main content":
  - /url: "#main-content"
- complementary "Portal":
  - img "Protly"
  - button "Collapse navigation"
  - paragraph: Creator portal
  - navigation "Main navigation":
    - group "Workspace":
      - paragraph: Workspace
      - link "Overview":
        - /url: /creator
    - group "Performance":
      - paragraph: Performance
      - link "Activity":
        - /url: /creator/activity
      - link "Qualified subscribers":
        - /url: /creator/qps
    - group "Earnings":
      - paragraph: Earnings
      - link "Commissions":
        - /url: /creator/commissions
      - link "Payments":
        - /url: /creator/payments
      - link "Statements":
        - /url: /creator/statements
    - group "Account":
      - paragraph: Account
      - link "Account":
        - /url: /creator/account
  - strong: Creator One
  - text: creator@example.test
  - button "Sign out"
  - paragraph
- main:
  - text: Creator portal
  - strong: Qualified subscribers
  - strong: Creator One
  - paragraph: Production customers only
  - heading "Qualified subscribers" [level=1]
  - paragraph: A subscriber enters the 30-day safety window on their first paid Production transaction.
  - article:
    - text: Pending safety window
    - strong: "2"
  - article:
    - text: Validated QPS
    - strong: "7"
  - article:
    - text: Reversed
    - strong: "1"
  - group: How validation works
  - heading "Qualification activity" [level=2]
  - paragraph: Customer identities stay hidden. Dates use the first payment, not trial start.
  - alert:
    - heading "This data is temporarily unavailable" [level=2]
    - paragraph: Nothing was changed. Try loading the page again.
    - button "Try again"
- alert
```

# Test source

```ts
  487 |   await mappingForm.getByLabel('Offer identifier').fill('creator20-annual-v2')
  488 |   await mappingForm.getByLabel('Activation').selectOption('true')
  489 |   await mappingForm.getByRole('button', { name: 'Save mapping' }).click()
  490 |   await expect(mappingForm.getByRole('status')).toContainText('Action completed')
  491 |   expect(submittedBodies).toContainEqual({
  492 |     action: 'upsert_offer_mapping', terms_id: 'terms-1', platform: 'play_store',
  493 |     source_environment: 'sandbox', product_id: 'protly_annual_dev', country_code: 'US',
  494 |     offer_identifier: 'creator20-annual-v2', enabled: true,
  495 |   })
  496 | 
  497 |   await page.goto('/admin/creators')
  498 |   await expect(page.getByRole('heading', { name: 'Creators' })).toBeVisible()
  499 |   await expect(page.getByRole('link', { name: 'New Creator LLC', exact: true })).toBeVisible()
  500 |   await expect(page.getByText('creator@example.test', { exact: true }).filter({ visible: true })).toBeVisible()
  501 |   await expect(page.locator('.record-view').getByText('—').filter({ visible: true })).toHaveCount(2)
  502 |   const creatorForm = await openAdminAction(page, 'Add a creator')
  503 |   await creatorForm.getByLabel('Display name').fill('Second Creator')
  504 |   await creatorForm.getByLabel('Contact email').fill('second@example.test')
  505 |   await creatorForm.getByLabel('Legal name (optional)').fill('Second Creator LLC')
  506 |   await creatorForm.getByRole('button', { name: 'Create creator' }).click()
  507 |   await expect(creatorForm.getByRole('status')).toContainText('Action completed')
  508 |   const sandboxForm = await openAdminAction(page, 'Belgium sandbox test access')
  509 |   await sandboxForm.getByLabel('Existing Auth user UUID').fill('55555555-5555-4555-8555-555555555555')
  510 |   await sandboxForm.getByLabel('Belgium sandbox access').selectOption('true')
  511 |   await sandboxForm.getByLabel('Audit reason').fill('Belgium Play sandbox verification.')
  512 |   await sandboxForm.getByRole('button', { name: 'Save test access' }).click()
  513 |   await expect(sandboxForm.getByRole('status')).toContainText('Action completed')
  514 |   expect(submittedBodies).toContainEqual({
  515 |     action: 'create_creator', display_name: 'Second Creator',
  516 |     contact_email: 'second@example.test', legal_name: 'Second Creator LLC',
  517 |   })
  518 |   expect(submittedBodies).toContainEqual({
  519 |     action: 'set_test_account', auth_user_id: '55555555-5555-4555-8555-555555555555',
  520 |     enabled: true, reason: 'Belgium Play sandbox verification.',
  521 |   })
  522 | 
  523 |   await page.waitForTimeout(350)
  524 |   const results = await new AxeBuilder({ page }).analyze()
  525 |   expect(results.violations).toEqual([])
  526 | })
  527 | 
  528 | test('creator activity stays anonymized and responsive on mobile', async ({ page }) => {
  529 |   await authenticate(page, 'creator')
  530 |   await page.route('**/rest/v1/rpc/creator_portal_activity', async (route) => {
  531 |     expect(route.request().postDataJSON()).toEqual({ p_limit: 50, p_offset: 0 })
  532 |     await route.fulfill({
  533 |       status: 200,
  534 |       contentType: 'application/json',
  535 |       body: JSON.stringify([{
  536 |         public_reference: 'ACT-8P4K2M',
  537 |         occurred_at: '2026-08-30',
  538 |         plan: 'Annual',
  539 |         store: 'app_store',
  540 |         event_kind: 'first_payment',
  541 |         status: 'confirmed',
  542 |       }]),
  543 |     })
  544 |   })
  545 |   await page.route('**/rest/v1/rpc/creator_portal_qps', async (route) => {
  546 |     await route.fulfill({
  547 |       status: 200,
  548 |       contentType: 'application/json',
  549 |       body: JSON.stringify([{ pending_count: 2, validated_count: 7, reversed_count: 1 }]),
  550 |     })
  551 |   })
  552 |   await page.route('**/functions/v1/creator-portal', async (route) => {
  553 |     expect(route.request().postDataJSON()).toEqual({ action: 'qps_activity', limit: 50, offset: 0 })
  554 |     await route.fulfill({
  555 |       status: 200,
  556 |       contentType: 'application/json',
  557 |       body: JSON.stringify({
  558 |         success: true,
  559 |         data: [{
  560 |           qps_id: 'qps-1',
  561 |           status: 'pending',
  562 |           first_paid_at: '2026-08-01',
  563 |           validated_at: null,
  564 |           reversed_at: null,
  565 |         }],
  566 |       }),
  567 |     })
  568 |   })
  569 | 
  570 |   await page.goto('/creator/activity')
  571 |   await expect(page.getByRole('heading', { name: 'Activity' })).toBeVisible()
  572 |   await expect(page.locator('.code-value:visible').filter({ hasText: 'ACT-8P4K2M' })).toBeVisible()
  573 |   await expect(page.locator('.record-card:visible, .table-frame:visible')).toHaveCount(1)
  574 |   await expect(page.locator('.record-view').getByText(/@example\.test/)).toHaveCount(0)
  575 |   const hasHorizontalOverflow = await page.evaluate(
  576 |     () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  577 |   )
  578 |   expect(hasHorizontalOverflow).toBe(false)
  579 | 
  580 |   const openNavigation = page.getByRole('button', { name: 'Open navigation' })
  581 |   if (await openNavigation.isVisible()) await openNavigation.click()
  582 |   await page.getByRole('link', { name: 'Qualified subscribers', exact: true }).click()
  583 |   await expect(page).toHaveURL(/\/creator\/qps$/)
  584 |   await expect(page.getByRole('heading', { name: 'Qualified subscribers' })).toBeVisible()
  585 |   await expect(page.getByText('Validated QPS')).toBeVisible()
  586 |   await expect(page.getByText('7', { exact: true })).toBeVisible()
> 587 |   await expect(page.getByText('Aug 1, 2026').filter({ visible: true })).toBeVisible()
      |                                                                         ^ Error: expect(locator).toBeVisible() failed
  588 |   await page.getByText('How validation works', { exact: true }).click()
  589 |   await expect(page.getByText('Validation can occur 30 days later.', { exact: true })).toBeVisible()
  590 | 
  591 |   await page.goBack()
  592 |   await expect(page.getByRole('heading', { name: 'Activity', exact: true })).toBeVisible()
  593 |   await page.goForward()
  594 |   await expect(page.getByRole('heading', { name: 'Qualified subscribers' })).toBeVisible()
  595 |   await page.reload()
  596 |   await expect(page.getByText('7', { exact: true })).toBeVisible()
  597 | 
  598 |   await page.waitForTimeout(350)
  599 |   const results = await new AxeBuilder({ page }).analyze()
  600 |   expect(results.violations).toEqual([])
  601 | })
  602 | 
  603 | test('admin imports a raw Store report and invalid files stay client-side', async ({ page }) => {
  604 |   await authenticate(page, 'admin')
  605 |   await page.route('**/rest/v1/rpc/admin_creator_source_health', async (route) => {
  606 |     await route.fulfill({
  607 |       status: 200,
  608 |       contentType: 'application/json',
  609 |       body: JSON.stringify([{
  610 |         provider: 'google',
  611 |         source_environment: 'production',
  612 |         status: 'healthy',
  613 |         last_attempt_at: '2026-09-02T12:00:00.000Z',
  614 |         last_success_at: '2026-09-02T12:00:00.000Z',
  615 |         source_data_through: '2026-09-01T23:59:59.000Z',
  616 |         imported_row_count: 12,
  617 |         matched_row_count: 12,
  618 |         last_error_code: null,
  619 |       }]),
  620 |     })
  621 |   })
  622 |   await page.route('**/rest/v1/rpc/admin_list_reconciliation_imports', async (route) => {
  623 |     await route.fulfill({
  624 |       status: 200,
  625 |       contentType: 'application/json',
  626 |       body: JSON.stringify([{
  627 |         import_id: '11111111-1111-4111-8111-111111111111',
  628 |         provider: 'google',
  629 |         source_environment: 'sandbox',
  630 |         period_start: '2026-08-01',
  631 |         period_end: '2026-08-31',
  632 |         currency: 'USD',
  633 |         file_name: 'earnings-2026-08.csv',
  634 |         file_sha256: 'a'.repeat(64),
  635 |         status: 'matched',
  636 |         row_count: 12,
  637 |         matched_count: 10,
  638 |         unmatched_count: 2,
  639 |         gross_minor: 15_000,
  640 |         report_total_net_minor: 12_345,
  641 |         creator_attributable_net_minor: 4_567,
  642 |         received_at: null,
  643 |         created_at: '2026-09-02T12:00:00.000Z',
  644 |       }]),
  645 |     })
  646 |   })
  647 | 
  648 |   const importRequests: Array<{ headers: Record<string, string>; body: string }> = []
  649 |   const financeActions: Array<Record<string, unknown>> = []
  650 |   await page.route('**/functions/v1/creator-store-report-import', async (route) => {
  651 |     const headers = route.request().headers()
  652 |     importRequests.push({
  653 |       headers,
  654 |       body: route.request().postDataBuffer()?.toString('utf8') ?? '',
  655 |     })
  656 |     if (headers['x-report-provider'] === 'apple') {
  657 |       await route.fulfill({
  658 |         status: 200,
  659 |         contentType: 'application/json',
  660 |         body: JSON.stringify({
  661 |           success: true,
  662 |           data: {
  663 |             provider: 'apple',
  664 |             imported: false,
  665 |             status: 'validated_no_offer_bearing_cohorts',
  666 |             report_row_count: 5,
  667 |             offer_bearing_cohort_count: 0,
  668 |             ignored_non_offer_row_count: 5,
  669 |           },
  670 |         }),
  671 |       })
  672 |       return
  673 |     }
  674 |     await route.fulfill({
  675 |       status: 200,
  676 |       contentType: 'application/json',
  677 |       body: JSON.stringify({
  678 |         success: true,
  679 |         data: { provider: 'google', exact_order_count: 1, source_row_count: 1 },
  680 |       }),
  681 |     })
  682 |   })
  683 |   await page.route('**/functions/v1/creator-finance-admin', async (route) => {
  684 |     financeActions.push(route.request().postDataJSON() as Record<string, unknown>)
  685 |     await route.fulfill({
  686 |       status: 200,
  687 |       contentType: 'application/json',
```