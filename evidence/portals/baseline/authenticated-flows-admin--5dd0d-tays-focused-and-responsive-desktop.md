# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authenticated-flows.spec.ts >> admin overview stays focused and responsive
- Location: e2e/authenticated-flows.spec.ts:77:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('No open anomalies')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('No open anomalies')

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
  - strong: Overview
  - text: Search creators
  - searchbox "Search creators"
  - text: ⌘ K
  - strong: Protly operator
  - text: admin@example.test
  - paragraph: Program overview
  - heading "Creator program" [level=1]
  - paragraph: Attribution, test activity, commissions, and payout readiness.
  - link "Manage creators":
    - /url: /admin/creators
  - alert:
    - heading "This data is temporarily unavailable" [level=2]
    - paragraph: Nothing was changed. Try loading the page again.
    - button "Try again"
- alert
```

# Test source

```ts
  4   | type PortalRole = 'admin' | 'creator'
  5   | 
  6   | function jwt(role: PortalRole): string {
  7   |   const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url')
  8   |   return `${encode({ alg: 'none', typ: 'JWT' })}.${encode({
  9   |     aal: role === 'admin' ? 'aal2' : 'aal1',
  10  |     exp: Math.floor(Date.now() / 1000) + 3600,
  11  |     sub: `${role}-user`,
  12  |   })}.${encode({ test: true })}`
  13  | }
  14  | 
  15  | async function authenticate(page: Page, role: PortalRole) {
  16  |   const accessToken = jwt(role)
  17  |   const user = {
  18  |     id: `${role}-user`,
  19  |     aud: 'authenticated',
  20  |     role: 'authenticated',
  21  |     email: `${role}@example.test`,
  22  |     app_metadata: {},
  23  |     user_metadata: {},
  24  |     created_at: '2026-08-30T12:00:00.000Z',
  25  |   }
  26  | 
  27  |   await page.addInitScript(
  28  |     ({ session }) => localStorage.setItem('sb-127-auth-token', JSON.stringify(session)),
  29  |     {
  30  |       session: {
  31  |         access_token: accessToken,
  32  |         refresh_token: 'portal-test-refresh-token',
  33  |         expires_in: 3600,
  34  |         expires_at: Math.floor(Date.now() / 1000) + 3600,
  35  |         token_type: 'bearer',
  36  |         user,
  37  |       },
  38  |     },
  39  |   )
  40  | 
  41  |   await page.route('**/auth/v1/user', async (route) => {
  42  |     await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(user) })
  43  |   })
  44  |   await page.route('**/rest/v1/rpc/get_portal_membership', async (route) => {
  45  |     await route.fulfill({
  46  |       status: 200,
  47  |       contentType: 'application/json',
  48  |       body: JSON.stringify([{
  49  |         role,
  50  |         status: 'active',
  51  |         creator_id: role === 'creator' ? 'creator-1' : null,
  52  |         display_name: role === 'creator' ? 'Creator One' : 'Protly operator',
  53  |       }]),
  54  |     })
  55  |   })
  56  | }
  57  | 
  58  | async function openAdminAction(page: Page, title: string): Promise<Locator> {
  59  |   const creatorControls = page.locator('details#creator-controls')
  60  |   if (await creatorControls.count() > 0 && !(await creatorControls.evaluate((node) => (node as HTMLDetailsElement).open))) {
  61  |     await creatorControls.locator(':scope > summary').click()
  62  |   }
  63  |   const action = page.locator('section.admin-action').filter({
  64  |     has: page.locator('h2', { hasText: title }),
  65  |   })
  66  |   if (!(await action.isVisible())) {
  67  |     const targetId = await action.evaluate((node) => node.closest('[id]')?.id ?? '')
  68  |     if (targetId) {
  69  |       await page.evaluate((id) => { window.location.hash = id }, targetId)
  70  |       await expect(action).toBeVisible()
  71  |     }
  72  |   }
  73  |   await action.locator('summary').click()
  74  |   return action.locator('form')
  75  | }
  76  | 
  77  | test('admin overview stays focused and responsive', async ({ page }) => {
  78  |   await authenticate(page, 'admin')
  79  |   await page.route('**/rest/v1/rpc/admin_creator_overview', async (route) => {
  80  |     await route.fulfill({
  81  |       status: 200,
  82  |       contentType: 'application/json',
  83  |       body: JSON.stringify([{
  84  |         active_creators: 40,
  85  |         paused_creators: 2,
  86  |         disabled_creators: 1,
  87  |         provisional_attributions: 8,
  88  |         locked_attributions: 17,
  89  |         confirmed_attributions: 64,
  90  |         pending_commission_minor: 18640,
  91  |         approved_commission_minor: 9240,
  92  |         payable_commission_minor: 4530,
  93  |         paid_commission_minor: 13800,
  94  |         open_anomalies: 0,
  95  |         currency: 'USD',
  96  |         next_batch_date: '2026-10-30',
  97  |       }]),
  98  |     })
  99  |   })
  100 | 
  101 |   await page.goto('/admin')
  102 |   await expect(page.getByRole('heading', { name: 'Creator program' })).toBeVisible()
  103 |   await expect(page.getByRole('link', { name: 'Manage creators' })).toBeVisible()
> 104 |   await expect(page.getByText('No open anomalies')).toBeVisible()
      |                                                     ^ Error: expect(locator).toBeVisible() failed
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
  197 |   await expect(page.locator('.code-value:visible').filter({ hasText: 'PAY-2026-08' })).toBeVisible()
  198 | 
  199 |   const finalPayoutForm = await openAdminAction(page, 'Create a final residual payout')
  200 |   await finalPayoutForm.getByLabel('Disabled creator').selectOption(
  201 |     '33333333-3333-4333-8333-333333333333',
  202 |   )
  203 |   await finalPayoutForm.getByLabel('Include eligible balance through').fill('2026-08-31')
  204 |   await finalPayoutForm.getByLabel('Audit reason for threshold override').fill(
```