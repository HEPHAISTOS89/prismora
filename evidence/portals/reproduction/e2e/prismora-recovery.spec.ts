import { test } from './prismora-fixtures'
import { expect } from '@playwright/test'

for (const state of ['error','empty'] as const) {
 test(`Prismora reconciliation ${state} does not claim matched reports`,async({page})=>{
  const encode=(v:object)=>Buffer.from(JSON.stringify(v)).toString('base64url')
  const user={id:'admin-user',aud:'authenticated',role:'authenticated',email:'admin@example.test',app_metadata:{},user_metadata:{},created_at:'2026-09-01T12:00:00Z'}
  const token=`${encode({alg:'none',typ:'JWT'})}.${encode({aal:'aal2',exp:Math.floor(Date.now()/1000)+3600,sub:user.id})}.${encode({test:true})}`
  await page.addInitScript(({session})=>localStorage.setItem('sb-127-auth-token',JSON.stringify(session)),{session:{access_token:token,refresh_token:'synthetic-fixture-refresh',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,token_type:'bearer',user}})
  await page.route('**/auth/v1/user',r=>r.fulfill({json:user}))
  await page.route('**/rest/v1/rpc/*',r=>{
   const name=new URL(r.request().url()).pathname.split('/').at(-1)
   if(name==='get_portal_membership')return r.fulfill({json:[{role:'admin',status:'active',creator_id:null,display_name:'Protly operator'}]})
   if(name==='admin_list_reconciliation_imports_by_environment'&&state==='error')return r.fulfill({status:500,json:{message:'Synthetic unavailable service'}})
   return r.fulfill({json:[]})
  })
  await page.goto('/admin/reconciliation')
  await expect(page.getByRole('heading',{name:'Reconciliation',exact:true})).toBeVisible()
  if(state==='error')await expect(page.getByRole('heading',{name:'This data is temporarily unavailable'})).toBeVisible()
  else await expect(page.getByRole('status').filter({has:page.getByRole('heading',{name:'Nothing here yet'})})).toBeVisible()
  const next=page.getByRole('complementary',{name:'Next action'})
  await expect(next.getByText('Reports are matched',{exact:true})).toHaveCount(0)
  await expect(next.getByRole('link',{name:'Record settlement',exact:true})).toHaveCount(0)
  if(state==='error'){
   await expect(next.getByRole('button',{name:'Retry reports',exact:true})).toBeVisible()
   // Recover the actual fixture after the failed state, click retry, then inspect new state.
   await page.route('**/rest/v1/rpc/admin_list_reconciliation_imports_by_environment',r=>r.fulfill({json:[]}))
   await next.getByRole('button',{name:'Retry reports',exact:true}).click()
   await expect(next.getByRole('link',{name:'Import first report',exact:true})).toBeVisible()
  }else await expect(next.getByRole('link',{name:'Import first report',exact:true})).toBeVisible()
 })
}
