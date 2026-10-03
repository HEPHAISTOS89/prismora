# Prismora 0.2 — first principles and acceptance contract
Status: implementation specification, not proof of completion. Original private experimental system. No universal-best claim.

## Socratic questions → decisions
1. What does the user hire the system to do? Turn vague intent into a product-specific usable web experience, not a fashionable screenshot. Therefore judge product comprehension, task completion and visual direction separately.
2. What survives a creative redesign? Authentic product truth, authorized business behavior, accessibility and user control. Visual topology/type/media/motion may change; an existing DESIGN.md is evidence, not an immutable law.
3. What cannot a prompt alone establish? Successful installation, runtime state, contrast/actionability, persistence or backend outcome. Therefore separate instructions, deterministic tools, actual browser actions and author judgement.
4. What counts as slop? An observed generic/damaging mismatch with task/context, not a font/hex by itself. Therefore technical findings can fail checks; contextual hypotheses require reasoning or evidence, not automatic aesthetic conviction.
5. What must npx do? Install maintained resources predictably, preserve edits/other skills, update or remove only owned unchanged files, report prerequisites and support dry-run. It must not publish private code, silently spend money, auto-deploy or pretend to create tools/model entitlement.
6. How can we improve on references? Integrate traceable intent→surface→rule→source→render→journey→decision links; preserve failed evidence; test meaningful alternative experiences. These are differentiating hypotheses, not proven exclusive inventions.
7. How do we know improvement is real? Actual positive AND adversarial negative lab controls, current source-bound receipts, blind/equal-condition generated candidates where feasible, and abstention when coverage is incomplete. One example or a score cannot prove global superiority.

## Scope of this version
- Real Node/npm bin `prismora`: install/update/uninstall/doctor/init/audit/verify/coverage/decide/asset/route/package-facing help. npx from our local npm tarball is executed in disposable targets. Public npm release/name ownership NOT included; repo remains private.
- Lightweight Node runtime, preserving existing Python/browser tooling. Explicit dependencies and Chrome prerequisite; no install-time scripts or hidden downloads. No Rust/WASM/daemon before measured need.
- Versioned JSON model/config plus PRODUCT.md, DESIGN.md and surface contracts. Source observations carry paths/hashes and observed/proposed/unknown statuses; preserve existing docs. No global personal memory updates.
- Local safe browser inspection at declared widths; explainable technical findings versus contextual hypotheses; no whole-design score. Configured dimensions and exclusions are evidence limits.
- Existing allowlisted journey runner reused for real actions; source-bound verify/coverage; explicit repair-and-retest records. No deterministic claim that arbitrary JS buttons work without an interaction contract.
- Project-scoped decisions/candidate comparison/asset manifests with rationale, constraints, rights, crop, layer, motion and desired/reported model distinction. No compulsory effects or raster controls.
- Nine Codex skills stay one router/eight explicit capabilities. They discover actual native tools; module count is not quality. Skills call real runtime where useful; no fabricated slash/hook registration.

## Shared API contract (for independent owners)
`runtime/install.mjs`: exports installResources({project,source,scope='project',home,dryRun=false}), updateResources(same), uninstallResources({project,scope,home,dryRun}), doctor({project,home}); no package.json changes by worker.
`runtime/project.mjs`: exports initProject({project,url,product}), validateProject({project}), recordDecision({project,decision}), recordAsset({project,asset}), getProjectModel({project}); errors throw, CLI formats them. JSON root schema_version:2. Preserve PRODUCT.md/DESIGN.md and existing config/model on repeated init. Source inventory is bounded and declares exclusions; hash changes mark evidence stale.
`runtime/inspect.mjs`: exports inspectProject({project,url,widths=[1440,390,320],out,capture=false}) and validateAudit(report,{project}) OR clearly document equivalent exported API before integration. Reports schema_version:2, kind:'inspection', source_files hashes, state/width coverage, findings tagged technical/contextual, runtime failures, limitations. URL localhost-only; block external requests, credentials and unexpected mutations; no values/storage exported; raw axe HTML omitted. Tests own local fixtures only.
Root owns bin integration, package.json/lock, runtime/verify.mjs, skills/docs/evaluation, laboratory runner, current install verification and publication. Workers own only assigned files and are not alone; never revert others or edit EI/AO state. No nested agents.

## Acceptance and deliberate unknowns
Installation positive/negative cases: clean target, conflict, modified owned file, rollback, dry-run, symlink/path escape, global fake-home, uninstall retains user data.
Project: repeat init preserves docs; malformed/unsupported config rejected; validated decisions/assets have real references and explicit unknowns; freshness verified.
Inspection: real Chrome on seeded defects + corrected variants; technical negatives caught, contextual appropriate design not auto-failed, external requests blocked; no screenshot-only journey pass.
Integration: npm packed files allowlisted; npx tarball actual commands; current nine skills detected, package resources hash-equal; legacy regressions remain passing. Browser lab tracks actual actions/recovery; incomplete accessibility/real device/backend states remain explicit.
Comparison: identical briefs/truth/assets/model/budget per declared candidate. Original outputs frozen before scoring; repaired outputs separate. No absolute ranking, human-preference/conversion/performance certification or upstream full-engine efficacy claim.

## UX requirements
Beginner sees one understandable command and next step; advanced user sees scope, JSON diagnostics and reproducible evidence. Missing browser/auth/tool is UNKNOWN with recovery instructions. Errors identify cause and safe next action, not stack traces/secrets. No surprise overwrite/network/mutation, no false success. Creative decisions remain explainable and editable.

## Explicit development HMR (laboratory finding)
Browser plans may opt into allowDevHmr: true only with local-fixture or local-mock. Default remains deny-all WebSockets. The only allowed socket is the plan base URL's matching host/port and ws/wss scheme at /_next/hmr, with no credentials/hash and no query or one bounded id client identifier. Other sockets remain blocked/failing; query values and message content are not exported. This is Next development compatibility, not permission for authenticated external apps or arbitrary channels. Known generated output directories no longer consume the bounded authored-source inventory. Computed custom output paths and truncation still require explicit limits.
