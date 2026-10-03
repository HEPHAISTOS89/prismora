# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: redesign-surfaces.spec.ts >> redesigned admin ledger and assurance surfaces render with accessible structure
- Location: e2e/redesign-surfaces.spec.ts:127:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: /^Show details for / }).first()

```

# Page snapshot

```yaml
- generic [active] [ref=f6e1]:
  - generic [ref=f6e3]:
    - link "Skip to main content" [ref=f6e4] [cursor=pointer]:
      - /url: "#main-content"
    - complementary "Portal" [ref=f6e5]:
      - generic [ref=f6e6]:
        - generic [ref=f6e7]:
          - img "Protly" [ref=f6e8]
          - generic [ref=f6e9]: Protly
        - button "Collapse navigation" [ref=f6e10] [cursor=pointer]
      - paragraph [ref=f6e13]: Program administration
      - navigation "Main navigation" [ref=f6e14]:
        - group "Workspace" [ref=f6e15]:
          - paragraph [ref=f6e16]: Workspace
          - link "Overview" [ref=f6e17] [cursor=pointer]:
            - /url: /overview
        - group "Program" [ref=f6e22]:
          - paragraph [ref=f6e23]: Program
          - link "Creators" [ref=f6e24] [cursor=pointer]:
            - /url: /admin/creators
          - link "Terms & offers" [ref=f6e29] [cursor=pointer]:
            - /url: /admin/terms
        - group "Revenue" [ref=f6e34]:
          - paragraph [ref=f6e35]: Revenue
          - link "Transactions" [ref=f6e36] [cursor=pointer]:
            - /url: /admin/transactions
          - link "Commissions" [ref=f6e41] [cursor=pointer]:
            - /url: /admin/commissions
          - link "Reconciliation" [ref=f6e46] [cursor=pointer]:
            - /url: /admin/reconciliation
          - link "Payouts" [ref=f6e51] [cursor=pointer]:
            - /url: /admin/payouts
        - group "Assurance" [ref=f6e56]:
          - paragraph [ref=f6e57]: Assurance
          - link "Qualified subscribers" [ref=f6e58] [cursor=pointer]:
            - /url: /admin/qps
          - link "Anomalies" [ref=f6e63] [cursor=pointer]:
            - /url: /admin/anomalies
          - link "Audit log" [ref=f6e68] [cursor=pointer]:
            - /url: /admin/audit
      - generic [ref=f6e73]:
        - generic [ref=f6e74]: P
        - generic [ref=f6e75]:
          - strong [ref=f6e76]: Protly operator
          - generic [ref=f6e77]: admin@example.test
        - button "Sign out" [ref=f6e78] [cursor=pointer]
        - paragraph [ref=f6e82]
    - main [ref=f6e83]:
      - generic [ref=f6e84]:
        - generic [ref=f6e85]: Finance mode
        - combobox "Admin finance environment" [ref=f6e86]:
          - option "Sandbox" [selected]
          - option "Production"
        - status [ref=f6e87]: Test data · no real transfers
      - generic "Current workspace" [ref=f6e88]:
        - generic [ref=f6e89]:
          - generic [ref=f6e90]: Program administration
          - generic [ref=f6e91]: /
          - strong [ref=f6e92]: Commissions
        - generic [ref=f6e93]:
          - generic [ref=f6e94]:
            - generic [ref=f6e95]: Search creators
            - searchbox "Search creators" [ref=f6e96]
            - generic [ref=f6e97]: ⌘ K
          - generic "Signed-in account" [ref=f6e98]:
            - generic [ref=f6e99]: P
            - generic [ref=f6e100]:
              - strong [ref=f6e101]: Protly operator
              - generic [ref=f6e102]: admin@example.test
      - generic [ref=f6e105]:
        - generic [ref=f6e106]:
          - generic [ref=f6e107]:
            - paragraph [ref=f6e108]: Append-only ledger
            - heading "Commissions" [level=1] [ref=f6e109]
            - paragraph [ref=f6e110]: What Protly owes creators, from approval through payout.
          - link "Add adjustment" [ref=f6e112] [cursor=pointer]:
            - /url: "#add-adjustment"
        - generic [ref=f6e115]:
          - generic [ref=f6e116]:
            - generic [ref=f6e117]: Creator
            - combobox "Creator" [ref=f6e118]:
              - option "All creators" [selected]
          - generic [ref=f6e119]:
            - generic [ref=f6e120]: Commission
            - combobox "Commission" [ref=f6e121]:
              - option "All states" [selected]
              - option "Pending"
              - option "Approved"
              - option "Reversed"
              - option "Adjusted"
          - generic [ref=f6e122]:
            - generic [ref=f6e123]: Settlement
            - combobox "Settlement" [ref=f6e124]:
              - option "All settlement states" [selected]
          - generic [ref=f6e125]:
            - generic [ref=f6e126]: Payout
            - combobox "Payout" [ref=f6e127]:
              - option "All payout states" [selected]
          - generic [ref=f6e128]:
            - generic [ref=f6e129]: Search commissions
            - searchbox "Search commissions" [ref=f6e131]
          - button "Apply" [ref=f6e132] [cursor=pointer]
        - status [ref=f6e133]:
          - heading "Nothing here yet" [level=2] [ref=f6e137]
          - paragraph [ref=f6e138]: New records will appear here when they are available.
  - alert [ref=f6e139]
```

# Test source

```ts
  59  |   admin_list_creator_qps: [{ qps_id: 'qps-1', creator_id: 'creator-1', source_environment: 'production', status: 'pending', first_paid_at: '2026-09-28T12:00:00Z', validated_at: null, reversed_at: null, first_transaction_id: 'txn-1', reversal_transaction_id: null }],
  60  |   admin_list_creators: [
  61  |     { creator_id: 'creator-1', display_name: 'Jordan Fields', contact_email: 'jordan@example.test', code_id: 'code-1', code: 'JORDAN20', code_status: 'active', creator_status: 'active', readiness_status: 'ready', activation_ready: true, payout_ready: true, confirmed_customers: 42, pending_minor: 18640, payable_minor: 4530, paid_minor: 13800, currency: 'USD' },
  62  |     { creator_id: 'creator-2', display_name: 'Maya Brooks', contact_email: 'maya@example.test', code_id: null, code: null, code_status: null, creator_status: 'under_review', readiness_status: 'setup_needed', activation_ready: false, payout_ready: false, confirmed_customers: 0, pending_minor: 0, payable_minor: 0, paid_minor: 0, currency: 'USD' },
  63  |     { creator_id: 'creator-3', display_name: 'Chris Rivera', contact_email: 'chris@example.test', code_id: 'code-3', code: 'CHRIS10', code_status: 'paused', creator_status: 'paused', readiness_status: 'payout_review', activation_ready: true, payout_ready: false, confirmed_customers: 17, pending_minor: 6240, payable_minor: 2115, paid_minor: 8900, currency: 'USD' },
  64  |     { creator_id: 'creator-4', display_name: 'Sophie Laurent', contact_email: 'sophie@example.test', code_id: 'code-4', code: 'SOPHIE15', code_status: 'active', creator_status: 'active', readiness_status: 'ready', activation_ready: true, payout_ready: true, confirmed_customers: 3, pending_minor: 1220, payable_minor: 0, paid_minor: 0, currency: 'USD' },
  65  |   ],
  66  |   admin_list_creator_anomalies: [{ anomaly_id: 'anomaly-1', creator_id: 'creator-1', anomaly_type: 'refund_after_approval', severity: 'high', status: 'open', billing_event_id: 'event-1', transaction_id: 'txn-1', message: 'Refund after commission approval', details: {}, created_at: '2026-09-30T12:00:00Z', resolved_at: null, resolution_note: null }],
  67  |   admin_list_creator_audit_events: [{ audit_event_id: 'audit-1', actor_user_id: 'admin-user', actor_role: 'admin', action: 'creator_status_updated', entity_type: 'creator', entity_id: 'creator-1', creator_id: 'creator-1', old_value: { status: 'invited' }, new_value: { status: 'active' }, reason: 'Creator setup complete', source_environment: 'production', created_at: '2026-09-29T12:00:00Z' }],
  68  |   admin_list_payout_batches: [
  69  |     { batch_id: 'batch-1', batch_reference: 'PAY-2026-09', period_start: '2026-09-01', period_end: '2026-09-30', currency: 'USD', status: 'approved', item_count: 4, total_minor: 4530, created_at: '2026-10-01T12:00:00Z', approved_at: '2026-10-02T12:00:00Z', paid_at: null, payment_reference: null },
  70  |     { batch_id: 'batch-2', batch_reference: 'PAY-2026-08', period_start: '2026-08-01', period_end: '2026-08-31', currency: 'USD', status: 'paid', item_count: 3, total_minor: 3890, created_at: '2026-09-01T12:00:00Z', approved_at: '2026-09-02T12:00:00Z', paid_at: '2026-09-04T12:00:00Z', payment_reference: 'WIRE-2042' },
  71  |   ],
  72  |   admin_get_creator_payout_profile: [],
  73  |   admin_list_reconciliation_imports: [
  74  |     { import_id: 'import-1', provider: 'App Store', source_environment: 'production', period_start: '2026-09-01', period_end: '2026-09-30', currency: 'USD', file_name: 'apple-september.tsv', file_sha256: 'verified-hash', status: 'partially_matched', row_count: 184, matched_count: 182, unmatched_count: 2, gross_minor: 436200, report_total_net_minor: 303420, creator_attributable_net_minor: 86400, received_at: null, created_at: '2026-10-01T12:00:00Z' },
  75  |     { import_id: 'import-2', provider: 'Google Play', source_environment: 'production', period_start: '2026-09-01', period_end: '2026-09-30', currency: 'USD', file_name: 'google-september.csv', file_sha256: 'verified-google-hash', status: 'matched', row_count: 96, matched_count: 96, unmatched_count: 0, gross_minor: 218100, report_total_net_minor: 152670, creator_attributable_net_minor: 44200, received_at: '2026-10-01T11:30:00Z', created_at: '2026-10-01T11:00:00Z' },
  76  |   ],
  77  |   admin_creator_source_health: [
  78  |     { provider: 'App Store', source_environment: 'production', status: 'healthy', last_attempt_at: '2026-10-01T12:00:00Z', last_success_at: '2026-10-01T12:00:00Z', source_data_through: '2026-09-30', imported_row_count: 184, matched_row_count: 182, last_error_code: null },
  79  |     { provider: 'Google Play', source_environment: 'production', status: 'healthy', last_attempt_at: '2026-10-01T12:00:00Z', last_success_at: '2026-10-01T12:00:00Z', source_data_through: '2026-09-30', imported_row_count: 96, matched_row_count: 96, last_error_code: null },
  80  |   ],
  81  | }
  82  | 
  83  | async function mockAdminData(page: Page) {
  84  |   await page.route('**/rest/v1/rpc/*', async (route) => {
  85  |     const name = new URL(route.request().url()).pathname.split('/').at(-1) ?? ''
  86  |     if (name === 'get_portal_membership') return route.fallback()
  87  |     await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(adminRpc[name] ?? []) })
  88  |   })
  89  |   await page.route('**/functions/v1/creator-admin', async (route) => {
  90  |     const action = route.request().postDataJSON().action
  91  |     const data = action === 'list_program_terms'
  92  |       ? [{ terms_id: 'terms-1', version: 1, client_discount_bps: 2000, creator_commission_bps: 3000, attribution_months: 12, safety_days: 30, trial_days: 3, payout_threshold_minor: 2500, payout_currency: 'USD', production_country_codes: ['US'], sandbox_country_codes: ['US', 'BE'], effective_from: '2026-09-01T00:00:00Z', effective_to: null, created_at: '2026-08-25T00:00:00Z' }]
  93  |       : action === 'list_offer_mappings'
  94  |         ? [
  95  |             { mapping_id: 'map-1', terms_id: 'terms-1', terms_version: 1, platform: 'app_store', source_environment: 'production', product_id: 'protly_annual', country_code: 'US', offer_identifier: 'creator20', enabled: true, updated_at: '2026-09-30T12:00:00Z' },
  96  |             { mapping_id: 'map-2', terms_id: 'terms-1', terms_version: 1, platform: 'play_store', source_environment: 'production', product_id: 'prtly:prtlyyrly', country_code: 'US', offer_identifier: 'creator20', enabled: true, updated_at: '2026-09-30T12:00:00Z' },
  97  |           ]
  98  |         : action === 'get_creator'
  99  |           ? [{ creator_id: 'creator-1', display_name: 'Jordan Fields', legal_name: 'Jordan Fields', contact_email: 'jordan@example.test', pending_contact_email: null, creator_status: 'active', readiness_status: 'setup_needed', activation_ready: false, approved: true, portal_linked: true, email_verified: true, agreement_accepted: true, active_code: true, app_store_ready: false, play_store_ready: false, payout_ready: false, missing_requirements: ['app_store_mapping', 'play_store_mapping'], portal_user_id: 'creator-user', portal_email: 'jordan@example.test', portal_access_status: 'active', payout_profile_configured: false, agreement_terms_id: 'terms-1' }]
  100 |           : action === 'list_codes'
  101 |             ? [{ code_id: 'code-1', creator_id: 'creator-1', creator_display_name: 'Jordan Fields', code: 'JORDAN20', status: 'active', terms_id: 'terms-1', terms_version: 1, active_from: '2026-09-01T00:00:00Z', active_until: null, created_at: '2026-08-25T00:00:00Z' }]
  102 |             : action === 'preview_creator'
  103 |               ? { creatorId: 'creator-1', displayName: 'Jordan Fields', contactEmail: 'jordan@example.test', creatorStatus: 'active', readinessStatus: 'ready', activationReady: true, missingRequirements: [], code: 'JORDAN20', codeStatus: 'active', usesCount: 58, confirmedCustomers: 42, pendingMinor: 18640, payableMinor: 4530, paidMinor: 13800, currency: 'USD', payoutReady: true, payoutThresholdMinor: 2500, payoutMethodLabel: 'Bank transfer' }
  104 |         : []
  105 |     await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, data }) })
  106 |   })
  107 |   await page.route('**/functions/v1/creator-finance-admin', async (route) => {
  108 |     await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, data: [] }) })
  109 |   })
  110 | }
  111 | 
  112 | test('approved admin login composition renders without an authenticated session', async ({ page }, testInfo) => {
  113 |   await page.setViewportSize(testInfo.project.name === 'desktop'
  114 |     ? { width: 1505, height: 1045 }
  115 |     : { width: 390, height: 844 })
  116 |   await page.goto('/login?next=%2Foverview')
  117 |   await expect(page.getByRole('heading', { name: 'Welcome back', exact: true })).toBeVisible()
  118 |   await expect(page.getByLabel('Email address')).toBeVisible()
  119 |   await expect(page.getByLabel('Password').first()).toBeVisible()
  120 |   await expectNoPageOverflow(page)
  121 |   expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  122 |   if (captureRoot || testInfo.project.name === 'desktop') {
  123 |     await page.screenshot({ path: capturePath(testInfo, '01-admin-login.png'), fullPage: false })
  124 |   }
  125 | })
  126 | 
  127 | test('redesigned admin ledger and assurance surfaces render with accessible structure', async ({ page }, testInfo) => {
  128 |   await page.setViewportSize(testInfo.project.name === 'desktop'
  129 |     ? { width: 1505, height: 1045 }
  130 |     : { width: 390, height: 844 })
  131 |   await authenticate(page, 'admin')
  132 |   await mockAdminData(page)
  133 |   const surfaces = [
  134 |     ['/overview', 'Creator program', '02-admin-overview.png'],
  135 |     ['/admin/creators', 'Creators', '03-admin-creators.png'],
  136 |     ['/admin/creators/creator-1', 'Jordan Fields', '04-admin-creator-detail.png'],
  137 |     ['/admin/transactions', 'Transactions', '05-admin-transactions.png'],
  138 |     ['/admin/terms', 'Terms & Store offers', '06-admin-terms-store-offers.png'],
  139 |     ['/admin/creators/creator-1/preview', 'Jordan Fields', '07-admin-creator-preview.png'],
  140 |     ['/admin/commissions', 'Commissions', '08-admin-commissions.png'],
  141 |     ['/admin/reconciliation', 'Reconciliation', '09-admin-reconciliation.png'],
  142 |     ['/admin/payouts', 'Payout batches', '10-admin-payouts.png'],
  143 |     ['/admin/qps', 'Qualified subscribers', '11-admin-qualified-subscribers.png'],
  144 |     ['/admin/anomalies', 'Anomalies', '12-admin-anomalies.png'],
  145 |     ['/admin/audit', 'Audit log', '13-admin-audit-log.png'],
  146 |   ] as const
  147 |   for (const [routePath, heading, filename] of surfaces) {
  148 |     await page.goto(routePath)
  149 |     const expandNavigation = page.getByRole('button', { name: 'Expand navigation' })
  150 |     if (await expandNavigation.count()) {
  151 |       await expandNavigation.click()
  152 |       await page.waitForTimeout(250)
  153 |     }
  154 |     await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible()
  155 |     await expectNoPageOverflow(page)
  156 |     expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  157 |     if ((captureRoot || testInfo.project.name === 'desktop') && filename) {
  158 |       if (routePath === '/admin/commissions') {
> 159 |         await page.getByRole('button', { name: /^Show details for / }).first().click()
      |                                                                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  160 |       }
  161 |       await page.screenshot({ path: capturePath(testInfo, filename), fullPage: false })
  162 |     }
  163 |   }
  164 | })
  165 | 
  166 | const creatorRpc: Record<string, unknown[]> = {
  167 |   creator_portal_overview: [{ creator_status: 'active', code: 'JORDAN20', code_status: 'active', uses_count: 58, trials_count: 47, first_payments_count: 42, confirmed_customers: 40, estimated_net_minor: 52380, confirmed_net_minor: 41760, pending_minor: 18640, approved_minor: 9250, payable_minor: 4530, paid_minor: 13800, currency: 'USD', next_batch_date: '2026-10-30' }],
  168 |   creator_portal_source_health: [{ status: 'healthy', last_success_at: '2026-10-01T12:00:00Z', source_data_through: '2026-09-30T23:59:59Z' }],
  169 |   creator_portal_sandbox_overview: [{ transactions_count: 8, confirmed_attributions: 6, commission_estimate_minor: 348, currency: 'USD', last_activity_at: '2026-09-30T18:30:00Z' }],
  170 |   creator_portal_activity: [
  171 |     { public_reference: 'ACT-71B', occurred_at: '2026-09-28T12:00:00Z', plan: 'Annual', store: 'app_store', event_kind: 'first_payment', status: 'confirmed' },
  172 |     { public_reference: 'ACT-82C', occurred_at: '2026-09-27T09:30:00Z', plan: 'Monthly', store: 'play_store', event_kind: 'trial_started', status: 'pending' },
  173 |     { public_reference: 'ACT-93D', occurred_at: '2026-09-24T15:45:00Z', plan: 'Quarterly', store: 'app_store', event_kind: 'renewal', status: 'confirmed' },
  174 |   ],
  175 |   creator_portal_commissions: [{ public_reference: 'COM-71B', occurred_at: '2026-09-28T12:00:00Z', plan: 'Annual', net_minor: 6240, commission_minor: 1872, currency: 'USD', commission_state: 'approved', settlement_state: 'received', payout_state: 'payable' }],
  176 |   creator_portal_payments: [{ payment_id: 'pay-1', batch_reference: 'PAY-2026-09', period_start: '2026-09-01', period_end: '2026-09-30', amount_minor: 4530, currency: 'USD', status: 'paid', paid_at: '2026-10-01T12:00:00Z', payment_reference: 'WIRE-2042' }],
  177 |   creator_portal_statements: [{ statement_month: '2026-09', generated_at: '2026-10-01T12:00:00Z', opening_minor: 0, earned_minor: 1872, adjusted_minor: 0, paid_minor: 0, closing_minor: 1872, currency: 'USD' }],
  178 |   creator_portal_account: [{ creator_id: 'creator-1', display_name: 'Jordan Fields', code: 'JORDAN20', code_status: 'active', creator_status: 'active', payout_currency: 'USD', payout_threshold_minor: 2500, payout_method_label: 'Bank transfer' }],
  179 |   creator_portal_qps: [{ pending_count: 3, validated_count: 64, reversed_count: 2 }],
  180 | }
  181 | 
  182 | async function mockCreatorData(page: Page) {
  183 |   await page.route('**/rest/v1/rpc/*', async (route) => {
  184 |     const name = new URL(route.request().url()).pathname.split('/').at(-1) ?? ''
  185 |     if (name === 'get_portal_membership') return route.fallback()
  186 |     await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(creatorRpc[name] ?? []) })
  187 |   })
  188 |   await page.route('**/functions/v1/creator-portal', async (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, data: [{ qps_id: 'qps-1', status: 'pending', first_paid_at: '2026-09-28T12:00:00Z', validated_at: null, reversed_at: null }] }) }))
  189 | }
  190 | 
  191 | test('redesigned creator earnings and account surfaces remain accessible', async ({ page }, testInfo) => {
  192 |   await page.setViewportSize(testInfo.project.name === 'desktop'
  193 |     ? { width: 1505, height: 1045 }
  194 |     : { width: 390, height: 844 })
  195 |   await authenticate(page, 'creator')
  196 |   await mockCreatorData(page)
  197 |   const surfaces = [
  198 |     ['/creator', 'Your creator program', '15-creator-overview.png'],
  199 |     ['/creator/activity', 'Activity', '16-creator-activity.png'],
  200 |     ['/creator/qps', 'Qualified subscribers', '17-creator-qualified-subscribers.png'],
  201 |     ['/creator/commissions', 'Commissions', '18-creator-commissions.png'],
  202 |     ['/creator/payments', 'Payments', '19-creator-payments.png'],
  203 |     ['/creator/statements', 'Statements', '20-creator-statements.png'],
  204 |     ['/creator/account', 'Account', '21-creator-account.png'],
  205 |   ] as const
  206 |   for (const [path, heading, filename] of surfaces) {
  207 |     await page.goto(path)
  208 |     await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible()
  209 |     await expectNoPageOverflow(page)
  210 |     expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  211 |     if (captureRoot || testInfo.project.name === 'desktop') await page.screenshot({ path: capturePath(testInfo, filename), fullPage: false })
  212 |   }
  213 | })
  214 | 
  215 | test('creator invitation login remains calm and responsive', async ({ page }, testInfo) => {
  216 |   await page.setViewportSize(testInfo.project.name === 'desktop'
  217 |     ? { width: 1505, height: 1045 }
  218 |     : { width: 390, height: 844 })
  219 |   await page.goto('/login?next=%2Fcreator')
  220 |   await expect(page.getByRole('heading', { name: 'Welcome back', exact: true })).toBeVisible()
  221 |   await expect(page.getByRole('button', { name: 'Email me a one-time code' })).toBeVisible()
  222 |   await expectNoPageOverflow(page)
  223 |   expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  224 |   if (captureRoot || testInfo.project.name === 'desktop') {
  225 |     await page.screenshot({ path: capturePath(testInfo, '14-creator-login.png'), fullPage: false })
  226 |   }
  227 | })
  228 | 
```