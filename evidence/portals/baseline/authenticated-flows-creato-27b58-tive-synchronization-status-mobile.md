# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authenticated-flows.spec.ts >> creator sees only the aggregated authoritative synchronization status
- Location: e2e/authenticated-flows.spec.ts:774:1

# Error details

```
Error: locator.click: Error: strict mode violation: locator('details.sandbox-overview').locator('summary') resolved to 2 elements:
    1) <summary>…</summary> aka getByText('Purchase verificationRecent test activity for this creator codeSandbox')
    2) <summary>View test transactions</summary> aka getByText('View test transactions')

Call log:
  - waiting for locator('details.sandbox-overview').locator('summary')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - link "Skip to main content" [ref=e4] [cursor=pointer]:
      - /url: "#main-content"
    - banner [ref=e5]:
      - button "Open navigation" [ref=e6] [cursor=pointer]
      - img "Protly" [ref=e10]
      - generic [ref=e11]: Overview
    - main [ref=e12]:
      - generic [ref=e13]:
        - generic [ref=e15]:
          - paragraph [ref=e16]: Overview
          - heading "Your creator program" [level=1] [ref=e17]
          - paragraph [ref=e18]: See what your code generated, what is still clearing, and what Protly can pay next.
        - region [ref=e19]:
          - generic [ref=e20]:
            - generic [ref=e21]: Payable balance
            - strong [ref=e24]: $9.00
            - generic [ref=e25]: Ready for the next approved payout batch
          - generic [ref=e26]:
            - generic [ref=e27]:
              - term [ref=e28]: Pending
              - definition [ref=e29]: $12.00
            - generic [ref=e30]:
              - term [ref=e31]: Next batch
              - definition [ref=e32]: Sep 30, 2026
          - link "View commissions" [ref=e33] [cursor=pointer]:
            - /url: /creator/commissions
        - region "Creator code" [ref=e34]:
          - generic [ref=e35]:
            - generic [ref=e36]: Your creator code
            - strong [ref=e39]: CREATOR20
          - generic [ref=e40]:
            - generic [ref=e41]: Active
            - button "Copy code" [ref=e43] [cursor=pointer]
        - region [ref=e46]:
          - generic [ref=e47]:
            - heading "From code to customer" [level=2] [ref=e48]
            - paragraph [ref=e49]: Production results; test activity stays separate.
          - generic [ref=e50]:
            - article [ref=e51]:
              - generic [ref=e52]: Code uses
              - strong [ref=e57]: "9"
              - generic [ref=e58]: Includes test uses
            - article [ref=e59]:
              - generic [ref=e60]: Code activations
              - strong [ref=e65]: "7"
            - article [ref=e66]:
              - generic [ref=e67]: First payments
              - strong [ref=e72]: "5"
            - article [ref=e73]:
              - generic [ref=e74]: Confirmed customers
              - strong [ref=e79]: "5"
        - group [ref=e80]:
          - generic "Purchase verification Recent test activity for this creator code Sandbox" [ref=e81] [cursor=pointer]:
            - generic [ref=e82]:
              - strong [ref=e83]: Purchase verification
              - generic [ref=e84]: Recent test activity for this creator code
            - generic [ref=e85]: Sandbox
        - region "Financial data synchronization" [ref=e87]:
          - generic [ref=e88]:
            - generic [ref=e89]: Production reporting status
            - strong [ref=e90]: Last successful sync Sep 2, 2026, 12:00 PM UTC
            - generic [ref=e91]: Store and billing data through Sep 1, 2026, 11:59 PM UTC
            - generic [ref=e92]: Financial metrics reflect verified Production activity.
          - generic [ref=e93]: Healthy
        - generic [ref=e95]:
          - generic [ref=e96]:
            - heading "Money attributed to your code" [level=2] [ref=e99]
            - generic [ref=e100]:
              - generic [ref=e101]:
                - generic [ref=e102]: Estimated net attributed
                - strong [ref=e103]: $100.00
              - generic [ref=e104]:
                - generic [ref=e105]: Confirmed net attributed
                - strong [ref=e106]: $80.00
              - generic [ref=e107]:
                - generic [ref=e108]: Total paid
                - strong [ref=e109]: $30.00
          - generic [ref=e110]:
            - generic [ref=e112]:
              - heading "When money becomes payable" [level=2] [ref=e113]
              - paragraph [ref=e114]: Three checks protect both creators and customers.
            - paragraph [ref=e115]: Each commission stays pending for at least 30 days after its customer payment.
            - group [ref=e116]:
              - generic "How a commission becomes payable" [ref=e117] [cursor=pointer]
            - link "View commissions" [ref=e118] [cursor=pointer]:
              - /url: /creator/commissions
  - alert [ref=e119]
```

# Test source

```ts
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
  797 |       }]),
  798 |     })
  799 |   })
  800 |   await page.route('**/rest/v1/rpc/creator_portal_source_health', async (route) => {
  801 |     expect(route.request().postDataJSON()).toEqual({})
  802 |     await route.fulfill({
  803 |       status: 200,
  804 |       contentType: 'application/json',
  805 |       body: JSON.stringify([{
  806 |         status: 'healthy',
  807 |         last_success_at: '2026-09-02T12:00:00.000Z',
  808 |         source_data_through: '2026-09-01T23:59:59.000Z',
  809 |       }]),
  810 |     })
  811 |   })
  812 |   await page.route('**/rest/v1/rpc/creator_portal_sandbox_overview', async (route) => {
  813 |     expect(route.request().postDataJSON()).toEqual({})
  814 |     await route.fulfill({
  815 |       status: 200,
  816 |       contentType: 'application/json',
  817 |       body: JSON.stringify([{
  818 |         confirmed_attributions: 1,
  819 |         transactions_count: 1,
  820 |         commission_estimate_minor: 1512,
  821 |         currency: 'USD',
  822 |         last_activity_at: '2026-09-10T14:58:00.000Z',
  823 |       }]),
  824 |     })
  825 |   })
  826 | 
  827 |   await page.goto('/creator')
  828 |   const syncSummary = page.getByLabel('Financial data synchronization')
  829 |   await expect(syncSummary.getByText(/Last successful sync Sep 2, 2026/)).toBeVisible()
  830 |   await expect(syncSummary.getByText(/Store and billing data through Sep 1, 2026/)).toBeVisible()
  831 |   await expect(syncSummary.getByText('Healthy')).toBeVisible()
  832 |   await expect(syncSummary.getByText('google')).toHaveCount(0)
  833 |   await expect(syncSummary.getByText('revenuecat')).toHaveCount(0)
  834 |   const purchaseVerification = page.locator('details.sandbox-overview')
  835 |   await expect(purchaseVerification.getByText('Purchase verification')).toBeVisible()
> 836 |   await purchaseVerification.locator('summary').click()
      |                                                 ^ Error: locator.click: Error: strict mode violation: locator('details.sandbox-overview').locator('summary') resolved to 2 elements:
  837 |   await expect(page.getByText('$15.12')).toBeVisible()
  838 |   await expect(page.getByText(/never payable/i)).toHaveCount(0)
  839 |   const hasHorizontalOverflow = await page.evaluate(
  840 |     () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  841 |   )
  842 |   expect(hasHorizontalOverflow).toBe(false)
  843 |   await page.evaluate(() => { window.scrollTo(0, 0); (document.activeElement as HTMLElement | null)?.blur() })
  844 |   await page.screenshot({
  845 |     path: `e2e/artifacts/creator-overview-${page.viewportSize()?.width && page.viewportSize()!.width < 700 ? 'mobile' : 'desktop'}.png`,
  846 |     fullPage: false,
  847 |   })
  848 | })
  849 | 
```