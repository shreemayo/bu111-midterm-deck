/* ===== Number drills: each gen() makes a fresh multiple-choice problem.
   Wrong options come from the usual slips (totals instead of changes, forgetting the ½, wrong base, wrong side). ===== */
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const r2=n=>Math.round(n*100)/100;
const money=n=>{const neg=n<0;n=Math.abs(r2(n));const s=n%1?n.toFixed(2):String(n);return (neg?'−$':'$')+s.replace(/\B(?=(\d{3})+(?!\d))/g,',');};
const num=n=>String(r2(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const tbl=(head,rows)=>'<div class="tbl"><table><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</table></div>';
// build 4 options: answer + first distinct distractors, shuffled unless keep (keep = numeric ascending)
function mk(ans,dis,keep){const o=[ans];dis.forEach(d=>{if(o.length<4&&d!=null&&!o.includes(d))o.push(d);});let k=2;while(o.length<4){o.push(ans+' ('+k+')');k++;}
  let arr;if(keep){arr=o.slice().sort((x,y)=>parseFloat(String(x).replace(/[^0-9.\-−]/g,'').replace('−','-'))-parseFloat(String(y).replace(/[^0-9.\-−]/g,'').replace('−','-')));}else arr=shuf(o);return {o:arr,a:arr.indexOf(ans)};}
const NAMES=[['Ana','Ben'],['Priya','Omar'],['Maya','Daniel'],['Sofia','Marcus'],['Leah','Kofi'],['Jin','Grace']];

D({id:'d-hire',t:'c1',name:'How many workers?',blurb:'Totals → extra output × price vs wage (midterm favourite)',tip:'Use the change in output, never the total.',gen(){
  const base=rnd(10,30),m1=rnd(22,40),d=rnd(3,7),mp=[0,1,2,3,4].map(i=>m1-i*d);const p=pick([5,6,8,10,12,15,20,40,60,90,120]);const mrp=mp.map(x=>x*p);
  const k=rnd(1,4);const lo=mrp[k],hi=mrp[k-1];let w=Math.round((lo+hi)/2/10)*10;if(w<=lo||w>hi)w=lo+1;
  const tot=[base];mp.forEach(x=>tot.push(tot[tot.length-1]+x));
  const q='A business owner produces '+base+' units a week alone. Hiring workers raises total weekly output to '+tot.slice(1).join(', ')+' (for 1 to 5 workers). Each unit sells for '+money(p)+' and each worker costs '+money(w)+' a week. How many workers should she hire?';
  const m=mk(String(k),['1','2','3','4','5'],true);
  return {q,o:m.o,a:m.a,s:'<p>Extra output: '+mp.join(', ')+'. Extra revenue (× '+money(p)+'): '+mrp.map(money).join(', ')+'.</p><p>Hire while extra revenue ≥ '+money(w)+': that\'s the first <b>'+k+'</b>. Worker '+(k+1)+' adds only '+money(mrp[k])+'.</p>'};}});

D({id:'d-buy',t:'c2',name:'How many to buy?',blurb:'Buy while marginal benefit ≥ price',tip:'MB equal to the price still counts as a buy.',gen(){
  const s=rnd(14,40),d=rnd(2,6),mb=[0,1,2,3,4,5].map(i=>s-i*d).filter(x=>x>0);const k=rnd(1,Math.min(5,mb.length-1));const p=mb[k]+rnd(1,d-1>0?d-1:1);
  const q='Your marginal benefits from successive units are '+mb.map(money).join(', ')+'. The price is '+money(p)+'. How many units should you buy?';
  const k2=mb.filter(x=>x>=p).length;const m=mk(String(k2),['0','1','2','3','4','5','6'].filter(x=>x!==String(k2)).sort((a,b)=>Math.abs(a-k2)-Math.abs(b-k2)),true);
  return {q,o:m.o,a:m.a,s:'<p>Buy every unit whose MB is at least '+money(p)+': '+mb.filter(x=>x>=p).map(money).join(', ')+'. That\'s <b>'+k2+'</b>.</p>'};}});

D({id:'d-traded',t:'c4',name:'Quantity actually traded',blurb:'Out of equilibrium, sales = the smaller of Qd and Qs',tip:'Shortage or surplus, the short side decides.',gen(){
  const step=pick([5,10,25]),p0=rnd(4,20)*step,dq=pick([1000,2000,500]),q0=rnd(6,12)*dq;const rows=[-2,-1,0,1,2].map(i=>[p0+i*step,q0-i*dq,q0+i*dq]);
  const i=pick([0,1,3,4]);const r=rows[i];const ans=Math.min(r[1],r[2]);
  const q=tbl(['Price','Qd','Qs'],rows.map(x=>[money(x[0]),num(x[1]),num(x[2])]))+'At a price of '+money(r[0])+', how many units are actually bought and sold?';
  const m=mk(num(ans),[num(Math.max(r[1],r[2])),num(q0),num(Math.abs(r[1]-r[2])),num(ans+dq),num(Math.max(r[1],r[2])+dq),num(ans>dq?ans-dq:ans+3*dq)],true);
  return {q,o:m.o,a:m.a,s:'<p>Equilibrium is '+money(p0)+' ('+num(q0)+'). At '+money(r[0])+' there\'s a '+(r[1]>r[2]?'shortage':'surplus')+': Qd = '+num(r[1])+', Qs = '+num(r[2])+'. Only the smaller, <b>'+num(ans)+'</b>, can trade.</p>'};}});

D({id:'d-elas',t:'c5',name:'Price elasticity (midpoint)',blurb:'%ΔQ ÷ %ΔP using averages, then elastic or inelastic',tip:'Quantity on top. Divide each change by the average.',gen(){
  let P1,P2,Q1,Q2,E;do{P1=rnd(4,30);P2=P1+rnd(1,Math.max(2,Math.round(P1/3)));Q1=rnd(20,90)*100;Q2=Q1-rnd(2,Math.round(Q1/100*0.7))*100;
    E=Math.abs(((Q2-Q1)/((Q1+Q2)/2))/((P2-P1)/((P1+P2)/2)));}while(Math.abs(E-1)<0.08||E>6);
  const cls=e=>e>1?'elastic':'inelastic';const simple=Math.abs(((Q2-Q1)/Q1)/((P2-P1)/P1));const inv=1/E;
  const f=e=>e.toFixed(2)+' ('+cls(e)+')';
  const q='When the price rises from '+money(P1)+' to '+money(P2)+', quantity demanded falls from '+num(Q1)+' to '+num(Q2)+'. Using the midpoint method, the absolute value of the price elasticity of demand is';
  const m=mk(f(E),[f(inv),E.toFixed(2)+' ('+(E>1?'inelastic':'elastic')+')',f(simple),f(E*1.5),f(E/2),f(E+0.4)]);
  const pq=(Q2-Q1)/((Q1+Q2)/2)*100,pp=(P2-P1)/((P1+P2)/2)*100;
  return {q,o:m.o,a:m.a,s:'<p>%ΔQ = '+num(Q2-Q1)+' ÷ '+num((Q1+Q2)/2)+' = '+pq.toFixed(1)+'%. %ΔP = '+r2(P2-P1)+' ÷ '+r2((P1+P2)/2)+' = '+pp.toFixed(1)+'%.</p><p>|E| = '+Math.abs(pq).toFixed(1)+' ÷ '+pp.toFixed(1)+' ≈ <b>'+E.toFixed(2)+'</b>, '+cls(E)+'. (Upside down gives '+inv.toFixed(2)+'; ordinary percentages give '+simple.toFixed(2)+'.)</p>'};}});

D({id:'d-inc',t:'c5',name:'Income elasticity',blurb:'Inferior, necessity or luxury?',tip:'Negative: inferior. 0 to 1: necessity. Above 1: luxury.',gen(){
  const I1=rnd(30,80)*100,I2=I1+rnd(3,12)*100;const type=pick(['inf','nec','lux']);const pi=(I2-I1)/((I1+I2)/2);
  const e=type==='inf'?-r2(0.3+Math.random()*1.5):type==='nec'?r2(0.15+Math.random()*0.7):r2(1.3+Math.random()*1.8);
  const Q1=rnd(20,60)*10;const Q2=Math.round(Q1*(2+e*pi)/(2-e*pi));const pq=(Q2-Q1)/((Q1+Q2)/2);const E=pq/pi;
  const cls=x=>x<0?'inferior good':x<1?'necessity':'luxury';
  const q='A household\'s monthly income rises from '+money(I1)+' to '+money(I2)+', and its purchases of a good change from '+Q1+' to '+Q2+' units a year. Using the midpoint method, the income elasticity of demand is about _____, so the good is a(n) _____.';
  const f=x=>x.toFixed(2)+'; '+cls(x);
  const m=mk(f(E),[(-E).toFixed(2)+'; '+cls(-E),E.toFixed(2)+'; '+(E<0?'necessity':E<1?'luxury':'necessity'),(1/E).toFixed(2)+'; '+cls(1/E),f(E*2),f(E/2),f(E+0.5)]);
  return {q,o:m.o,a:m.a,s:'<p>%ΔQ = '+(pq*100).toFixed(1)+'%, %Δincome = '+(pi*100).toFixed(1)+'%. E<sub>I</sub> = '+(pq*100).toFixed(1)+' ÷ '+(pi*100).toFixed(1)+' ≈ <b>'+E.toFixed(2)+'</b>: '+cls(E)+'.</p>'};}});

D({id:'d-cross',t:'c5',name:'Cross-price elasticity',blurb:'Sign tells you substitutes or complements',tip:'Keep the sign. Positive: substitutes. Negative: complements.',gen(){
  const comp=Math.random()<0.5;const P1=rnd(2,20),P2=P1+(Math.random()<0.5?1:-1)*rnd(1,Math.max(1,Math.round(P1/3)));const Q1=rnd(30,90)*10;
  const dir=(P2>P1?1:-1)*(comp?-1:1);const Q2=Q1+dir*rnd(3,Math.round(Q1/30))*10;
  const E=((Q2-Q1)/((Q1+Q2)/2))/((P2-P1)/((P1+P2)/2));const rel=x=>x>0?'substitutes':'complements';
  const pair=pick([['Good X','Good Y'],['tea','coffee'],['game consoles','video games'],['butter','margarine'],['phone cases','phones']]);
  const q='The price of '+pair[1]+' changes from '+money(P1)+' to '+money(P2)+', and the quantity of '+pair[0]+' demanded changes from '+Q1+' to '+Q2+'. Using the midpoint method, the cross-price elasticity of demand is about _____, so the goods are _____.';
  const f=x=>(x<0?'−':'')+Math.abs(x).toFixed(2)+'; '+rel(x);
  const m=mk(f(E),[f(-E),f(1/E),f(-1/E),f(2*E),f(E/2)]);
  return {q,o:m.o,a:m.a,s:'<p>%ΔQ = '+(((Q2-Q1)/((Q1+Q2)/2))*100).toFixed(1)+'%, %ΔP = '+(((P2-P1)/((P1+P2)/2))*100).toFixed(1)+'%. E = <b>'+E.toFixed(2)+'</b>: '+(E>0?'positive, so substitutes':'negative, so complements')+'.</p>'};}});

D({id:'d-tr',t:'c5',name:'Elasticity and revenue',blurb:'Does total revenue rise or fall?',tip:'Inelastic: P and TR move together. Elastic: opposite.',gen(){
  const e=pick([0.2,0.4,0.6,0.8,1.3,1.8,2.5,3]);const up=Math.random()<0.5;const good=pick(['bus passes','concert tickets','insulin','a café\'s lattes','gasoline','airline seats']);
  const q='Demand for '+good+' has a price elasticity of '+e+' (absolute value). If the seller '+(up?'raises':'cuts')+' its price, total revenue will';
  const rise=(e<1)===up;const ans=rise?'rise':'fall';
  const m=mk(ans,[rise?'fall':'rise','stay the same','rise, then fall']);
  return {q,o:m.o,a:m.a,s:'<p>|E| = '+e+(e<1?' &lt; 1, inelastic: price and revenue move together.':' &gt; 1, elastic: price and revenue move in opposite directions.')+' A price '+(up?'rise':'cut')+' makes revenue <b>'+ans+'</b>.</p>'};}});

D({id:'d-tax',t:'c6',name:'Who pays a tax?',blurb:'Read the tax incidence off a table',tip:'Find Pb and Ps = Pb − tax with Qd(Pb) = Qs(Ps).',gen(){
  const combos=[];[100,200,300].forEach(A=>[100,200,300].forEach(Bq=>[2,3,4,6].forEach(n=>{if((n*Bq)%(A+Bq)===0)combos.push([A,Bq,n]);})));
  const [A,Bq,n]=pick(combos);const bs=n*Bq/(A+Bq),ss=n-bs;const P0=rnd(8,24)*0.25+2,Q0=rnd(12,30)*100;
  const rows=[];for(let i=-(ss+1);i<=bs+1;i++)rows.push([P0+i*0.25,Q0-i*A,Q0+i*Bq]);
  const t=n*0.25,on=pick(['buyers','sellers']);
  const q=tbl(['Price','Qd','Qs'],rows.map(x=>['$'+x[0].toFixed(2),num(x[1]),num(x[2])]))+'A '+money(t)+' tax per unit is collected from '+on+'. Of the '+money(t)+', buyers bear _____ and sellers bear _____.';
  const f=(b,s)=>money(b)+'; '+money(s);
  const m=mk(f(bs*0.25,ss*0.25),[f(ss*0.25,bs*0.25),f(t/2,t/2),on==='buyers'?f(t,0):f(0,t),on==='buyers'?f(0,t):f(t,0),f(t,t),f(bs*0.25+0.25,Math.max(0,ss*0.25-0.25)),f(Math.max(0,bs*0.25-0.25),ss*0.25+0.25)]);
  return {q,o:m.o,a:m.a,s:'<p>Equilibrium: '+money(P0)+' ('+num(Q0)+'). With the tax, buyers pay P<sub>b</sub> = '+money(P0+bs*0.25)+' (Qd = '+num(Q0-bs*A)+') and sellers keep P<sub>s</sub> = '+money(P0-ss*0.25)+' (Qs = '+num(Q0-ss*Bq)+'). ✓</p><p>Buyers bear '+money(bs*0.25)+', sellers '+money(ss*0.25)+'. '+(bs===ss?'Equal split here.':'The side whose quantity responds less bears more.')+' Collecting it from '+on+' changes nothing.</p>'};}});

D({id:'d-ctrl',t:'c6',name:'Price ceilings and floors',blurb:'Binding or not, and how much is traded',tip:'Ceilings bind only below equilibrium; floors only above.',gen(){
  const step=pick([1,2,5]),p0=rnd(5,20)*step,dq=pick([5,10,20,50]),q0=rnd(8,16)*dq;const rows=[-2,-1,0,1,2].map(i=>[p0+i*step,q0-i*dq,q0+i*dq]);
  const kind=pick(['ceiling','floor']);const i=pick([0,1,3,4]);const r=rows[i];const bind=kind==='ceiling'?r[0]<p0:r[0]>p0;
  const ans=bind?Math.min(r[1],r[2]):q0;
  const q=tbl(['Price','Qd','Qs'],rows.map(x=>[money(x[0]),num(x[1]),num(x[2])]))+'The government sets a price '+kind+' of '+money(r[0])+'. How many units are traded?';
  const m=mk(num(ans),[num(q0),num(Math.max(r[1],r[2])),num(Math.min(r[1],r[2])),num(Math.abs(r[1]-r[2]))],true);
  return {q,o:m.o,a:m.a,s:'<p>Equilibrium: '+money(p0)+', '+num(q0)+'. '+(bind?'A '+kind+' at '+money(r[0])+' binds ('+(kind==='ceiling'?'below':'above')+' equilibrium): '+(kind==='ceiling'?'shortage':'surplus')+', and only the smaller of Qd = '+num(r[1])+' and Qs = '+num(r[2])+' trades: <b>'+num(ans)+'</b>.':'A '+kind+' '+(kind==='ceiling'?'above':'below')+' equilibrium doesn\'t bind, so the market stays at <b>'+num(q0)+'</b>.')+'</p>'};}});

D({id:'d-cs',t:'c7',name:'Consumer and producer surplus',blurb:'Triangles: ½ × base × height',tip:'Don\'t forget the ½.',gen(){
  const Pmax=rnd(10,40)*5,P=rnd(2,Math.floor(Pmax/5)-1)*5,Q=rnd(4,30)*50,Pmin=Math.max(0,P-rnd(1,Math.floor(P/5))*5);const which=pick(['consumer','producer']);
  const cs=0.5*Q*(Pmax-P),ps=0.5*Q*(P-Pmin);
  const q='A market has straight-line demand and supply curves. Equilibrium is at a price of '+money(P)+' and quantity '+num(Q)+'. The demand curve hits the price axis at '+money(Pmax)+' and the supply curve at '+money(Pmin)+'. What is '+which+' surplus?';
  const ans=which==='consumer'?cs:ps,oth=which==='consumer'?ps:cs;
  const m=mk(money(ans),[money(ans*2),money(oth),money(cs+ps),money(0.5*Q*P),money(ans/2),money(0.5*Q*Pmax),money(Q*P),money(ans*3),money(ans+Q*5)],true);
  return {q,o:m.o,a:m.a,s:'<p>'+(which==='consumer'?'CS = ½ × '+num(Q)+' × ('+Pmax+' − '+P+')':'PS = ½ × '+num(Q)+' × ('+P+' − '+Pmin+')')+' = <b>'+money(ans)+'</b>.</p>'};}});

D({id:'d-ca',t:'c8',name:'Comparative advantage (output)',blurb:'"In a day, A can make 12 X or 6 Y…"',tip:'OC of X = Y given up ÷ X made. Lower OC wins.',gen(){
  const [a,b]=pick(NAMES);const g=pick([['pizzas','salads'],['muffins','cakes'],['shirts','hats'],['bikes','scooters'],['websites','apps']]);
  let ax,ay,bx,by;do{ax=rnd(4,16);ay=rnd(3,14);bx=rnd(3,15);by=rnd(2,12);}while(Math.abs(ay/ax-by/bx)<0.08);
  const oa=ay/ax,ob=by/bx;const who=oa<ob?a:b,oth=oa<ob?b:a;
  const q='In a day, '+a+' can make '+ax+' '+g[0]+' or '+ay+' '+g[1]+'. '+b+' can make '+bx+' '+g[0]+' or '+by+' '+g[1]+'. Who has the comparative advantage in '+g[0]+'?';
  const m=mk(who,[oth,'Whoever makes more '+g[0]+' in total','Neither: comparative advantage needs equal opportunity costs']);
  return {q,o:m.o,a:m.a,s:'<p>OC of 1 '+g[0].replace(/s$/,'')+': '+a+' '+ay+'/'+ax+' = '+oa.toFixed(2)+' '+g[1]+'; '+b+' '+by+'/'+bx+' = '+ob.toFixed(2)+' '+g[1]+'. Lower: <b>'+who+'</b>. ('+oth+' has the comparative advantage in '+g[1]+'.) Absolute advantage in '+g[0]+': '+(ax>bx?a:ax<bx?b:'tie')+'.</p>'};}});

D({id:'d-ct',t:'c8',name:'Comparative advantage (time)',blurb:'"A takes 2 hours per shirt and 1 per poster…"',tip:'OC of X = time for X ÷ time for Y.',gen(){
  const [a,b]=pick(NAMES);const g=pick([['T-shirt','poster','T-shirts','posters'],['delivery','cupcake tray','deliveries','cupcake trays'],['phone call','application','phone calls','applications'],['unit of coffee','unit of beef','coffee','units of beef']]);
  let ax,ay,bx,by;do{ax=rnd(2,12);ay=rnd(1,12);bx=rnd(2,12);by=rnd(1,12);}while(Math.abs(ax/ay-bx/by)<0.1);
  const oa=ax/ay,ob=bx/by;const who=oa<ob?a:b,oth=oa<ob?b:a;
  const q=a+' takes '+ax+' hours per '+g[0]+' and '+ay+' hours per '+g[1]+'. '+b+' takes '+bx+' hours per '+g[0]+' and '+by+' hours per '+g[1]+'. Who should specialize in '+g[2]+'?';
  const fast=ax<bx?a:ax>bx?b:null;
  const m=mk(who,[oth,'Whoever is faster at '+g[2],'Both should split their time equally']);
  return {q,o:m.o,a:m.a,s:'<p>OC of 1 '+g[0]+': '+a+' '+ax+'/'+ay+' = '+oa.toFixed(2)+' '+g[3]+'; '+b+' '+bx+'/'+by+' = '+ob.toFixed(2)+'. Lower: <b>'+who+'</b>.'+(fast&&fast!==who?' Note '+fast+' is faster (absolute advantage) but has the higher opportunity cost.':'')+'</p>'};}});

D({id:'d-trade',t:'c9',name:'Imports or exports?',blurb:'World price vs domestic price, then Qd − Qs',tip:'World price below domestic: import Qd − Qs.',gen(){
  const step=pick([0.1,1,5,10]),p0=rnd(4,12)*step,dq=pick([100,200,500,1000]),q0=rnd(8,14)*dq;
  const rows=[-2,-1,0,1,2].map(i=>[r2(p0+i*step),q0-i*dq,q0+i*dq]);const i=pick([0,1,3,4]);const r=rows[i];const imp=r[0]<p0;const amt=Math.abs(r[1]-r[2]);
  const fm=x=>step<1?'$'+x.toFixed(2):money(x);
  const q=tbl(['Price','Qs (domestic)','Qd (domestic)'],rows.map(x=>[fm(x[0]),num(x[2]),num(x[1])]))+'The country opens to trade at a world price of '+fm(r[0])+'. It will';
  const ans=(imp?'import ':'export ')+num(amt);
  const m=mk(ans,[(imp?'export ':'import ')+num(amt),(imp?'import ':'export ')+num(amt/2),(imp?'import ':'export ')+num(Math.max(r[1],r[2])),'neither import nor export']);
  return {q,o:m.o,a:m.a,s:'<p>No-trade price: '+fm(p0)+'. The world price is '+(imp?'lower, so it imports':'higher, so it exports')+'. At '+fm(r[0])+': Qs = '+num(r[2])+', Qd = '+num(r[1])+'. '+(imp?'Imports = Qd − Qs':'Exports = Qs − Qd')+' = <b>'+num(amt)+'</b>.</p>'};}});

D({id:'d-tariff',t:'c9',name:'Tariff revenue and DWL',blurb:'Revenue = t × imports after; two DWL triangles',tip:'Use imports after the tariff for revenue.',gen(){
  const k=pick([10,20,50,100]),Pw=rnd(2,8),t=rnd(1,3),D0=k*(Pw*2+2*t+rnd(2,8));
  const qs0=k*Pw,qd0=D0-k*Pw,qs1=k*(Pw+t),qd1=D0-k*(Pw+t);const rev=t*(qd1-qs1),dwl=0.5*t*(qs1-qs0)+0.5*t*(qd0-qd1);
  const q='At the world price of '+money(Pw)+', domestic producers sell '+num(qs0)+' units and consumers buy '+num(qd0)+'. A '+money(t)+' tariff raises the domestic price to '+money(Pw+t)+': producers now sell '+num(qs1)+' and consumers buy '+num(qd1)+'. Tariff revenue and total deadweight loss are';
  const f=(a,b)=>money(a)+' and '+money(b);
  const m=mk(f(rev,dwl),[f(t*(qd0-qs0),dwl),f(rev,dwl/2),f(rev,2*dwl),f(t*qd1,dwl)]);
  return {q,o:m.o,a:m.a,s:'<p>Imports after = '+num(qd1)+' − '+num(qs1)+' = '+num(qd1-qs1)+'. Revenue = '+money(t)+' × '+num(qd1-qs1)+' = <b>'+money(rev)+'</b>.</p><p>DWL = ½ × '+t+' × ('+num(qs1)+' − '+num(qs0)+') + ½ × '+t+' × ('+num(qd0)+' − '+num(qd1)+') = <b>'+money(dwl)+'</b>.</p>'};}});

D({id:'d-mrp',t:'c11',name:'Hiring with MRPL',blurb:'MRPL = MPL × P; hire while MRPL ≥ wage',tip:'Multiply marginal product by the output price.',gen(){
  const m1=rnd(20,60),d=rnd(4,10),mp=[0,1,2,3,4].map(i=>m1-i*d).filter(x=>x>0);const p=pick([2,3,4,5,6,8,10,12]);const mrp=mp.map(x=>x*p);
  const k=rnd(1,Math.min(4,mp.length-1));const w=mrp[k]+Math.max(1,Math.round((mrp[k-1]-mrp[k])/2));
  const q='A firm sells its product for '+money(p)+'. The marginal products of workers 1 to '+mp.length+' are '+mp.join(', ')+' units a day. The daily wage is '+money(w)+'. How many workers should it hire?';
  const m=mk(String(k),['1','2','3','4','5'],true);
  return {q,o:m.o,a:m.a,s:'<p>MRPL = MPL × '+money(p)+': '+mrp.map(money).join(', ')+'. Hire while MRPL ≥ '+money(w)+': <b>'+k+'</b>.</p>'};}});

D({id:'d-metr',t:'c13',name:'Marginal effective tax rate',blurb:'(extra taxes + lost benefits) ÷ extra earnings',tip:'Add every clawback, then divide by the raise.',gen(){
  const E=pick([100,200,500,1000,2000,5000,10000]);const tx=Math.round(E*rnd(10,30)/100),b1=Math.round(E*rnd(3,20)/100),b2=Math.random()<0.6?Math.round(E*rnd(5,30)/100):0;
  const metr=Math.round((tx+b1+b2)/E*1000)/10;
  const q='A worker earns an extra '+money(E)+'. As a result she pays '+money(tx)+' more in income tax and loses '+money(b1)+' of a benefit'+(b2?' and '+money(b2)+' of housing assistance':'')+'. Her marginal effective tax rate is';
  const m=mk(metr+'%',[Math.round(tx/E*1000)/10+'%',Math.round((100-metr)*10)/10+'%',Math.round((tx+b1)/E*1000)/10+'%',Math.round(b1/E*1000)/10+'%',Math.round((metr+5)*10)/10+'%',Math.round((metr+12)*10)/10+'%'],true);
  return {q,o:m.o,a:m.a,s:'<p>('+money(tx)+' + '+money(b1)+(b2?' + '+money(b2):'')+') ÷ '+money(E)+' = <b>'+metr+'%</b>. She keeps '+money(E-tx-b1-b2)+'.</p>'};}});

D({id:'d-mono',t:'c14',name:'Price with market power',blurb:'Find MR, set MR = MC, read P off demand',tip:'The price comes from the demand curve, not from MR.',gen(){
  const P1=rnd(20,60)*10,dp=pick([20,40,50]),n=6;const P=[...Array(n)].map((x,i)=>P1-i*dp);const TR=P.map((p,i)=>p*(i+1));const MR=TR.map((t,i)=>i?t-TR[i-1]:t);
  const q0=rnd(2,4),g=pick([10,20,30,40]);const base=MR[q0-1]-rnd(0,2)*10;const fixMC=[...Array(n)].map((x,i)=>Math.max(10,base+(i-(q0-1))*g));
  const comp=(()=>{let c=q0;for(let i=q0;i<n;i++){if(P[i]>=fixMC[i])c=i+1;}return c;})();
  const q='A firm with market power faces this demand and marginal cost:'+tbl(['Q','Price','MC'],P.map((p,i)=>[i+1,money(p),money(fixMC[i])]))+'What quantity and price maximize profit?';
  const f=i=>i+(i===1?' unit':' units')+' at '+money(P[i-1]);
  const m=mk(f(q0),[comp!==q0?f(comp):null,q0+(q0===1?' unit':' units')+' at '+money(MR[q0-1]),q0<n?f(q0+1):f(q0-1),q0>1?f(q0-1):f(q0+1)]);
  return {q,o:m.o,a:m.a,s:'<p>TR = P × Q: '+TR.map(money).join(', ')+'. MR: '+MR.map(money).join(', ')+'.</p><p>Produce while MR ≥ MC: <b>'+q0+'</b> units. Price from demand at that quantity: <b>'+money(P[q0-1])+'</b>.'+(comp!==q0?' (Setting P = MC, as a competitive firm would, gives '+comp+' units.)':'')+'</p>'};}});

D({id:'d-profit',t:'c15',name:'Economic profit',blurb:'Subtract implicit costs: forgone salary and interest',tip:'Accounting profit − forgone salary − forgone interest.',gen(){
  const R=rnd(12,40)*10000,C=Math.round(R*rnd(30,60)/100/1000)*1000,sal=rnd(40,90)*1000,sav=rnd(2,15)*10000,rate=pick([3,4,5,6,8]);
  const acc=R-C,econ=acc-sal-sav*rate/100;
  const q='You could earn '+money(sal)+' a year at a job. Instead you start a business using '+money(sav)+' of your own savings, which could earn '+rate+'% a year. The business brings in '+money(R)+' in revenue with '+money(C)+' in explicit costs. Your economic profit is';
  const m=mk(money(econ),[money(acc),money(acc-sal),money(acc-sav*rate/100),money(acc-sal-sav)]);
  return {q,o:m.o,a:m.a,s:'<p>Accounting profit = '+money(R)+' − '+money(C)+' = '+money(acc)+'. Implicit costs = '+money(sal)+' + '+rate+'% × '+money(sav)+' = '+money(sal+sav*rate/100)+'. Economic profit = <b>'+money(econ)+'</b>. '+(econ>0?'Positive: worth starting.':econ<0?'Negative: you\'d do better at the job.':'Zero: just covers your opportunity costs.')+'</p>'};}});

D({id:'d-nash',t:'c18',name:'Find the Nash equilibria',blurb:'Mark best responses in a 2 × 2 game',tip:'For each choice of the other player, mark your best payoff.',gen(){
  const S1=pick([['Up','Down'],['High','Low'],['Enter','Stay out'],['North','South']]),S2=pick([['Left','Right'],['High','Low'],['Advertise','Don\'t'],['East','West']]);
  const P=[[0,0],[0,0]].map(r=>r.map(()=>[rnd(1,9),rnd(1,9)]));
  const ne=[];for(let i=0;i<2;i++)for(let j=0;j<2;j++){const b1=P[i][j][0]>=P[1-i][j][0],b2=P[i][j][1]>=P[i][1-j][1];if(b1&&b2)ne.push([i,j]);}
  const lab=c=>'('+S1[c[0]]+', '+S2[c[1]]+')';const desc=list=>!list.length?'No pure-strategy Nash equilibrium':list.length===1?lab(list[0])+' only':list.map(lab).join(' and ');
  const all=[[0,0],[0,1],[1,0],[1,1]];const cand=[desc([]),...all.map(c=>desc([c])),desc([[0,0],[1,1]]),desc([[0,1],[1,0]])];
  const ans=desc(ne);const m=mk(ans,shuf(cand.filter(x=>x!==ans)));
  const q='Payoffs (Row player first):'+tbl(['',S2[0],S2[1]],[0,1].map(i=>['<b>'+S1[i]+'</b>',P[i][0].join(', '),P[i][1].join(', ')]))+'What are the pure-strategy Nash equilibria?';
  const br='<p>Row\'s best response: to '+S2[0]+' → '+(P[0][0][0]>=P[1][0][0]?S1[0]:'')+(P[0][0][0]===P[1][0][0]?' or ':'')+(P[1][0][0]>=P[0][0][0]?S1[1]:'')+'; to '+S2[1]+' → '+(P[0][1][0]>=P[1][1][0]?S1[0]:'')+(P[0][1][0]===P[1][1][0]?' or ':'')+(P[1][1][0]>=P[0][1][0]?S1[1]:'')+'.</p><p>Column\'s best response: to '+S1[0]+' → '+(P[0][0][1]>=P[0][1][1]?S2[0]:'')+(P[0][0][1]===P[0][1][1]?' or ':'')+(P[0][1][1]>=P[0][0][1]?S2[1]:'')+'; to '+S1[1]+' → '+(P[1][0][1]>=P[1][1][1]?S2[0]:'')+(P[1][0][1]===P[1][1][1]?' or ':'')+(P[1][1][1]>=P[1][0][1]?S2[1]:'')+'.</p>';
  return {q,o:m.o,a:m.a,s:br+'<p>Cells where both are best-responding: <b>'+ans+'</b>.</p>'};}});

D({id:'d-pool',t:'c19',name:'Insurance pool unravelling',blurb:'Average-risk premium; who still buys?',tip:'Premium = average probability × payout. Buy if your expected payout is higher.',gen(){
  const L=pick([10000,20000,50000]);let ps;do{ps=shuf([0.02,0.05,0.1,0.15,0.2,0.25,0.3,0.4,0.5]).slice(0,4).sort((a,b)=>a-b);}while(false);
  const avg=ps.reduce((s,x)=>s+x,0)/4;const prem=avg*L;const buy=ps.map((p,i)=>p*L>prem?i:-1).filter(i=>i>=0);const nm=['A','B','C','D'];
  const q='A policy pays '+money(L)+' if a home floods. Four homeowners (A to D) have flood probabilities of '+ps.join(', ')+'. The insurer charges everyone one premium equal to the average expected payout. Which homeowners buy (risk-neutral: buy only if expected payout exceeds the premium)?';
  const lst=a=>a.length?a.map(i=>nm[i]).join(', '):'No one';
  const m=mk(lst(buy)+' (premium '+money(prem)+')',[lst([0,1,2,3])+' (premium '+money(prem)+')',lst([0,1])+' (premium '+money(prem)+')',lst([3])+' (premium '+money(ps[3]*L)+')',lst([2,3])+' (premium '+money((ps[2]+ps[3])/2*L)+')']);
  return {q,o:m.o,a:m.a,s:'<p>Average probability = '+avg.toFixed(4).replace(/0+$/,'')+', so the premium = '+money(prem)+'. Expected payouts: '+ps.map((p,i)=>nm[i]+' '+money(p*L)).join(', ')+'. Only <b>'+lst(buy)+'</b> exceed the premium. Low-risk homeowners drop out, the premium rises, and the pool keeps unravelling: adverse selection.</p>'};}});

D({id:'d-ev',t:'c20',name:'Expected value and fair insurance',blurb:'p × loss vs the premium',tip:'Fair premium = probability × loss.',gen(){
  const p=pick([0.02,0.05,0.1,0.2,0.25]),Ls=pick([1000,2000,5000,10000,20000]);const fair=p*Ls;const prem=pick([fair,fair,fair*1.5,fair*2,fair*0.8]);
  const q='There\'s a '+(p*100)+'% chance of a '+money(Ls)+' loss. Full insurance costs '+money(prem)+'. Which is correct?';
  const ans=prem===fair?'It\'s actuarially fair: the premium equals the expected payout of '+money(fair)+'.':prem>fair?'It isn\'t fair: the premium is '+money(prem-fair)+' more than the expected payout of '+money(fair)+'.':'It isn\'t fair: the premium is '+money(fair-prem)+' less than the expected payout of '+money(fair)+'.';
  const dis=['It\'s actuarially fair: the premium equals the expected payout of '+money(prem)+'.','It isn\'t fair: the premium is '+money(Math.abs(prem-Ls))+' less than the loss.','It\'s actuarially fair because it removes all risk.','It isn\'t fair: the premium is '+money(Math.abs(prem-fair)+fair/2)+' more than the expected payout of '+money(fair)+'.'];
  const m=mk(ans,dis);
  return {q,o:m.o,a:m.a,s:'<p>Expected payout = '+p+' × '+money(Ls)+' = '+money(fair)+'. '+(prem===fair?'Premium = expected payout: fair. It cuts risk without changing expected wealth.':'Premium ≠ expected payout, so it isn\'t actuarially fair.')+'</p>'};}});
