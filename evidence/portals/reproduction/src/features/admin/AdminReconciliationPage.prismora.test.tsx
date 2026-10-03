import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AdminReconciliationPage } from './AdminReconciliationPage'
import { AdminFinanceEnvironmentProvider } from './AdminFinanceEnvironmentProvider'
const { listReconciliationImports, listAdminSourceHealth } = vi.hoisted(() => ({ listReconciliationImports: vi.fn(), listAdminSourceHealth: vi.fn() }))
vi.mock('../../data/portalRepository', () => ({ portalRepository: { listReconciliationImports, listAdminSourceHealth } }))
afterEach(() => { cleanup(); vi.clearAllMocks() })
const row={importId:'synthetic-report',provider:'Google Play',sourceEnvironment:'sandbox',periodStart:'2026-08-01',periodEnd:'2026-08-31',currency:'USD',fileName:'synthetic.csv',fileSha256:'a'.repeat(64),status:'matched',rowCount:12,matchedCount:12,unmatchedCount:0,grossMinor:15000,reportTotalNetMinor:12345,creatorAttributableNetMinor:4567,receivedAt:null,createdAt:'2026-09-02T12:00:00Z'}
function show(){listAdminSourceHealth.mockResolvedValue([]);const client=new QueryClient({defaultOptions:{queries:{retry:false}}});render(<QueryClientProvider client={client}><AdminFinanceEnvironmentProvider><AdminReconciliationPage/></AdminFinanceEnvironmentProvider></QueryClientProvider>);return screen.getByRole('complementary',{name:'Next action'})}
describe('Prismora repair: guidance follows observed report state',()=>{
 it('does not infer matched from loading fallback',()=>{listReconciliationImports.mockReturnValue(new Promise(()=>{}));const next=show();expect(within(next).getByText('Loading reports')).toBeInTheDocument();expect(within(next).queryByRole('link',{name:'Review settlement evidence'})).not.toBeInTheDocument()})
 it('offers retry for unavailable reports and actually recovers to empty',async()=>{listReconciliationImports.mockRejectedValueOnce(new Error('Synthetic error')).mockResolvedValue([]);const next=show();await within(next).findByText('Report status unavailable');await userEvent.setup().click(within(next).getByRole('button',{name:'Retry reports'}));await within(next).findByRole('link',{name:'Import first report'});expect(listReconciliationImports).toHaveBeenCalledTimes(2)})
 it('offers import, not settlement for genuine empty',async()=>{listReconciliationImports.mockResolvedValue([]);const next=show();await within(next).findByText('No reports to review');expect(within(next).queryByRole('link',{name:'Review settlement evidence'})).not.toBeInTheDocument()})
 it('scopes matched guidance to only the rendered filtered page',async()=>{listReconciliationImports.mockResolvedValue([row]);const next=show();await within(next).findByText('Visible reports are matched');expect(within(next).getByText(/Only reports on this filtered page were evaluated/)).toBeInTheDocument()})
 it('directs unmatched records to investigation',async()=>{listReconciliationImports.mockResolvedValue([{...row,unmatchedCount:2,status:'partially_matched'}]);const next=show();await within(next).findByText('Review 2 unmatched rows');expect(within(next).getByRole('link',{name:'Review unmatched rows'})).toHaveAttribute('href','/admin/anomalies')})
})
