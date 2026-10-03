# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authenticated-flows.spec.ts >> admin can inspect a batch and record one payout item reference
- Location: e2e/authenticated-flows.spec.ts:114:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.code-value:visible').filter({ hasText: 'PAY-2026-08' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('.code-value:visible').filter({ hasText: 'PAY-2026-08' })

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
  - strong: Payouts
  - text: Search creators
  - searchbox "Search creators"
  - text: ⌘ K
  - strong: Protly operator
  - text: admin@example.test
  - paragraph: Manual payments
  - heading "Payout batches" [level=1]
  - paragraph: Prepare and record manual transfers. This portal never moves money.
  - region "Visible sandbox payout batch totals (USD)":
    - article:
      - text: Payable now
      - strong: $0.00
    - article:
      - text: In review
      - strong: $0.00
    - article:
      - text: Paid
      - strong: $0.00
    - article:
      - text: Visible batches
      - strong: "0"
  - list "Manual payout workflow":
    - listitem:
      - text: "1"
      - strong: Prepare
    - listitem:
      - text: "2"
      - strong: Review
    - listitem:
      - text: "3"
      - strong: Record transfer
    - listitem:
      - text: "4"
      - strong: Close batch
  - region "Payout controls":
    - paragraph: Controlled operations
    - heading "Payout controls" [level=2]
    - paragraph: Prepare, review, and record manual transfers. Each action remains auditable.
    - region "Create a monthly payout batch":
      - group "Create a monthly payout batch action":
        - heading "Create a monthly payout batch" [level=2]
        - paragraph: Includes eligible commissions from received Store settlements. No money moves; sub-threshold balances carry forward.
        - text: Configure
    - region "Create a final residual payout":
      - group "Create a final residual payout action":
        - heading "Create a final residual payout" [level=2]
        - paragraph: Disabled creators only. Overrides the threshold for eligible, received, unclaimed Production balance. Serious anomalies block it; an audited reason is required.
        - text: Configure
    - region "Advance or close a batch":
      - group "Advance or close a batch action":
        - heading "Advance or close a batch" [level=2]
        - paragraph: Test lifecycle only; the same admin may review and approve a Sandbox batch. Paid records a simulated transfer reference.
        - text: Configure
  - text: Status
  - combobox "Status":
    - option "All" [selected]
    - option "Draft"
    - option "Reviewed"
    - option "Approved"
    - option "Exported"
    - option "Paid"
    - option "Failed"
  - alert:
    - heading "This data is temporarily unavailable" [level=2]
    - paragraph: Nothing was changed. Try loading the page again.
    - button "Try again"
  - region "Batch payout items":
    - heading "Batch payout items" [level=2]
    - paragraph: Select a batch to review payout destinations. Only queued items in an exported batch can be marked paid or failed.
    - text: Payout batch
    - combobox "Payout batch":
      - option "Select a batch" [selected]
    - status:
      - heading "Select a payout batch" [level=2]
      - paragraph: Creator payout items and available actions appear here.
- alert
```

# Test source

```ts
  97  |       }]),
  98  |     })
  99  |   })
  100 | 
  101 |   await page.goto('/admin')
  102 |   await expect(page.getByRole('heading', { name: 'Creator program' })).toBeVisible()
  103 |   await expect(page.getByRole('link', { name: 'Manage creators' })).toBeVisible()
  104 |   await expect(page.getByText('No open anomalies')).toBeVisible()
  105 |   await expect(page.getByRole('navigation', { name: 'Creator program operations' })).toBeVisible()
  106 |   expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  107 |   await page.evaluate(() => { window.scrollTo(0, 0); (document.activeElement as HTMLElement | null)?.blur() })
  108 |   await page.screenshot({
  109 |     path: `e2e/artifacts/admin-${page.viewportSize()?.width && page.viewportSize()!.width < 700 ? 'mobile' : 'overview-desktop'}.png`,
  110 |     fullPage: false,
  111 |   })
  112 | })
  113 | 
  114 | test('admin can inspect a batch and record one payout item reference', async ({ page }) => {
  115 |   await authenticate(page, 'admin')
  116 |   await page.route('**/rest/v1/rpc/admin_list_payout_batches', async (route) => {
  117 |     await route.fulfill({
  118 |       status: 200,
  119 |       contentType: 'application/json',
  120 |       body: JSON.stringify([{
  121 |         batch_id: '11111111-1111-4111-8111-111111111111',
  122 |         batch_reference: 'PAY-2026-08',
  123 |         period_start: '2026-08-01',
  124 |         period_end: '2026-08-31',
  125 |         currency: 'USD',
  126 |         status: 'exported',
  127 |         item_count: 4,
  128 |         total_minor: 12000,
  129 |         created_at: '2026-08-30T12:00:00.000Z',
  130 |         approved_at: '2026-08-30T13:00:00.000Z',
  131 |         paid_at: null,
  132 |         payment_reference: null,
  133 |       }]),
  134 |     })
  135 |   })
  136 |   await page.route('**/rest/v1/rpc/admin_list_creators', async (route) => {
  137 |     await route.fulfill({
  138 |       status: 200,
  139 |       contentType: 'application/json',
  140 |       body: JSON.stringify([{
  141 |         creator_id: '33333333-3333-4333-8333-333333333333',
  142 |         display_name: 'Retired Creator LLC',
  143 |         contact_email: 'retired@example.test',
  144 |         code_id: null,
  145 |         code: null,
  146 |         code_status: null,
  147 |         creator_status: 'disabled',
  148 |         confirmed_customers: 4,
  149 |         pending_minor: 0,
  150 |         payable_minor: 1200,
  151 |         paid_minor: 5000,
  152 |         currency: 'USD',
  153 |       }]),
  154 |     })
  155 |   })
  156 | 
  157 |   const submittedBodies: unknown[] = []
  158 |   await page.route('**/functions/v1/creator-finance-admin', async (route) => {
  159 |     const body = route.request().postDataJSON()
  160 |     if (body.action === 'list_payout_items') {
  161 |       await route.fulfill({
  162 |         status: 200,
  163 |         contentType: 'application/json',
  164 |         body: JSON.stringify({
  165 |           success: true,
  166 |           data: [{
  167 |             item_id: '22222222-2222-4222-8222-222222222222',
  168 |             batch_id: '11111111-1111-4111-8111-111111111111',
  169 |             batch_reference: 'PAY-2026-08',
  170 |             creator_id: 'creator-1',
  171 |             creator_display_name: 'Creator One LLC',
  172 |             payout_method_label: 'Bank transfer',
  173 |             payout_method_reference: 'Account ending 4242',
  174 |             amount_minor: 4200,
  175 |             currency: 'USD',
  176 |             status: 'queued',
  177 |             payment_reference: null,
  178 |             created_at: '2026-08-30T12:00:00.000Z',
  179 |             paid_at: null,
  180 |             reason: null,
  181 |           }],
  182 |         }),
  183 |       })
  184 |       return
  185 |     }
  186 | 
  187 |     submittedBodies.push(body)
  188 |     await route.fulfill({
  189 |       status: 200,
  190 |       contentType: 'application/json',
  191 |       body: JSON.stringify({ success: true, data: { item_id: 'item-1' } }),
  192 |     })
  193 |   })
  194 | 
  195 |   await page.goto('/admin/payouts')
  196 |   await expect(page.getByRole('heading', { name: 'Payout batches' })).toBeVisible()
> 197 |   await expect(page.locator('.code-value:visible').filter({ hasText: 'PAY-2026-08' })).toBeVisible()
      |                                                                                        ^ Error: expect(locator).toBeVisible() failed
  198 | 
  199 |   const finalPayoutForm = await openAdminAction(page, 'Create a final residual payout')
  200 |   await finalPayoutForm.getByLabel('Disabled creator').selectOption(
  201 |     '33333333-3333-4333-8333-333333333333',
  202 |   )
  203 |   await finalPayoutForm.getByLabel('Include eligible balance through').fill('2026-08-31')
  204 |   await finalPayoutForm.getByLabel('Audit reason for threshold override').fill(
  205 |     'Creator relationship ended; release residual balance.',
  206 |   )
  207 |   await finalPayoutForm.getByRole('button', { name: 'Create final draft batch' }).click()
  208 |   await expect(finalPayoutForm.getByRole('status')).toContainText('Action completed')
  209 | 
  210 |   await page.locator('.payout-items-panel__selector select').selectOption(
  211 |     '11111111-1111-4111-8111-111111111111',
  212 |   )
  213 |   await expect(page.getByText('Creator One LLC').filter({ visible: true })).toBeVisible()
  214 |   await expect(page.getByText('Account ending 4242').filter({ visible: true })).toBeVisible()
  215 | 
  216 |   const form = page.locator('.payout-item-action:visible')
  217 |   await form.getByLabel('Item action').selectOption('mark_payout_item_paid')
  218 |   await form.getByLabel('Payment reference').fill('wire-2026-08-0042')
  219 |   await form.getByRole('button', { name: 'Save item' }).click()
  220 | 
  221 |   await expect(form.getByRole('status')).toContainText('Recorded')
  222 |   expect(submittedBodies).toContainEqual({
  223 |     action: 'create_final_payout_batch',
  224 |     creator_id: '33333333-3333-4333-8333-333333333333',
  225 |     period_end: '2026-08-31',
  226 |     currency: 'USD',
  227 |     reason: 'Creator relationship ended; release residual balance.',
  228 |   })
  229 |   expect(submittedBodies).toContainEqual({
  230 |     action: 'mark_payout_item_paid',
  231 |     item_id: '22222222-2222-4222-8222-222222222222',
  232 |     payment_reference: 'wire-2026-08-0042',
  233 |   })
  234 | 
  235 |   await page.waitForTimeout(350)
  236 |   const results = await new AxeBuilder({ page }).analyze()
  237 |   expect(results.violations).toEqual([])
  238 | })
  239 | 
  240 | test('admin can complete creator setup and maintain shared Store offers', async ({ page }) => {
  241 |   await authenticate(page, 'admin')
  242 |   await page.route('**/rest/v1/rpc/admin_list_creator_transactions', async (route) => {
  243 |     await route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
  244 |   })
  245 |   await page.route('**/rest/v1/rpc/admin_list_creator_commissions', async (route) => {
  246 |     await route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
  247 |   })
  248 |   await page.route('**/rest/v1/rpc/admin_list_creators', async (route) => {
  249 |     await route.fulfill({
  250 |       status: 200,
  251 |       contentType: 'application/json',
  252 |       body: JSON.stringify([{
  253 |         creator_id: '33333333-3333-4333-8333-333333333333',
  254 |         display_name: 'New Creator LLC',
  255 |         contact_email: 'creator@example.test',
  256 |         code_id: null,
  257 |         code: null,
  258 |         code_status: null,
  259 |         creator_status: 'active',
  260 |         confirmed_customers: 0,
  261 |         pending_minor: 0,
  262 |         payable_minor: 0,
  263 |         paid_minor: 0,
  264 |         currency: null,
  265 |       }]),
  266 |     })
  267 |   })
  268 |   await page.route('**/rest/v1/rpc/admin_get_creator_payout_profile', async (route) => {
  269 |     expect(route.request().postDataJSON()).toEqual({
  270 |       p_creator_id: '33333333-3333-4333-8333-333333333333',
  271 |     })
  272 |     await route.fulfill({
  273 |       status: 200,
  274 |       contentType: 'application/json',
  275 |       body: JSON.stringify([{
  276 |         creator_id: '33333333-3333-4333-8333-333333333333',
  277 |         payout_currency: 'USD',
  278 |         payout_threshold_minor: 2500,
  279 |         payout_method_label: null,
  280 |         payout_method_reference_set: false,
  281 |       }]),
  282 |     })
  283 |   })
  284 | 
  285 |   const submittedBodies: Array<Record<string, unknown>> = []
  286 |   await page.route('**/functions/v1/creator-admin', async (route) => {
  287 |     const body = route.request().postDataJSON() as Record<string, unknown>
  288 |     if (body.action === 'get_creator') {
  289 |       await route.fulfill({
  290 |         status: 200,
  291 |         contentType: 'application/json',
  292 |         body: JSON.stringify({ success: true, data: [{
  293 |           creator_id: '33333333-3333-4333-8333-333333333333',
  294 |           display_name: 'New Creator LLC',
  295 |           legal_name: null,
  296 |           contact_email: 'creator@example.test',
  297 |           creator_status: 'active',
```