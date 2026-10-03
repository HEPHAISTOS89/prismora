# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authenticated-flows.spec.ts >> admin imports a raw Store report and invalid files stay client-side
- Location: e2e/authenticated-flows.spec.ts:603:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/Sep 2, 2026/).filter({ visible: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText(/Sep 2, 2026/).filter({ visible: true })

```

```yaml
- link "Skip to main content":
  - /url: "#main-content"
- complementary "Portal":
  - img "Protly"
  - button "Collapse navigation"
  - paragraph: Program administration
  - navigation "Main navigation":
    - group "Workspace":
      - paragraph: Workspace
      - link "Overview":
        - /url: /overview
    - group "Program":
      - paragraph: Program
      - link "Creators":
        - /url: /admin/creators
      - link "Terms & offers":
        - /url: /admin/terms
    - group "Revenue":
      - paragraph: Revenue
      - link "Transactions":
        - /url: /admin/transactions
      - link "Commissions":
        - /url: /admin/commissions
      - link "Reconciliation":
        - /url: /admin/reconciliation
      - link "Payouts":
        - /url: /admin/payouts
    - group "Assurance":
      - paragraph: Assurance
      - link "Qualified subscribers":
        - /url: /admin/qps
      - link "Anomalies":
        - /url: /admin/anomalies
      - link "Audit log":
        - /url: /admin/audit
  - strong: Protly operator
  - text: admin@example.test
  - button "Sign out"
  - paragraph
- main:
  - text: Finance mode
  - combobox "Admin finance environment":
    - option "Sandbox" [selected]
    - option "Production"
  - status: Test data · no real transfers
  - text: Program administration
  - strong: Reconciliation
  - text: Search creators
  - searchbox "Search creators"
  - text: ⌘ K
  - strong: Protly operator
  - text: admin@example.test
  - paragraph: Store reports
  - heading "Reconciliation" [level=1]
  - paragraph: Store reports must reconcile before commissions become payable.
  - link "Import report":
    - /url: "#import-report"
  - status:
    - heading "Source synchronization unavailable" [level=2]
    - paragraph: No source status yet. Financial data remains unverified until a successful sync.
  - list "Reconciliation workflow":
    - listitem:
      - text: "1"
      - strong: Import
    - listitem:
      - text: "2"
      - strong: Match
    - listitem:
      - text: "3"
      - strong: Record settlement
    - listitem:
      - text: "4"
      - strong: Finalize
  - region "Simulate Google settlement":
    - group "Simulate Google settlement action":
      - heading "Simulate Google settlement" [level=2]
      - paragraph: Dev only. Uses unreconciled Sandbox Google transactions; no real Store or bank funds are received.
      - text: Configure
  - form "Store report filters":
    - text: Provider
    - combobox "Provider":
      - option "All" [selected]
    - text: Status
    - combobox "Status":
      - option "All" [selected]
      - option "Draft"
      - option "Imported"
      - option "Partially matched"
      - option "Matched"
      - option "Received"
      - option "Failed"
    - text: Period
    - combobox "Period":
      - option "All" [selected]
  - alert:
    - heading "This data is temporarily unavailable" [level=2]
    - paragraph: Nothing was changed. Try loading the page again.
    - button "Try again"
  - complementary "Next action":
    - heading "Next action" [level=2]
    - strong: Reports are matched
    - paragraph: The current reports can continue to settlement review.
    - link "Record settlement":
      - /url: "#record-settlement"
    - separator
    - text: After review
    - strong: Record settlement
    - paragraph: Requires exact Store evidence and matching amounts.
- alert
```

# Test source

```ts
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
  688 |       body: JSON.stringify({
  689 |         success: true,
  690 |         data: { recorded: true, finalized: true, status: 'received', replayed: false },
  691 |       }),
  692 |     })
  693 |   })
  694 | 
  695 |   await page.goto('/admin/reconciliation')
> 696 |   await expect(page.getByText(/Sep 2, 2026/).filter({ visible: true })).toBeVisible()
      |                                                                         ^ Error: expect(locator).toBeVisible() failed
  697 |   await expect(page.getByText('12 / 12').filter({ visible: true })).toBeVisible()
  698 |   await expect(page.getByText('Store report total', { exact: true }).filter({ visible: true })).toBeVisible()
  699 |   await expect(page.getByText('Creator-attributable net', { exact: true }).filter({ visible: true })).toBeVisible()
  700 |   await expect(page.getByText('$123.45').filter({ visible: true })).toBeVisible()
  701 |   await expect(page.getByText('$45.67').filter({ visible: true })).toBeVisible()
  702 | 
  703 |   const importForm = await openAdminAction(page, 'Import a Store report')
  704 |   await importForm.getByLabel('Provider').selectOption('google')
  705 |   await importForm.getByLabel('Period start').fill('2026-08-01')
  706 |   await importForm.getByLabel('Period end').fill('2026-08-31')
  707 |   await importForm.getByLabel('Google Earnings report').setInputFiles({
  708 |     name: 'earnings.json',
  709 |     mimeType: 'application/json',
  710 |     buffer: Buffer.from('{"not":"a report"}'),
  711 |   })
  712 |   await importForm.getByRole('button', { name: 'Import report' }).click()
  713 |   await expect(importForm.getByRole('alert')).toContainText('ending in .csv')
  714 |   expect(importRequests).toHaveLength(0)
  715 | 
  716 |   const rawReport = 'Description,Transaction Type\nGPA.1234-5678-9012-34567,Charge'
  717 |   await importForm.getByLabel('Google Earnings report').setInputFiles({
  718 |     name: 'earnings-2026-08.csv',
  719 |     mimeType: 'text/csv',
  720 |     buffer: Buffer.from(rawReport),
  721 |   })
  722 |   await importForm.getByRole('button', { name: 'Import report' }).click()
  723 |   await expect(importForm.getByRole('status')).toHaveText('Store report imported successfully.')
  724 | 
  725 |   expect(importRequests).toHaveLength(1)
  726 |   expect(importRequests[0]?.body).toBe(rawReport)
  727 |   expect(importRequests[0]?.headers).toMatchObject({
  728 |     apikey: 'portal-public-test-key',
  729 |     'content-type': 'text/csv',
  730 |     'x-report-provider': 'google',
  731 |     'x-report-kind': 'earnings',
  732 |     'x-report-environment': 'sandbox',
  733 |     'x-report-period-start': '2026-08-01',
  734 |     'x-report-period-end': '2026-08-31',
  735 |     'x-report-file-name': 'earnings-2026-08.csv',
  736 |   })
  737 |   expect(importRequests[0]?.headers.authorization).toMatch(/^Bearer /)
  738 |   expect(importRequests[0]?.headers['x-report-sha256']).toMatch(/^[a-f0-9]{64}$/)
  739 | 
  740 |   await importForm.getByLabel('Provider').selectOption('apple')
  741 |   await importForm.getByLabel('Period start').fill('2026-08-01')
  742 |   await importForm.getByLabel('Period end').fill('2026-08-31')
  743 |   await importForm.getByLabel('Apple financial report').setInputFiles({
  744 |     name: 'financial-2026-08.tsv',
  745 |     mimeType: 'text/tab-separated-values',
  746 |     buffer: Buffer.from('Provider\tNet\nApple\t100'),
  747 |   })
  748 |   await importForm.getByRole('button', { name: 'Import report' }).click()
  749 |   await expect(importForm.getByRole('status')).toHaveText(
  750 |     'Report validated, no creator cohort imported.',
  751 |   )
  752 |   expect(importRequests).toHaveLength(2)
  753 | 
  754 |   const settlementForm = await openAdminAction(page, 'Record and finalize Store settlement')
  755 |   await settlementForm.getByLabel('Import UUID').fill('11111111-1111-4111-8111-111111111111')
  756 |   await settlementForm.getByLabel('Settlement reference').fill('google-settlement-2026-08')
  757 |   await settlementForm.getByLabel('Settlement amount (minor units)').fill('12500')
  758 |   await settlementForm.getByLabel('Settlement currency').fill('usd')
  759 |   await settlementForm.getByLabel('Received at').fill('2026-09-02T12:00')
  760 |   await settlementForm.getByRole('button', { name: 'Record settlement' }).click()
  761 |   await expect(settlementForm.getByRole('status')).toContainText('Action completed')
  762 | 
  763 |   expect(financeActions).toHaveLength(1)
  764 |   expect(financeActions[0]).toMatchObject({
  765 |     action: 'record_store_settlement',
  766 |     import_id: '11111111-1111-4111-8111-111111111111',
  767 |     payment_reference: 'google-settlement-2026-08',
  768 |     amount_minor: 12_500,
  769 |     currency: 'USD',
  770 |   })
  771 |   expect(financeActions[0]?.received_at).toEqual(expect.stringMatching(/Z$/))
  772 | })
  773 | 
  774 | test('creator sees only the aggregated authoritative synchronization status', async ({ page }) => {
  775 |   await authenticate(page, 'creator')
  776 |   await page.route('**/rest/v1/rpc/creator_portal_overview', async (route) => {
  777 |     await route.fulfill({
  778 |       status: 200,
  779 |       contentType: 'application/json',
  780 |       body: JSON.stringify([{
  781 |         creator_id: 'creator-1',
  782 |         display_name: 'Creator One',
  783 |         code: 'CREATOR20',
  784 |         code_status: 'active',
  785 |         creator_status: 'active',
  786 |         uses_count: 9,
  787 |         trials_count: 7,
  788 |         first_payments_count: 5,
  789 |         confirmed_customers: 5,
  790 |         estimated_net_minor: 10_000,
  791 |         confirmed_net_minor: 8_000,
  792 |         pending_minor: 1_200,
  793 |         payable_minor: 900,
  794 |         paid_minor: 3_000,
  795 |         currency: 'USD',
  796 |         next_batch_date: '2026-09-30',
```