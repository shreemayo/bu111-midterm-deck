/* ================= Mini Beginning Student (with List Abbreviations) for CS135 =================
   Reader, values, a big-step evaluator for the Code Lab, and a small-step stepper that follows
   the CS135 substitution rules (L01-L03): leftmost innermost, user functions applied only to values,
   and/or short circuit as in Rule 1, cond as in Rule 3, constants substituted one step at a time.
   Lists of values are values, so (cons 1 (list 2)) and (list 1 2) are the same value (no step). */
const BSL=(()=>{
class BErr extends Error{constructor(m){super(m);this.bsl=true;}}
const err=m=>{throw new BErr(m);};
/* ---------- numbers: exact rationals (BigInt) or inexact floats ---------- */
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a;};
const rat=(n,d=1n)=>{if(d===0n)err('/: division by zero');if(d<0n){n=-n;d=-d;}const g=gcd(n,d)||1n;return {t:'num',n:n/g,d:d/g};};
const inex=v=>({t:'num',inex:true,v});
const isNum=v=>v&&v.t==='num';
const toF=v=>v.inex?v.v:Number(v.n)/Number(v.d);
const isInt=v=>v.inex?Number.isInteger(v.v):v.d===1n;
const isExactInt=v=>isNum(v)&&!v.inex&&v.d===1n;
const add=(a,b)=>a.inex||b.inex?inex(toF(a)+toF(b)):rat(a.n*b.d+b.n*a.d,a.d*b.d);
const neg=a=>a.inex?inex(-a.v):rat(-a.n,a.d);
const mul=(a,b)=>a.inex||b.inex?inex(toF(a)*toF(b)):rat(a.n*b.n,a.d*b.d);
const div=(a,b)=>{if(!b.inex&&b.n===0n)err('/: division by zero');return a.inex||b.inex?inex(toF(a)/toF(b)):rat(a.n*b.d,a.d*b.n);};
const cmp=(a,b)=>{if(a.inex||b.inex){const x=toF(a),y=toF(b);return x<y?-1:x>y?1:0;}const l=a.n*b.d,r=b.n*a.d;return l<r?-1:l>r?1:0;};
const isqrt=n=>{if(n<0n)return null;if(n<2n)return n;let x=BigInt(Math.floor(Math.sqrt(Number(n))));while(x*x>n)x--;while((x+1n)*(x+1n)<=n)x++;return x*x===n?x:null;};
const parseNum=s=>{
 let m;
 if(/^#i/i.test(s)){const v=parseNum(s.slice(2));if(!v)return null;return inex(toF(v));}
 if((m=s.match(/^([+-]?\d+)\/(\d+)$/)))return rat(BigInt(m[1]),BigInt(m[2]));
 if((m=s.match(/^([+-]?)(\d*)\.(\d*)$/))&&(m[2]||m[3])){const den=10n**BigInt(m[3].length);let n=BigInt((m[2]||'0')+(m[3]||''));if(m[1]==='-')n=-n;return rat(n,den);}
 if((m=s.match(/^([+-]?\d+)$/)))return rat(BigInt(m[1]));
 if((m=s.match(/^([+-]?\d*\.?\d+)e([+-]?\d+)$/i))){return inex(parseFloat(s));}
 return null;};
const fmtNum=v=>{
 if(v.inex){const x=v.v;if(Number.isInteger(x))return '#i'+x.toFixed(1);return '#i'+String(x);}
 if(v.d===1n)return v.n.toString();
 if(v.d<=12n)return v.n+'/'+v.d;
 let d=v.d;while(d%2n===0n)d/=2n;while(d%5n===0n)d/=5n;
 if(d===1n){const neg=v.n<0n;let n=neg?-v.n:v.n;const ip=n/v.d;let r=n%v.d,s='';let k=0;while(r&&k<40){r*=10n;s+=(r/v.d).toString();r%=v.d;k++;}return (neg?'-':'')+ip+'.'+s;}
 return v.n+'/'+v.d;};
/* ---------- other values ---------- */
const T={t:'bool',v:true},F={t:'bool',v:false},EMPTY={t:'empty'};
const bool=x=>x?T:F;
const sym=s=>({t:'sym',v:s});
const str=s=>({t:'str',v:s});
const chr=c=>({t:'char',v:c});
const cons=(a,d)=>({t:'cons',a,d});
const fromArr=a=>{let r=EMPTY;for(let i=a.length-1;i>=0;i--)r=cons(a[i],r);return r;};
const toArr=l=>{const o=[];while(l.t==='cons'){o.push(l.a);l=l.d;}return o;};
const isList=v=>{while(v&&v.t==='cons')v=v.d;return v&&v.t==='empty';};
const isVal=e=>e&&!Array.isArray(e)&&e.t!=='id';
const CHN={space:' ',newline:'\n',tab:'\t',nul:'\0'};
const fmtChar=c=>{for(const k in CHN)if(CHN[k]===c)return '#\\'+k;return '#\\'+c;};
const fmt=v=>{
 if(Array.isArray(v))return '('+v.map((x,i)=>x&&x.br?'['+x.map(fmt).join(' ')+']':fmt(x)).join(' ')+')';
 switch(v.t){case 'num':return fmtNum(v);case 'bool':return v.v?'true':'false';case 'sym':return "'"+v.v;case 'str':return JSON.stringify(v.v).replace(/\\u00([0-9a-f]{2})/g,(m,h)=>String.fromCharCode(parseInt(h,16)));case 'char':return fmtChar(v.v);case 'empty':return 'empty';
  case 'cons':{if(!isList(v))return '(cons '+fmt(v.a)+' '+fmt(v.d)+')';return '(list '+toArr(v).map(fmt).join(' ')+')';}
  case 'id':return v.name;case 'fn':return v.name;case 'prim':return v.name;}
 return '?';};
const typeName=v=>({num:'number',bool:'boolean',sym:'symbol',str:'string',char:'character',empty:'empty list',cons:'list'})[v.t]||'value';
/* ---------- reader ---------- */
const DELIM=/[\s()\[\]{}";']/;
function read(src){
 let i=0;const n=src.length;const out=[];
 const skip=()=>{for(;;){while(i<n&&/\s/.test(src[i]))i++;if(src[i]===';'){while(i<n&&src[i]!=='\n')i++;continue;}if(src.startsWith('#|',i)){const j=src.indexOf('|#',i+2);i=j<0?n:j+2;continue;}if(src.startsWith('#;',i)){i+=2;readOne();continue;}break;}};
 const readOne=()=>{skip();if(i>=n)err('read: unexpected end of input');const c=src[i];
  if(c==='('||c==='['){const close=c==='('?')':']';i++;const lst=[];if(c==='[')lst.br=true;for(;;){skip();if(i>=n)err('read: missing a closing '+close);if(src[i]===')'||src[i]===']'){if(src[i]!==close)err(`read: expected a ${close} to close ${c}, but found ${src[i]}`);i++;break;}lst.push(readOne());}return lst;}
  if(c===')'||c===']')err('read: unexpected '+c);
  if(c==="'"){i++;skip();if(src[i]==='('||src[i]==='['){const q=readOne();return quoteData(q);}const t=readOne();if(t.t==='id')return sym(t.name);return quoteData(t);}
  if(c==='`'||c===',')err('read: quasiquote is not allowed in CS135');
  if(c==='"'){i++;let s='';while(i<n&&src[i]!=='"'){if(src[i]==='\\'){i++;const e=src[i];s+=e==='n'?'\n':e==='t'?'\t':e;i++;}else s+=src[i++];}if(i>=n)err('read: missing a closing "');i++;return str(s);}
  if(c==='#'&&src[i+1]==='\\'){i+=2;let s=src[i++];while(i<n&&!DELIM.test(src[i])&&/[a-z]/i.test(s[0])&&/[a-z]/i.test(src[i]))s+=src[i++];if(s.length>1){if(CHN[s.toLowerCase()]!==undefined)return chr(CHN[s.toLowerCase()]);err('read: bad character constant #\\'+s);}return chr(s);}
  let s='';while(i<n&&!DELIM.test(src[i]))s+=src[i++];
  if(s==='true'||s==='#true'||s==='#t')return T;if(s==='false'||s==='#false'||s==='#f')return F;if(s==='empty'||s==='null')return EMPTY;
  const num=parseNum(s);if(num)return num;
  if(/^#/.test(s))err('read: bad syntax '+s);
  return {t:'id',name:s};};
 const quoteData=q=>{if(Array.isArray(q))return fromArr(q.map(quoteData));if(q.t==='id')return sym(q.name);return q;};
 for(;;){skip();if(i>=n)break;out.push(readOne());}
 return out;}
/* ---------- primitives ---------- */
const need=(name,pred,desc,v,pos)=>{if(!pred(v))err(`${name}: expects ${desc}${pos?' as '+pos+' argument':''}, given ${fmt(v)}`);};
const nums=(name,args)=>args.forEach((a,i)=>need(name,isNum,'a number',a,args.length>1?ord(i):''));
const ord=i=>['1st','2nd','3rd','4th','5th','6th','7th','8th'][i]||(i+1)+'th';
const arity=(name,args,min,max)=>{if(args.length<min||args.length>max){const want=min===max?`${min} argument${min===1?'':'s'}`:max===Infinity?`at least ${min} argument${min===1?'':'s'}`:`${min} to ${max} arguments`;err(`${name}: expects ${want}, but found ${args.length===0?'none':args.length}`);}};
const fl=f=>a=>{const x=toF(a);return inex(f(x));};
const P={};
const def=(name,min,max,f)=>{P[name]={min,max,f};};
def('+',2,Infinity,a=>{nums('+',a);return a.reduce(add);});
def('-',1,Infinity,a=>{nums('-',a);return a.length===1?neg(a[0]):a.slice(1).reduce((s,x)=>add(s,neg(x)),a[0]);});
def('*',2,Infinity,a=>{nums('*',a);return a.reduce(mul);});
def('/',2,Infinity,a=>{nums('/',a);return a.slice(1).reduce((s,x)=>div(s,x),a[0]);});
const chain=(name,test)=>def(name,2,Infinity,a=>{nums(name,a);for(let i=0;i<a.length-1;i++)if(!test(cmp(a[i],a[i+1])))return F;return T;});
chain('=',c=>c===0);chain('<',c=>c<0);chain('>',c=>c>0);chain('<=',c=>c<=0);chain('>=',c=>c>=0);
def('max',1,Infinity,a=>{nums('max',a);let m=a[0];a.forEach(x=>{if(cmp(x,m)>0)m=x;});return a.some(x=>x.inex)&&!m.inex?inex(toF(m)):m;});
def('min',1,Infinity,a=>{nums('min',a);let m=a[0];a.forEach(x=>{if(cmp(x,m)<0)m=x;});return a.some(x=>x.inex)&&!m.inex?inex(toF(m)):m;});
def('abs',1,1,a=>{nums('abs',a);return cmp(a[0],rat(0n))<0?neg(a[0]):a[0];});
def('add1',1,1,a=>{nums('add1',a);return add(a[0],rat(1n));});
def('sub1',1,1,a=>{nums('sub1',a);return add(a[0],rat(-1n));});
def('sqr',1,1,a=>{nums('sqr',a);return mul(a[0],a[0]);});
def('sqrt',1,1,a=>{nums('sqrt',a);const x=a[0];if(!x.inex&&x.n>=0n){const p=isqrt(x.n),q=isqrt(x.d);if(p!==null&&q!==null)return rat(p,q);}const f=toF(x);if(f<0)err('sqrt: this deck does not support complex numbers');return inex(Math.sqrt(f));});
def('expt',2,2,a=>{nums('expt',a);const [b,e]=a;if(!b.inex&&isExactInt(e)){let k=e.n;if(k>=0n){if(k>100000n)err('expt: exponent too large for this deck');return rat(b.n**k,b.d**k);}if(b.n===0n)err('expt: division by zero');k=-k;return rat(b.d**k,b.n**k);}return inex(Math.pow(toF(b),toF(e)));});
const exact0=(f,at0)=>a=>{const x=a[0];if(!x.inex&&x.n===0n&&at0!==undefined)return at0;return inex(f(toF(x)));};
[['sin',Math.sin,rat(0n)],['cos',Math.cos,rat(1n)],['tan',Math.tan,rat(0n)],['asin',Math.asin,rat(0n)],['atan',Math.atan,rat(0n)],['exp',Math.exp,rat(1n)]].forEach(([nm,f,z])=>def(nm,1,1,a=>{nums(nm,a);return exact0(f,z)(a);}));
def('acos',1,1,a=>{nums('acos',a);const x=a[0];if(!x.inex&&x.n===1n&&x.d===1n)return rat(0n);return inex(Math.acos(toF(x)));});
def('log',1,1,a=>{nums('log',a);const x=a[0];if(!x.inex&&x.n===1n&&x.d===1n)return rat(0n);if(toF(x)<=0)err('log: expects a positive number, given '+fmt(x));return inex(Math.log(toF(x)));});
def('quotient',2,2,a=>{a.forEach((x,i)=>need('quotient',v=>isNum(v)&&isInt(v),'an integer',x,ord(i)));const [x,y]=a;if(toF(y)===0)err('quotient: undefined for 0');if(x.inex||y.inex)return inex(Math.trunc(toF(x)/toF(y)));return rat(x.n/y.n);});
def('remainder',2,2,a=>{a.forEach((x,i)=>need('remainder',v=>isNum(v)&&isInt(v),'an integer',x,ord(i)));const [x,y]=a;if(toF(y)===0)err('remainder: undefined for 0');if(x.inex||y.inex)return inex(toF(x)%toF(y));return rat(x.n%y.n);});
def('zero?',1,1,a=>{nums('zero?',a);return bool(toF(a[0])===0);});
def('even?',1,1,a=>{need('even?',v=>isNum(v)&&isInt(v),'an integer',a[0]);return bool(a[0].inex?a[0].v%2===0:a[0].n%2n===0n);});
def('odd?',1,1,a=>{need('odd?',v=>isNum(v)&&isInt(v),'an integer',a[0]);return bool(a[0].inex?Math.abs(a[0].v%2)===1:a[0].n%2n!==0n);});
def('number?',1,1,a=>bool(isNum(a[0])));
def('integer?',1,1,a=>bool(isNum(a[0])&&isInt(a[0])));
def('rational?',1,1,a=>bool(isNum(a[0])&&(!a[0].inex||isFinite(a[0].v))));
def('inexact?',1,1,a=>{nums('inexact?',a);return bool(!!a[0].inex);});
def('exact?',1,1,a=>{nums('exact?',a);return bool(!a[0].inex);});
def('boolean?',1,1,a=>bool(a[0].t==='bool'));
def('symbol?',1,1,a=>bool(a[0].t==='sym'));
def('string?',1,1,a=>bool(a[0].t==='str'));
def('char?',1,1,a=>bool(a[0].t==='char'));
def('empty?',1,1,a=>bool(a[0].t==='empty'));
def('cons?',1,1,a=>bool(a[0].t==='cons'));
def('list?',1,1,a=>bool(isList(a[0])));
def('not',1,1,a=>{need('not',v=>v.t==='bool','a boolean',a[0]);return bool(!a[0].v);});
def('symbol=?',2,2,a=>{a.forEach((x,i)=>need('symbol=?',v=>v.t==='sym','a symbol',x,ord(i)));return bool(a[0].v===a[1].v);});
const strCmp=(name,test)=>def(name,2,Infinity,a=>{a.forEach((x,i)=>need(name,v=>v.t==='str','a string',x,ord(i)));for(let i=0;i<a.length-1;i++){const x=[...a[i].v].map(c=>c.codePointAt(0)),y=[...a[i+1].v].map(c=>c.codePointAt(0));let c=0;for(let k=0;k<Math.min(x.length,y.length)&&!c;k++)c=x[k]-y[k];if(!c)c=x.length-y.length;if(!test(c))return F;}return T;});
strCmp('string=?',c=>c===0);strCmp('string<?',c=>c<0);strCmp('string>?',c=>c>0);strCmp('string<=?',c=>c<=0);strCmp('string>=?',c=>c>=0);
const chCmp=(name,test)=>def(name,2,Infinity,a=>{a.forEach((x,i)=>need(name,v=>v.t==='char','a character',x,ord(i)));for(let i=0;i<a.length-1;i++)if(!test(a[i].v.codePointAt(0)-a[i+1].v.codePointAt(0)))return F;return T;});
chCmp('char=?',c=>c===0);chCmp('char<?',c=>c<0);chCmp('char>?',c=>c>0);chCmp('char<=?',c=>c<=0);chCmp('char>=?',c=>c>=0);
def('string->list',1,1,a=>{need('string->list',v=>v.t==='str','a string',a[0]);return fromArr([...a[0].v].map(chr));});
def('list->string',1,1,a=>{need('list->string',v=>isList(v)&&toArr(v).every(c=>c.t==='char'),'a list of characters',a[0]);return str(toArr(a[0]).map(c=>c.v).join(''));});
def('cons',2,2,a=>{need('cons',isList,'a list',a[1],'2nd');return cons(a[0],a[1]);});
def('list',0,Infinity,a=>fromArr(a));
const nonEmpty=(name,v)=>{if(v.t==='empty')err(`${name}: expects a non-empty list; given: empty`);need(name,x=>x.t==='cons','a non-empty list',v);};
def('first',1,1,a=>{nonEmpty('first',a[0]);need('first',isList,'a non-empty list',a[0]);return a[0].a;});
def('rest',1,1,a=>{nonEmpty('rest',a[0]);need('rest',isList,'a non-empty list',a[0]);return a[0].d;});
const nth=(name,k)=>def(name,1,1,a=>{need(name,isList,'a list',a[0]);const arr=toArr(a[0]);if(arr.length<k+1)err(`${name}: expects a list with ${k+1} or more items; given: ${fmt(a[0])}`);return arr[k];});
nth('second',1);nth('third',2);
def('length',1,1,a=>{need('length',isList,'a list',a[0]);return rat(BigInt(toArr(a[0]).length));});
def('append',2,Infinity,a=>{a.forEach((x,i)=>need('append',isList,'a list',x,ord(i)));return fromArr(a.flatMap(toArr));});
def('reverse',1,1,a=>{need('reverse',isList,'a list',a[0]);return fromArr(toArr(a[0]).reverse());});
const CONSTS={pi:inex(Math.PI),e:inex(Math.E)};
const SPECIAL=new Set(['define','cond','else','and','or','check-expect','check-within','quote']);
const BANNED={'if':'if is not taught in CS135; use cond','local':'local is L16, after the midterm','lambda':'lambda is L17, after the midterm','let':'let is not in CS135','member?':'member? is not allowed (it uses equal?); write your own contains? helper','member':'member is not allowed','equal?':'equal? is not allowed in CS135','eq?':'eq? is not allowed','eqv?':'eqv? is not allowed','define-struct':'CS135 uses lists, not structures','map':'map is L17, after the midterm','filter':'filter is L17, after the midterm','foldr':'foldr is L17, after the midterm','foldl':'foldl is L17, after the midterm','build-list':'build-list is after the midterm','string-length':'string-length is not on the allowed list; convert with string->list and use length','substring':'substring is not on the allowed list','string-append':'string-append is not on the allowed list','list-ref':'list-ref is not allowed; recurse with sub1 and rest','fourth':'only first, second and third are allowed','last':'last is not built in; write it yourself','modulo':'modulo is not on the midterm list; use remainder','floor':'floor is not on the midterm list','car':'use first','cdr':'use rest','null?':'use empty?','char->integer':'char->integer is not on the allowed list','set!':'there is no mutation in CS135','begin':'begin is not in CS135'};
/* names Beginning Student already defines (they can't be redefined, as in DrRacket) */
const RESERVED=new Set(["*","+","-","->","..","...","....",".....","......","/",":","<","<=","=","==>","=~",">",">=","Any","Boolean","Char","ConsOf","EmptyList","False","Integer","ListOf","Natural","Number","Property","Rational","Real","String","Symbol","True","abs","acos","add1","and","angle","append","asin","assoc","assq","atan","boolean->string","boolean=?","boolean?","caaar","caadr","caar","cadar","cadddr","caddr","cadr","car","cdaar","cdadr","cdar","cddar","cdddr","cddr","cdr","ceiling","char->integer","char-alphabetic?","char-ci<=?","char-ci<?","char-ci=?","char-ci>=?","char-ci>?","char-downcase","char-lower-case?","char-numeric?","char-upcase","char-upper-case?","char-whitespace?","char<=?","char<?","char=?","char>=?","char>?","char?","check-error","check-expect","check-member-of","check-property","check-random","check-range","check-satisfied","check-within","combined","complex?","cond","conjugate","cons","cons?","cos","cosh","current-seconds","define","define-struct","denominator","e","eighth","else","empty","empty?","enum","eof","eof-object?","eq?","equal?","equal~?","eqv?","error","even?","exact->inexact","exact?","exit","exp","expect","expect-member-of","expect-range","expect-within","explode","expt","false","false?","fifth","first","floor","for-all","format","fourth","gcd","identity","if","imag-part","image=?","image?","implode","inexact->exact","inexact?","int->string","integer->char","integer-sqrt","integer?","lambda","lcm","length","list","list*","list->string","list-ref","list?","log","magnitude","make-list","make-polar","make-posn","make-rectangular","make-string","max","member","member?","memq","memq?","memv","min","mixed","modulo","negative?","not","null","null?","number->string","number->string-digits","number?","numerator","odd?","or","pi","positive?","posn","posn-x","posn-y","posn?","predicate","quasiquote","quote","quotient","random","range","rational?","real-part","real?","remainder","remove","remove-all","replicate","require","rest","reverse","round","second","seventh","sgn","signature","sin","sinh","sixth","sqr","sqrt","string","string->int","string->list","string->number","string->symbol","string-alphabetic?","string-append","string-ci<=?","string-ci<?","string-ci=?","string-ci>=?","string-ci>?","string-contains-ci?","string-contains?","string-copy","string-downcase","string-ith","string-length","string-lower-case?","string-numeric?","string-ref","string-upcase","string-upper-case?","string-whitespace?","string<=?","string<?","string=?","string>=?","string>?","string?","struct?","sub1","substring","symbol->string","symbol=?","symbol?","tan","third","true","unquote","unquote-splicing","zero?","\u03bb"]);
/* ---------- environment ---------- */
function makeEnv(){return {fns:{},consts:{},order:[]};}
/* ---------- big-step evaluator (Code Lab) ---------- */
function evaluate(prog,opt={}){
 const env=makeEnv();const tests=[];let fuel=opt.fuel||3e6;const outputs=[];const cov=opt.cov||null;
 const mark=(c,k)=>{if(!cov)return;let r=cov.get(c);if(!r){r={t:0,f:0,a:0};cov.set(c,r);}r[k]++;};
 const ev=(e,loc,depth)=>{
  if(--fuel<0)err('This took too long (more than a few million steps). Check for missing base cases, a recursive call that never gets smaller, or two recursive calls on the rest of the list.');
  if(depth>9000)err('Too much recursion (over 9000 calls deep). Is a recursive call missing (rest lst) or (sub1 n)?');
  if(!Array.isArray(e)){if(e.t!=='id')return e;const nm=e.name;
   if(loc&&nm in loc)return loc[nm];if(nm in env.consts)return env.consts[nm];if(nm in CONSTS)return CONSTS[nm];
   if(env.fns[nm]||P[nm])err(`${nm}: expected a function call, but there is no open parenthesis before this function`);
   if(nm==='else')err('else: not allowed here, because this is not a question in a clause');
   if(BANNED[nm])err(`${nm}: ${BANNED[nm]}`);
   if(SPECIAL.has(nm))err(`${nm}: expected an open parenthesis before ${nm}, but found none`);
   err(`${nm}: this variable is not defined`);}
  if(e.length===0)err('function call: expected a function after the open parenthesis, but nothing\'s there');
  const h=e[0];
  if(h.t!=='id')err(`function call: expected a function after the open parenthesis, but found ${Array.isArray(h)?'a part':fmt(h)}`);
  const hn=h.name;
  if(hn==='cond'){if(e.length<2)err('cond: expected a clause after cond, but nothing\'s there');
   for(let k=1;k<e.length;k++){const c=e[k];if(!Array.isArray(c)||c.length!==2)err('cond: expected a clause with a question and an answer');
    if(c[0].t==='id'&&c[0].name==='else'){if(k!==e.length-1)err('cond: found an else clause that isn\'t the last clause in its cond expression');mark(c,'a');return ev(c[1],loc,depth);}
    const q=ev(c[0],loc,depth);if(q.t!=='bool')err('cond: question result is not true or false: '+fmt(q));mark(c,q.v?'t':'f');if(q.v)return ev(c[1],loc,depth);}
   err('cond: all question results were false');}
  if(hn==='and'||hn==='or'){if(e.length<3)err(`${hn}: expects at least 2 arguments, but found ${e.length-1===0?'none':'only '+(e.length-1)}`);
   for(let k=1;k<e.length;k++){const v=ev(e[k],loc,depth);if(v.t!=='bool')err(`${hn}: question result is not true or false: ${fmt(v)}`);if(hn==='and'&&!v.v)return F;if(hn==='or'&&v.v)return T;}return hn==='and'?T:F;}
  if(hn==='quote')return e[1];
  if(hn==='define'||hn==='check-expect'||hn==='check-within')err(`${hn}: found a definition or test that is not at the top level`);
  if(hn==='else')err('else: not allowed here, because this is not a question in a clause');
  const args=e.slice(1).map(a=>ev(a,loc,depth));
  if(loc&&hn in loc)err(`function call: expected a function after the open parenthesis, but found a variable (${hn})`);
  const uf=env.fns[hn];
  if(uf){if(args.length!==uf.params.length)err(`${hn}: expects ${uf.params.length} argument${uf.params.length===1?'':'s'}, but found ${args.length===0?'none':args.length}`);
   const l={};uf.params.forEach((p,k)=>l[p]=args[k]);return ev(uf.body,l,depth+1);}
  const p=P[hn];
  if(p){arity(hn,args,p.min,p.max);return p.f(args);}
  if(hn in env.consts||hn in CONSTS)err(`function call: expected a function after the open parenthesis, but found a variable (${hn})`);
  if(BANNED[hn])err(`${hn}: ${BANNED[hn]}`);
  err(`${hn}: this function is not defined`);};
 const top=[];
 for(const f of prog){
  if(Array.isArray(f)&&f[0]&&f[0].name==='define'){
   if(f.length!==3)err('define: expected a name and an expression (or a header and a body)');
   const hd=f[1];
   if(Array.isArray(hd)){const nm=hd[0]&&hd[0].name;if(!nm)err('define: expected the name of the function');if(env.fns[nm]||env.order.includes(nm))err(`${nm}: this name was defined previously and cannot be re-defined`);if(P[nm]||SPECIAL.has(nm)||RESERVED.has(nm))err(`${nm}: this name was defined in the language and cannot be re-defined`);
    const params=hd.slice(1).map(p=>{if(!p||p.t!=='id')err('define: expected a variable for each parameter');return p.name;});
    if(!params.length)err('define: expected at least one variable after the function name, but found none');
    if(new Set(params).size!==params.length)err('define: found a variable that is used more than once');
    env.fns[nm]={params,body:f[2],name:nm};env.order.push(nm);}
   else{if(!hd||hd.t!=='id')err('define: expected a name');const nm=hd.name;if(env.fns[nm]||env.order.includes(nm))err(`${nm}: this name was defined previously and cannot be re-defined`);if(P[nm]||SPECIAL.has(nm)||RESERVED.has(nm)||nm in CONSTS)err(`${nm}: this name was defined in the language and cannot be re-defined`);env.order.push(nm);top.push({k:'const',nm,e:f[2]});}
   continue;}
  top.push({k:'form',f});}
 /* constants and expressions run in order; functions are visible everywhere (like Racket's module level) */
 const results=[];
 for(const t of top){
  if(t.k==='const'){env.consts[t.nm]=ev(t.e,null,0);continue;}
  const f=t.f;
  if(Array.isArray(f)&&f[0]&&(f[0].name==='check-expect'||f[0].name==='check-within')){tests.push({f,within:f[0].name==='check-within'});continue;}
  results.push(ev(f,null,0));}
 /* tests run after everything, as in DrRacket */
 const tres=tests.map(({f,within})=>{const src=fmt(f);try{if(within){if(f.length!==4)err('check-within: expects 3 arguments');const a=ev(f[1],null,0),b=ev(f[2],null,0),d=ev(f[3],null,0);need('check-within',isNum,'a number',d,'3rd');return {src,ok:near(a,b,toF(d)),got:a,want:b};}
   if(f.length!==3)err('check-expect: expects 2 arguments');const a=ev(f[1],null,0),b=ev(f[2],null,0);if(isNum(a)&&isNum(b)&&(a.inex||b.inex))return {src,ok:false,got:a,want:b,error:'check-expect cannot compare inexact numbers (DrRacket reports this as an error); use check-within'};return {src,ok:same(a,b),got:a,want:b};}catch(x){if(!x.bsl)throw x;return {src,ok:false,error:x.message};}});
 return {env,results,tests:tres};}
const same=(a,b)=>{if(a.t!==b.t)return false;switch(a.t){case 'num':return cmp(a,b)===0&&!!a.inex===!!b.inex;case 'cons':return same(a.a,b.a)&&same(a.d,b.d);case 'empty':return true;default:return a.v===b.v;}};
const near=(a,b,d)=>{if(a.t!==b.t)return false;if(a.t==='num')return Math.abs(toF(a)-toF(b))<=d;if(a.t==='cons')return near(a.a,b.a,d)&&near(a.d,b.d,d);return same(a,b);};
/* value equality for checking typed answers: exact numbers compare exactly; inexact loosely */
const sameLoose=(a,b)=>{if(a.t!==b.t)return false;if(a.t==='num'){if(a.inex||b.inex)return Math.abs(toF(a)-toF(b))<=1e-6*Math.max(1,Math.abs(toF(b)));return cmp(a,b)===0;}if(a.t==='cons')return sameLoose(a.a,b.a)&&sameLoose(a.d,b.d);if(a.t==='empty')return true;return a.v===b.v;};
/* ---------- small-step stepper (CS135 rules) ---------- */
function stepper(defsSrc){
 const prog=typeof defsSrc==='string'?read(defsSrc):defsSrc;const fns={},consts={};
 for(const f of prog){if(Array.isArray(f)&&f[0]&&f[0].name==='define'){const hd=f[1];if(Array.isArray(hd))fns[hd[0].name]={params:hd.slice(1).map(p=>p.name),body:f[2]};else consts[hd.name]=fold(f[2]);}}
 /* constants are assumed already simplified (as on the exam); simplify any that are not */
 for(const k in consts){let e=consts[k],g=0;while(!isV(e)&&g++<10000)e=step(e);consts[k]=e;}
 function isV(e){return isVal(e);}
 /* fold cons/list of values into a list value: switching notation is not a step */
 function fold(e){if(!Array.isArray(e))return e;const c=e.map((x,i)=>i===0&&!Array.isArray(x)?x:fold(x));c.br=e.br;
  if(c[0]&&c[0].t==='id'&&(c[0].name==='list'||c[0].name==='cons')&&c.slice(1).every(isV)){if(c[0].name==='list')return fromArr(c.slice(1));if(c.length===3&&isList(c[2]))return cons(c[1],c[2]);}
  return c;}
 function subst(e,m){if(Array.isArray(e)){const c=e.map(x=>subst(x,m));c.br=e.br;return c;}if(e.t==='id'&&e.name in m)return m[e.name];return e;}
 function step(e){
  if(!Array.isArray(e)){if(e.t!=='id')err('already a value');const nm=e.name;if(nm in consts)return consts[nm];if(nm in CONSTS)return CONSTS[nm];if(fns[nm]||P[nm])err(`${nm}: expected a function call, but there is no open parenthesis before this function`);err(`${nm}: this variable is not defined`);}
  const h=e[0];if(!h||h.t!=='id')err('function call: expected a function after the open parenthesis');
  const hn=h.name;
  const rep=(k,v)=>{const c=e.slice();c.br=e.br;c[k]=v;return fold(c);};
  if(hn==='cond'){if(e.length<2)err('cond: all question results were false');const c=e[1];const q=c[0];
   if(q.t==='id'&&q.name==='else')return c[1];
   if(!isV(q)){const nc=[step(q),c[1]];nc.br=c.br;return rep(1,nc);}
   if(q.t!=='bool')err('cond: question result is not true or false: '+fmt(q));
   if(q.v)return c[1];
   const r=[e[0],...e.slice(2)];if(r.length<2)err('cond: all question results were false');return r;}
  if(hn==='and'||hn==='or'){if(e.length<3)err(`${hn}: expects at least 2 arguments`);
   for(let k=1;k<e.length;k++){const a=e[k];if(isV(a)){if(a.t!=='bool')err(`${hn}: question result is not true or false: ${fmt(a)}`);if(hn==='and'&&!a.v)return F;if(hn==='or'&&a.v)return T;continue;}return rep(k,step(a));}
   return hn==='and'?T:F;}
  for(let k=1;k<e.length;k++)if(!isV(e[k]))return rep(k,step(e[k]));
  const args=e.slice(1);
  const uf=fns[hn];
  if(uf){if(args.length!==uf.params.length)err(`${hn}: expects ${uf.params.length} argument${uf.params.length===1?'':'s'}, but found ${args.length}`);const m={};uf.params.forEach((p,k)=>m[p]=args[k]);return fold(subst(uf.body,m));}
  const p=P[hn];if(p){arity(hn,args,p.min,p.max);return p.f(args);}
  if(BANNED[hn])err(`${hn}: ${BANNED[hn]}`);
  err(`${hn}: this function is not defined`);}
 /* run: list of steps (strings) starting from the expression, ending in a value or {error} */
 function trace(exprSrc,max=400){let e=fold(typeof exprSrc==='string'?read(exprSrc)[0]:exprSrc);const steps=[e];while(!isV(e)&&steps.length<max){try{e=step(e);}catch(x){if(!x.bsl)throw x;return {steps,error:x.message};}steps.push(e);}return {steps};}
 return {step:e=>step(fold(e)),trace,fold,isV};}
/* compare a typed step to the expected one: same structure, values equal (list = cons) */
function sameExpr(a,b){
 if(Array.isArray(a)!==Array.isArray(b))return false;
 if(Array.isArray(a)){if(a.length!==b.length)return false;return a.every((x,i)=>sameExpr(x,b[i]));}
 if(a.t==='id'||b.t==='id')return a.t===b.t&&a.name===b.name;
 return sameLoose(a,b);}
return {read,evaluate,stepper,fmt,sameExpr,same,sameLoose,BErr,P,BANNED,SPECIAL,isVal,fromArr,toArr,num:parseNum};
})();
if(typeof module!=='undefined')module.exports=BSL;
