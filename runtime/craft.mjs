/** Original positive craft guidance. Candidate decisions, never a design verdict. */
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {hash} from './paths.mjs';
const source=fileURLToPath(new URL('../skills/prismora-direction/references/craft.json',import.meta.url));
export function craftContext(mode){
 const bytes=fs.readFileSync(source),catalog=JSON.parse(bytes);
 const ids=catalog.operations[mode];
 if(!ids)throw Error('Explicit supported craft mode required');
 return {version:catalog.version,status:'guidance-not-design-verdict',source:{path:'skills/prismora-direction/references/craft.json',sha256:hash(bytes)},core:catalog.core,domains:ids.map(id=>({id,recipe:catalog.domains[id]})),limits:catalog.limits};
}
