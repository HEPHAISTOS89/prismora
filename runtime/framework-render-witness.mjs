/** Conservative literal-only render witness and financial-copy firewall.
 * Not universal financial understanding, CSS visibility, hydration or behavior proof.
 * Ordinary attribute expressions are ignored: AST guards preserve them separately.
 * Text hash excludes attributes/form values. A separate static class-list hash binds visual class variants.
 */
import {parseExpression} from '@babel/parser';
import {createHash} from 'node:crypto';
const native=new Set(('a abbr address area article aside audio b bdi bdo blockquote br button canvas caption cite code col colgroup data datalist dd del details dfn dialog div dl dt em fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr i img input ins kbd label legend li main map mark menu meter nav ol optgroup option output p picture pre progress q rp rt ruby s samp search section select slot small source span strong sub summary sup table tbody td template tfoot th thead time tr track u ul var video wbr').split(' '));
const forbidden=new Set(['script','style','textarea','template','slot']);
const voidTags=new Set(['area','br','col','hr','img','input','source','track','wbr']);
const options={sourceType:'module',plugins:['jsx','typescript']};
function reactLiteral(value){
 const lines=value.split(/\r\n|\n|\r/);let last=-1;
 for(let i=0;i<lines.length;i++)if(/[^ \t]/.test(lines[i]))last=i;
 let text='';for(let i=0;i<lines.length;i++){
  let line=lines[i].replace(/\t/g,' ');
  if(i!==0)line=line.replace(/^ +/,'');if(i!==lines.length-1)line=line.replace(/ +$/,'');
  if(line){text+=line;if(i!==last)text+=' ';}
 }return text;
}
function elementText(node){
 if(node?.type!=='JSXElement'||node.openingElement.name.type!=='JSXIdentifier')return null;
 const tag=node.openingElement.name.name;if(!native.has(tag)||forbidden.has(tag)||voidTags.has(tag)&&node.children.length)return null;
 for(const attr of node.openingElement.attributes){
  if(attr.type!=='JSXAttribute'||attr.name.type!=='JSXIdentifier'||attr.name.name==='dangerouslySetInnerHTML'||attr.name.name==='id'&&attr.value?.type!=='StringLiteral')return null;
 }
 const classes=node.openingElement.attributes.filter(a=>a.name?.name==='className');if(classes.length>1||classes.some(a=>a.value?.type!=='StringLiteral'))return null;const classText=[...new Set((classes[0]?.value?.value??'').split(/\s+/u).filter(Boolean))].sort().join(' ');const classTree=[[tag,classText]];
 let text='';for(const child of node.children){
  if(child.type==='JSXText')text+=reactLiteral(child.value);
  else if(child.type==='JSXElement'){const nested=elementText(child);if(nested===null)return null;text+=nested.text;classTree.push(...nested.classTree);}
  else return null; // expressions, fragments, comments, spread children: fail closed
 }return {text,tag,classTree};
}
export function jsxRenderWitness(markup){
 if(typeof markup!=='string'||Buffer.byteLength(markup)>100000)return null;
 try{const parsed=parseExpression(markup,options);const result=elementText(parsed);if(result===null)return null;
  const text=result.text.replace(/\s+/gu,' ').trim();
  return {textSha256:createHash('sha256').update(text,'utf8').digest('hex'),classSha256:createHash('sha256').update(JSON.stringify(result.classTree),'utf8').digest('hex'),tag:result.tag};
 }catch{return null;}
}
// Digits of any Unicode numeric category, currency symbols/codes, dates and
// financial terminology are conservatively protected, regardless of intent.
// False positives are deliberate (e.g. "rate this app", a month named May).
// Words not listed, euphemisms, languages other than EN/FR and data expressions
// are NOT universally understood. The caller must separately protect bindings.
const codes=/\b(?:usd|eur|gbp|cad|aud|nzd|chf|jpy|cny|rmb|inr|krw|brl|mxn|zar|ngn|xof|xaf|aed|sar|sek|nok|dkk|pln|rub|try|btc|eth|usdt|usdc)\b/iu;
const words=/\b(?:financial|finance|finances|money|currency|currencies|dollars?|euros?|pounds?|yen|francs?|cents?|price|prices|pricing|cost|costs|amount|amounts|rate|rates|interest|apr|apy|percent|percentage|percentages|payment|payments|paid|pay|pays|payout|payouts|invoice|invoices|billing|bill|bills|balance|balances|revenue|revenues|earnings|income|profit|profits|loss|losses|refund|refunds|commission|commissions|fee|fees|tax|taxes|vat|debit|credit|deposit|deposits|withdrawal|withdrawals|salary|wages|dividend|dividends|cash|bank|banking|budget|budgets|capital|investment|investments|loan|loans|debt|debts|subscription|subscriptions|discount|discounts|total|subtotal|montant|montants|prix|cout|couts|taux|interet|interets|pourcent|pourcentage|pourcentages|devise|devises|monnaie|argent|paiement|paiements|paye|payee|payes|payer|versement|versements|facture|factures|facturation|solde|soldes|revenu|revenus|recette|recettes|benefice|benefices|perte|pertes|remboursement|remboursements|frais|taxe|impot|impots|tva|depot|depots|retrait|retraits|salaire|salaires|dividende|dividendes|banque|bancaire|investissement|investissements|pret|prets|dette|dettes|abonnement|abonnements|remise|remises|reduction|reductions|sous-total|financier|financiere|financiers|financieres)\b/iu;
const dates=/\b(?:date|dates|today|tomorrow|yesterday|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|aujourd'hui|demain|hier|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre)\b/iu;
function protectedCopy(text){const folded=text.normalize('NFD').replace(/\p{M}/gu,'');return /[\p{N}\p{Sc}%‰‱]/u.test(text)||codes.test(folded)||words.test(folded)||dates.test(folded);}
export function guardFinancialCopy(beforeTexts,afterTexts){
 for(const value of [beforeTexts,afterTexts]){
  if(!Array.isArray(value)||value.length>10000)throw Error('Bounded literal text arrays required');
  let bytes=0;for(let i=0;i<value.length;i++){const t=value[i];if(!Object.hasOwn(value,i)||typeof t!=='string'||Buffer.byteLength(t)>100000)throw Error('Bounded literal text arrays required');bytes+=Buffer.byteLength(t);if(bytes>8000000)throw Error('Bounded literal text arrays required');}
 }
 if(beforeTexts.length===afterTexts.length&&beforeTexts.every((t,i)=>t===afterTexts[i]))return true;
 if([...beforeTexts,...afterTexts].some(protectedCopy))throw Error('Protected financial, numeric, currency or date literal copy cannot change');
 return true;
}
