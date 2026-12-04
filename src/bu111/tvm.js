/* ---------- TVM lab: generated problems in the final's style, checked to the cent, with full steps ---------- */
const TVM=(()=>{
const R=Math.random, pick=a=>a[Math.floor(R()*a.length)], ri=(a,b,s=1)=>a+s*Math.floor(R()*(Math.floor((b-a)/s)+1));
const fm=x=>(x<0?"−$":"$")+Math.abs(x).toLocaleString("en-CA",{minimumFractionDigits:2,maximumFractionDigits:2});
const f4=x=>(Math.round(x*1e4)/1e4).toFixed(4), c2=x=>Math.round(x*100)/100;
const pc=x=>(+(x*100).toFixed(3)).toString()+"%";
const FREQ={1:"annually",2:"semi-annually",4:"quarterly",12:"monthly"}, PER={1:"year",2:"six months",4:"quarter",12:"month"};
const fvsa=(pv,r,n)=>pv*Math.pow(1+r,n), pvsa=(fv,r,n)=>fv/Math.pow(1+r,n);
const kOA=(r,n)=>(Math.pow(1+r,n)-1)/r, kPV=(r,n)=>(1-Math.pow(1+r,-n))/r;
const eff=(rn,m,p)=>Math.pow(1+rn/m,m/p)-1;
function rateStep(rn,m,p){
  if(m===p) return {r:rn/p,html:`Payments and compounding are both ${FREQ[p]} (m = p = ${p}), so r = ${pc(rn)} ÷ ${p} = <b>${f4(rn/p)}</b>${rn/p!==+f4(rn/p)?" (keep every decimal in your calculator)":""}`};
  const r=eff(rn,m,p);
  return {r,html:`Compounding (m = ${m}) and payments (p = ${p}) differ, so use the effective rate: r = (1 + ${rn} ÷ ${m})<sup>${m}/${p}</sup> − 1 = <b>${f4(r)}</b> (keep every decimal)`};
}
const money=(lab,q,ans,marks,alt)=>({lab,q,ans,kind:"$",marks,alt:alt||[]});
const rate=(lab,q,ans,marks)=>({lab,q,ans,kind:"rate",marks});
const int=(lab,q,ans,marks)=>({lab,q,ans,kind:"int",marks});
const NAMES=["Maya","Jordan","Priya","Liam","Aisha","Noah","Chen","Sofia","Omar","Emma"];
const CO=["Telus","Sun Life","Bell","Loblaw","Rogers","CN Rail","Manulife","Enbridge","Shopify","Air Canada"];
const G={
 sa_fv:{cat:"Single amounts",name:"FV of a single amount",gen(){
   const P=ri(5,60,1)*100, rn=ri(2,9)/100, m=pick([1,2,4,12]), y=ri(3,15), nm=pick(NAMES);
   const n=y*m, r=rn/m, A=fvsa(P,r,n);
   return {text:`${nm} deposits ${fm(P)} today in an account that earns ${pc(rn)} compounded ${FREQ[m]}. How much will be in the account after ${y} years?`,
     parts:[money("a","Amount after "+y+" years",c2(A),2)],
     sol:[`<b>Timeline:</b> one deposit today, value wanted at year ${y} → <b>FV of a single amount</b>.`,`r = ${pc(rn)} ÷ ${m} = ${f4(r)}; n = ${y} × ${m} = ${n}`,`FV = PV(1 + r)<sup>n</sup> = ${fm(P)} × (1 + ${f4(r)})<sup>${n}</sup> = <b>${fm(A)}</b>`]};}},
 sa_pv:{cat:"Single amounts",name:"PV of a single amount",gen(){
   const F=ri(5,50)*1000, rn=ri(2,9)/100, m=pick([1,2,4,12]), y=ri(2,12);
   const n=y*m, r=rn/m, A=pvsa(F,r,n);
   const t=pick([`How much must you deposit today so that you will have ${fm(F)} in ${y} years? The account earns ${pc(rn)} per year compounded ${FREQ[m]}.`,`What is the present value of a ${fm(F)} lump sum you will receive ${y} years from now, if similar investments earn ${pc(rn)} compounded ${FREQ[m]}?`]);
   return {text:t,parts:[money("a","Present value",c2(A),2)],
     sol:[`One amount in the future, value wanted today → <b>PV of a single amount</b>.`,`r = ${pc(rn)} ÷ ${m} = ${f4(r)}; n = ${y} × ${m} = ${n}`,`PV = FV ÷ (1 + r)<sup>n</sup> = ${fm(F)} ÷ (1 + ${f4(r)})<sup>${n}</sup> = <b>${fm(A)}</b>`]};}},
 oa_fv:{cat:"Annuities",name:"FV of an ordinary annuity",gen(){
   const p=pick([1,4,12]), PMT=p===12?ri(1,10)*50:ri(2,30)*100, rn=ri(2,8)/100, y=ri(5,30);
   const n=y*p, r=rn/p, A=PMT*kOA(r,n);
   return {text:`You deposit ${fm(PMT)} at the end of every ${PER[p]} for ${y} years into an account earning ${pc(rn)} compounded ${FREQ[p]}. How much will you have at the end of the ${y} years?`,
     parts:[money("a","Amount at the end",c2(A),3)],
     sol:[`Equal deposits at the <b>end</b> of each period, value wanted at the end → <b>FV of an ordinary annuity</b>.`,`r = ${pc(rn)} ÷ ${p} = ${f4(r)}; n = ${y} × ${p} = ${n}`,`FV<sub>OA</sub> = PMT × [((1 + r)<sup>n</sup> − 1) ÷ r] = ${fm(PMT)} × [((1 + ${f4(r)})<sup>${n}</sup> − 1) ÷ ${f4(r)}] = <b>${fm(A)}</b>`]};}},
 ad_fv:{cat:"Annuities",name:"FV of an annuity due",gen(){
   const p=pick([1,12]), PMT=p===12?ri(2,8)*50:ri(10,60)*100, rn=ri(3,8)/100, y=ri(5,25);
   const n=y*p, r=rn/p, oa=PMT*kOA(r,n), A=oa*(1+r);
   return {text:`Starting today, you put ${fm(PMT)} into an RRSP at the beginning of every ${PER[p]} for ${y} years. It earns ${pc(rn)} compounded ${FREQ[p]}. What will it be worth at the end of ${y} years?`,
     parts:[money("a","Value at the end",c2(A),3)],
     sol:[`Payments at the <b>start</b> of each period ("starting today") → <b>FV of an annuity due</b>.`,`r = ${f4(r)}; n = ${n}`,`FV<sub>OA</sub> = ${fm(PMT)} × [((1 + ${f4(r)})<sup>${n}</sup> − 1) ÷ ${f4(r)}] = ${fm(oa)}`,`FV<sub>AD</sub> = FV<sub>OA</sub> × (1 + r) = ${fm(oa)} × ${(1+r).toFixed(4)} = <b>${fm(A)}</b>`]};}},
 save_pmt:{cat:"Annuities",name:"Savings payment (rates differ)",gen(){
   const F=ri(10,80)*1000, rn=ri(3,8)/100, m=pick([1,2,4]), y=ri(3,12), due=R()<.35, nm=pick(NAMES);
   const rs=rateStep(rn,m,12), n=y*12, k=kOA(rs.r,n)*(due?1+rs.r:1), A=F/k;
   return {text:`${nm} wants ${fm(F)} in ${y} years for a down payment. ${nm} will make equal deposits at the ${due?"beginning":"end"} of every month${due?", starting today":""}. The account pays ${pc(rn)} compounded ${FREQ[m]}. How much must each deposit be?`,
     parts:[money("a","Monthly deposit",c2(A),4)],
     sol:[`Target in the future, equal monthly deposits → solve <b>FV of an ${due?"annuity due":"ordinary annuity"}</b> for PMT.`,rs.html,`n = ${y} × 12 = ${n}`,`${due?"FV<sub>AD</sub> = PMT × [((1 + r)<sup>n</sup> − 1) ÷ r] × (1 + r)":"FV<sub>OA</sub> = PMT × [((1 + r)<sup>n</sup> − 1) ÷ r]"} → ${fm(F)} = PMT × ${k.toFixed(4)}`,`PMT = ${fm(F)} ÷ ${k.toFixed(4)} = <b>${fm(A)}</b>`]};}},
 loan_pmt:{cat:"Loans & mortgages",name:"Loan payment",gen(){
   const L=ri(8,60)*1000, rn=ri(3,10)/100, y=ri(2,6), p=pick([12,1]), m=pick([p,p,2]);
   const rs=rateStep(rn,m,p), n=y*p, A=L/kPV(rs.r,n);
   return {text:`You borrow ${fm(L)} for a car at ${pc(rn)} compounded ${FREQ[m]}, repaid with equal payments at the end of each ${PER[p]} for ${y} years. What is each payment?`,
     parts:[money("a","Payment",c2(A),3)],
     sol:[`A loan received today, repaid by equal end-of-period payments → solve <b>PV of an ordinary annuity</b> for PMT (a loan is always a PV).`,rs.html,`n = ${y} × ${p} = ${n}`,`${fm(L)} = PMT × [(1 − (1 + r)<sup>−n</sup>) ÷ r] = PMT × ${kPV(rs.r,n).toFixed(4)}`,`PMT = <b>${fm(A)}</b>`]};}},
 pv_oa:{cat:"Annuities",name:"PV of an ordinary annuity",gen(){
   const PMT=ri(6,30)*50, rn=ri(3,9)/100, y=ri(3,10), m=pick([2,12,1]);
   const rs=rateStep(rn,m,12), n=y*12, A=PMT*kPV(rs.r,n);
   return {text:`You can afford payments of ${fm(PMT)} at the end of each month for ${y} years. The bank charges ${pc(rn)} compounded ${FREQ[m]}. What is the most you can borrow today?`,
     parts:[money("a","Maximum loan",c2(A),3)],
     sol:[`Equal end-of-month payments, value wanted today → <b>PV of an ordinary annuity</b>.`,rs.html,`n = ${n}`,`PV<sub>OA</sub> = ${fm(PMT)} × [(1 − (1 + ${f4(rs.r)})<sup>−${n}</sup>) ÷ ${f4(rs.r)}] = <b>${fm(A)}</b>`]};}},
 ad_pv:{cat:"Annuities",name:"PV of an annuity due",gen(){
   const PMT=ri(8,40)*100, rn=ri(3,8)/100, y=ri(2,6), p=pick([4,12]);
   const r=rn/p, n=y*p, oa=PMT*kPV(r,n), A=oa*(1+r);
   return {text:`A business must pay rent of ${fm(PMT)} at the start of every ${PER[p]} for ${y} years. The landlord offers to accept a single payment today instead. At ${pc(rn)} compounded ${FREQ[p]}, what single payment today is equivalent?`,
     parts:[money("a","Equivalent payment today",c2(A),3)],
     sol:[`Payments at the <b>start</b> of each period, value wanted today → <b>PV of an annuity due</b>.`,`r = ${pc(rn)} ÷ ${p} = ${f4(r)}; n = ${n}`,`PV<sub>OA</sub> = ${fm(PMT)} × [(1 − (1 + r)<sup>−n</sup>) ÷ r] = ${fm(oa)}`,`PV<sub>AD</sub> = PV<sub>OA</sub> × (1 + r) = <b>${fm(A)}</b>`]};}},
 perp:{cat:"Annuities",name:"Perpetuity",gen(){
   const PMT=ri(2,25)*500, rn=ri(3,8)/100;
   return {text:`A donor wants to fund a scholarship that pays ${fm(PMT)} at the end of every year forever. If the endowment earns ${pc(rn)} a year, how much must be donated today?`,
     parts:[money("a","Donation today",c2(PMT/rn),2)],
     sol:[`Payments forever → <b>PV of a perpetuity</b>.`,`PV = PMT ÷ r = ${fm(PMT)} ÷ ${rn} = <b>${fm(PMT/rn)}</b>`]};}},
 eff:{cat:"Rates",name:"Effective rate per payment period",gen(){
   let m=pick([1,2,4,12]), p=pick([1,2,4,12]); while(p===m) p=pick([1,2,4,12]);
   const rn=ri(3,12)/100, r=eff(rn,m,p);
   return {text:`A loan charges ${pc(rn)} compounded ${FREQ[m]}, with payments ${FREQ[p]==="annually"?"once a year":FREQ[p]}. What interest rate per payment period should you use in the TVM formulas? Give it as a decimal to four places.`,
     parts:[rate("a","Rate per payment period (decimal)",r,2)],
     sol:[`m = ${m} compounding periods a year; p = ${p} payments a year; m ≠ p → <b>effective rate formula</b>.`,`r = (1 + r<sub>nom</sub> ÷ m)<sup>m/p</sup> − 1 = (1 + ${rn} ÷ ${m})<sup>${m}/${p}</sup> − 1 = <b>${f4(r)}</b>`]};}},
 bond:{cat:"Bonds",name:"Bond price",gen(){
   const c=ri(6,20)/2, yld=ri(6,22)/2, y=ri(4,20), co=pick(CO);
   const cp=1000*c/100/2, r=yld/100/2, n=y*2, pa=cp*kPV(r,n), pf=pvsa(1000,r,n), A=pa+pf;
   return {text:`${co} issues a ${c}% coupon bond with ${y} years to maturity. Similar bonds currently yield ${yld}%. Coupons are paid semi-annually and face value is $1,000. What should you pay for the bond today?`,
     parts:[money("a","Bond price",c2(A),4),rate("b","If you pay that price, what is the approximate yield to maturity? (decimal)",(cp*2+(1000-c2(A))/y)/c2(A),2)],
     sol:[`Coupons = annuity, face value = single amount at maturity → price = <b>PV<sub>OA</sub>(coupons) + PV<sub>SA</sub>(face value)</b>.`,`PMT = ${c}% × $1,000 ÷ 2 = ${fm(cp)}; n = ${y} × 2 = ${n}; r = ${yld}% ÷ 2 = ${f4(r)} (use the market yield, not the coupon)`,`PV<sub>OA</sub> = ${fm(cp)} × [(1 − (1 + ${f4(r)})<sup>−${n}</sup>) ÷ ${f4(r)}] = ${fm(pa)}`,`PV<sub>SA</sub> = $1,000 ÷ (1 + ${f4(r)})<sup>${n}</sup> = ${fm(pf)}`,`Price = <b>${fm(A)}</b> → ${c>yld?"a premium (coupon above market yield)":c<yld?"a discount (coupon below market yield)":"face value (coupon = yield)"}`,`(b) Approx. YTM = [${fm(cp*2)} + (1,000 − ${c2(A).toFixed(2)}) ÷ ${y}] ÷ ${c2(A).toFixed(2)} = <b>${f4((cp*2+(1000-c2(A))/y)/c2(A))}</b>. It's close to the ${yld}% market yield but not equal, because the approximation ignores time value.`]};}},
 quote:{cat:"Bonds",name:"Reading a bond quote",gen(){
   const co=pick(CO), c=ri(6,16)/2, yr=2026+ri(3,15), q=ri(800,1150)/10;
   return {text:`A quote reads "${co} ${c} of ${yr} at ${q}". Face value is $1,000 and coupons are paid semi-annually. (a) What does the bond cost? (b) What is each semi-annual coupon payment?`,
     parts:[money("a","Price",c2(q*10),1),money("b","Semi-annual coupon",c2(c*10/2),1)],
     sol:[`Price is a % of face value: ${q}% × $1,000 = <b>${fm(q*10)}</b> (${q<100?"below 100, a discount":q>100?"above 100, a premium":"at par"}).`,`Coupon is ${c}% of face a year = ${fm(c*10)}, paid in two halves = <b>${fm(c*10/2)}</b>. It matures (face value repaid) in ${yr}.`]};}},
 ytm:{cat:"Bonds",name:"Approximate yield to maturity",gen(){
   const c=ri(4,16)/2, q=ri(820,1150)/10, y=ri(3,20), co=pick(CO);
   const P=q*10, I=10*c, G=(1000-P)/y, A=(I+G)/P;
   if(A<0.01) return this.gen();
   return {text:`A ${c}% coupon bond issued by ${co} is trading at ${q} and matures in ${y} years. What is its approximate yield to maturity? Give it as a decimal to four places.`,
     parts:[rate("a","Approximate YTM (decimal)",A,3)],
     sol:[`Price paid = ${q}% × $1,000 = ${fm(P)}.`,`Annual interest = $1,000 × ${c/100} = ${fm(I)}; annual capital gain = (1,000 − ${P.toFixed(2)}) ÷ ${y} = ${fm(G)}`,`Approx. YTM = (interest + capital gain) ÷ price paid = (${I.toFixed(2)} ${G<0?"−":"+"} ${Math.abs(G).toFixed(4)}) ÷ ${P.toFixed(2)} = <b>${f4(A)}</b>`,P<1000?"Bought at a discount, so the yield is above the coupon.":P>1000?"Bought at a premium, so the yield is below the coupon.":"At par, yield = coupon."]};}},
 mortgage:{cat:"Loans & mortgages",name:"Mortgage (payment, balance, interest)",gen(){
   const H=ri(30,90)*10000, dp=pick([.1,.15,.2,.25]), rn=ri(30,70)/1000, am=pick([25,25,20]), T=pick([3,5]);
   const L=H*(1-dp), r=eff(rn,2,12), n=am*12, k=kPV(r,n), PMT=L/k, P2=c2(PMT);
   const bal=P2*kPV(r,n-T*12), bal0=PMT*kPV(r,n-T*12), prin=L-bal, intr=P2*T*12-prin;
   return {text:`You buy a house for ${fm(H)} and make a ${dp*100}% down payment. The rest is a mortgage at ${pc(rn)} compounded semi-annually, amortized over ${am} years with monthly payments starting at the end of the first month. (a) What is the monthly payment? (b) How much is still owing when the mortgage renews after ${T} years? (c) How much interest did you pay in those ${T} years?`,
     parts:[money("a","Monthly payment",P2,4),money("b","Balance owing at renewal",c2(bal),3,[c2(bal0)]),money("c","Interest paid in "+T+" years",c2(intr),2,[c2(PMT*T*12-(L-bal0))])],
     sol:[`Amount borrowed = ${fm(H)} − ${dp*100}% = ${fm(L)}. Mortgage = <b>PV of an ordinary annuity</b>.`,`Monthly payments, semi-annual compounding (m = 2, p = 12): r = (1 + ${rn} ÷ 2)<sup>2/12</sup> − 1 = ${f4(r)}; n = ${am} × 12 = ${n}`,`(a) ${fm(L)} = PMT × ${k.toFixed(4)} → PMT = <b>${fm(P2)}</b>`,`(b) Balance = PV<sub>OA</sub> of the remaining ${n-T*12} payments = ${fm(P2)} × [(1 − (1 + r)<sup>−${n-T*12}</sup>) ÷ r] = <b>${fm(bal)}</b>`,`Principal repaid = ${fm(L)} − ${fm(bal)} = ${fm(prin)}`,`(c) Interest = payments made − principal repaid = ${fm(P2)} × ${T*12} − ${fm(prin)} = <b>${fm(intr)}</b>`]};}},
 lease:{cat:"Leases",name:"Lease payment",gen(){
   const C=ri(22,55)*1000, D=ri(1,6)*1000, Rs=ri(5,18)*1000, a=ri(19,79)/10/100, y=pick([3,4,4]);
   const r=a/12, n=y*12, pvR=pvsa(Rs,r,n), left=C-D-pvR, k=kPV(r,n)*(1+r), A=left/k;
   if(Rs>0.6*C||A<100) return this.gen();
   return {text:`You lease a ${fm(C)} car at ${(a*100).toFixed(1)}% APR with a ${fm(D)} down payment and a residual of ${fm(Rs)}. Monthly payments run for ${y} years, with the first payment today. What is the monthly lease payment?`,
     parts:[money("a","Monthly lease payment",c2(A),5)],
     sol:[`Price of car = down payment + PV of lease payments (<b>annuity due</b>, first payment today) + PV of residual (<b>single amount</b> at the end).`,`APR → r = ${(a*100).toFixed(1)}% ÷ 12 = ${f4(r)}; n = ${y} × 12 = ${n}`,`Owed today = ${fm(C)} − ${fm(D)} = ${fm(C-D)}`,`PV of residual = ${fm(Rs)} ÷ (1 + r)<sup>${n}</sup> = ${pvR.toFixed(4)}`,`Left for payments = ${(C-D).toFixed(2)} − ${pvR.toFixed(4)} = ${left.toFixed(4)}`,`PV<sub>AD</sub>: ${left.toFixed(4)} = PMT × [(1 − (1 + r)<sup>−n</sup>) ÷ r] × (1 + r) = PMT × ${k.toFixed(4)} → PMT = <b>${fm(A)}</b>`]};}},
 npv:{cat:"NPV",name:"Net present value",gen(){
   const I=ri(8,30)*10000, u=pick([0,0,500,1000,2000]), k=ri(6,14)/100, y=3;
   const CF=[0,0,0].map(()=>Math.round(I*ri(28,50)/100/1000)*1000), pvs=CF.map((x,i)=>pvsa(x,k,i+1)), tot=pvs.reduce((s,x)=>s+x,0);
   const pu=u?u*kPV(k,y):0, cost=I+pu, A=tot-cost;
   return {text:`A firm can buy a machine for ${fm(I)}${u?` that costs ${fm(u)} a year to maintain (paid at each year end)`:""}. Over its 3-year life it will add ${CF.map(fm).join(", ")} in gross profit at the end of years 1, 2 and 3. The cost of capital is ${pc(k)}. What is the NPV, and should the firm buy it?`,
     parts:[money("a","NPV",c2(A),4)],
     sol:[`Unequal cash flows → PV each as a <b>single amount</b> and add; ${u?"the maintenance is an <b>ordinary annuity</b> cost; ":""}NPV = PV of inflows − PV of costs.`,...CF.map((x,i)=>`Year ${i+1}: ${fm(x)} ÷ (1 + ${k})<sup>${i+1}</sup> = ${fm(pvs[i])}`),`PV of inflows = ${fm(tot)}`,u?`PV of maintenance = ${fm(u)} × [(1 − (1 + ${k})<sup>−3</sup>) ÷ ${k}] = ${fm(pu)}; PV of costs = ${fm(I)} + ${fm(pu)} = ${fm(cost)}`:`PV of costs = ${fm(I)} (paid today)`,`NPV = ${fm(tot)} − ${fm(cost)} = <b>${fm(A)}</b> → ${A>0?"positive, so buy the machine":"negative, so don't buy it"}.`]};}},
 retire:{cat:"Retirement",name:"Two-stage retirement plan",gen(){
   const y1=ri(10,35), y2=ri(20,35), W=ri(3,9)*500, L=pick([0,10000,20000,25000]), rn=ri(4,8)/100, m=pick([2,12,1]);
   const rs=rateStep(rn,m,12), n2=y2*12, need=L+W*kPV(rs.r,n2), n1=y1*12, k=kOA(rs.r,n1), A=need/k;
   return {text:`You plan to retire in ${y1} years. Starting next month you'll save equal amounts at the end of each month. At retirement you want ${L?`${fm(L)} for a trip, and then `:""}${fm(W)} at the end of every month for ${y2} years. Your account earns ${pc(rn)} compounded ${FREQ[m]}. (a) How much must you have at retirement? (b) How much must you save each month?`,
     parts:[money("a","Needed at retirement",c2(need),3),money("b","Monthly saving",c2(A),3)],
     sol:[`Work backwards. Stage 2 (retirement): the withdrawals are an <b>ordinary annuity</b>; their PV at the retirement date is what you need${L?", plus the trip as a single amount at that date":""}.`,rs.html,`n = ${y2} × 12 = ${n2}: PV<sub>OA</sub> = ${fm(W)} × [(1 − (1 + r)<sup>−${n2}</sup>) ÷ r] = ${fm(W*kPV(rs.r,n2))}`,`(a) Needed = ${L?fm(L)+" + ":""}${fm(W*kPV(rs.r,n2))} = <b>${fm(need)}</b>`,`Stage 1 (saving): that amount is the target <b>FV of an ordinary annuity</b>, n = ${y1} × 12 = ${n1}.`,`(b) ${fm(need)} = PMT × [((1 + r)<sup>${n1}</sup> − 1) ÷ r] = PMT × ${k.toFixed(4)} → PMT = <b>${fm(A)}</b>`]};}},
 retire_y:{cat:"Retirement",name:"Retirement target (annual)",gen(){
   const a1=ri(20,30), a2=ri(55,67), F=ri(10,40)*100000, rn=ri(4,8)/100, n=a2-a1, A=F/kOA(rn,n);
   return {text:`You've just turned ${a1} and want to retire at ${a2} with ${fm(F)}. How much must you put into your retirement account at the end of each year between now and age ${a2}, assuming ${pc(rn)} compounded annually?`,
     parts:[money("a","Annual deposit",c2(A),3)],
     sol:[`Future target, equal end-of-year deposits → solve <b>FV of an ordinary annuity</b> for PMT.`,`r = ${rn}; n = ${a2} − ${a1} = ${n}`,`${fm(F)} = PMT × [((1 + ${rn})<sup>${n}</sup> − 1) ÷ ${rn}] = PMT × ${kOA(rn,n).toFixed(4)} → PMT = <b>${fm(A)}</b>`,`Rounding during the steps here (e.g., to ${fm(A-0.17)}) is marked wrong. Keep every decimal until the end.`]};}},

 ear:{cat:"Rates",name:"Effective annual rates (compare accounts)",gen(){
   const base=ri(30,70)/1000, ms=[1,4,365], rs=ms.map((m,i)=>Math.round((base-i*0.0005+(i===2?0.0003:0))*10000)/10000);
   const e=rs.map((r,i)=>Math.pow(1+r/ms[i],ms[i])-1), best=e.indexOf(Math.max(...e))+1;
   return {text:`Three banks offer savings accounts: Option 1 pays ${pc(rs[0])} compounded annually, Option 2 pays ${pc(rs[1])} compounded quarterly, and Option 3 pays ${pc(rs[2])} compounded daily (365 days). Calculate the effective annual rate of each (decimal, four places) and say which is best.`,
     parts:[rate("a","EAR, option 1",e[0],1),rate("b","EAR, option 2",e[1],1),rate("c","EAR, option 3",e[2],1),int("d","Best option (1, 2 or 3)",best,1)],
     sol:[`Effective annual rate = effective rate formula with p = 1: r = (1 + r<sub>nom</sub> ÷ m)<sup>m</sup> − 1.`,...rs.map((r,i)=>`Option ${i+1}: (1 + ${r} ÷ ${ms[i]})<sup>${ms[i]}</sup> − 1 = <b>${f4(e[i])}</b>`),`Highest EAR → <b>option ${best}</b>. More frequent compounding can beat a slightly higher quoted rate.`]};}},
 semimort:{cat:"Loans & mortgages",name:"Mortgage with semi-monthly payments",gen(){
   const H=ri(35,95)*10000, dp=pick([.2,.25]), rn=ri(25,60)/1000, T=5;
   const L=H*(1-dp), r=eff(rn,2,24), n=25*24, PMT=L/kPV(r,n), P2=c2(PMT), int1=L*r, bal=PMT*kPV(r,n-T*24);
   return {text:`A house costs ${fm(H)}. You pay ${dp*100}% down and take a mortgage on the rest at ${pc(rn)} compounded semi-annually, amortized over 25 years. You pay twice a month (semi-monthly, 24 payments a year), starting at the end of the first half-month. (a) What is each payment? (b) How much of the first payment is interest? (c) How much is owing at renewal after ${T} years?`,
     parts:[money("a","Semi-monthly payment",P2,3),money("b","Interest in the first payment",c2(int1),2),money("c","Balance after "+T+" years",c2(bal),3,[c2(P2*kPV(r,n-T*24))])],
     sol:[`Borrowed = ${fm(H)} × ${1-dp} = ${fm(L)}; mortgage = <b>PV of an ordinary annuity</b>.`,`m = 2, p = 24 → r = (1 + ${rn} ÷ 2)<sup>2/24</sup> − 1 = ${f4(r)} (keep every decimal); n = 25 × 24 = ${n}`,`(a) PMT = ${fm(L)} ÷ ${kPV(r,n).toFixed(4)} = <b>${fm(P2)}</b>`,`(b) Interest on the first payment = balance × r = ${fm(L)} × ${f4(r)} = <b>${fm(int1)}</b>; the rest of the payment (${fm(P2-int1)}) repays principal.`,`(c) Balance = PV<sub>OA</sub> of the remaining ${n-T*24} payments = <b>${fm(bal)}</b> (use the unrounded payment from (a)).`]};}},
 retire2:{cat:"Retirement",name:"Retirement with trips and a bequest",gen(){
   const y1=ri(25,40), y2=ri(20,35), W=ri(4,10)*500, k=ri(3,12), T=ri(5,15)*1000, B=ri(5,30)*10000, rn=ri(3,6)/100;
   const r=eff(rn,2,12), n2=y2*12, pw=W*kPV(r,n2)*(1+r), pt=pvsa(T,eff(rn,2,1),k), pb=pvsa(B,eff(rn,2,1),y2), need=pw+pt+pb, n1=y1*12, A=need/kOA(r,n1);
   return {text:`You'll retire in ${y1} years. Starting at the end of next month you'll save equal monthly amounts. Once you retire, you'll withdraw ${fm(W)} at the start of every month for ${y2} years (first withdrawal on retirement day), take a ${fm(T)} trip at the end of your ${k}th year of retirement, and leave ${fm(B)} to your dog's care fund when the ${y2} years are up. The account earns ${pc(rn)} compounded semi-annually throughout. (a) How much do you need on retirement day? (b) How much must you save each month?`,
     parts:[money("a","Needed at retirement",c2(need),4),money("b","Monthly saving",c2(A),3)],
     sol:[`Timeline: savings (ordinary annuity) build to a total at retirement; withdrawals start <b>immediately</b> at retirement (<b>annuity due</b>); the trip and the bequest are <b>single amounts</b> later in retirement. Bring everything back to retirement day.`,`Monthly rate: r = (1 + ${rn} ÷ 2)<sup>2/12</sup> − 1 = ${f4(r)}. Yearly rate for the single amounts: (1 + ${rn} ÷ 2)<sup>2</sup> − 1 = ${f4(eff(rn,2,1))} (or discount monthly with n = years × 12; same answer)`,`Withdrawals: PV<sub>AD</sub> = ${fm(W)} × [(1 − (1 + r)<sup>−${n2}</sup>) ÷ r] × (1 + r) = ${fm(pw)}`,`Trip: ${fm(T)} ÷ (1 + ${f4(eff(rn,2,1))})<sup>${k}</sup> = ${fm(pt)}; bequest: ${fm(B)} ÷ (1 + ${f4(eff(rn,2,1))})<sup>${y2}</sup> = ${fm(pb)}`,`(a) Needed = <b>${fm(need)}</b>`,`(b) FV<sub>OA</sub> target, n = ${n1}: PMT = ${fm(need)} ÷ ${kOA(r,n1).toFixed(4)} = <b>${fm(A)}</b>`]};}},
 contract:{cat:"NPV",name:"Compare offers (PV today)",gen(){
   const k=ri(3,8)/100, y=3, a0=ri(38,46)*100000, ad=ri(13,16)*100000, oa=ad+ri(1,2)*100000, bonus=ri(3,8)*100000, ob=ri(11,14)*100000;
   const pv=[a0, ad*kPV(k,y)*(1+k), oa*kPV(k,y), bonus+ob*kPV(k,y)], best=pv.indexOf(Math.max(...pv))+1;
   return {text:`An athlete is choosing among four ${y}-year contracts. The interest rate is ${pc(k)}. (1) ${fm(a0)} paid today. (2) ${fm(ad)} a year, starting today. (3) ${fm(oa)} a year, starting one year from now. (4) A ${fm(bonus)} signing bonus today plus ${fm(ob)} a year starting one year from now. What is the present value of the best offer, and which is it?`,
     parts:[money("a","PV of the best offer",c2(Math.max(...pv)),3),int("b","Best offer (1 to 4)",best,1)],
     sol:[`Compare at the same point in time: bring every offer back to <b>today</b>.`,`(1) ${fm(pv[0])} (already today)`,`(2) annuity <b>due</b>: ${fm(ad)} × [(1 − (1 + ${k})<sup>−${y}</sup>) ÷ ${k}] × (1 + ${k}) = ${fm(pv[1])}`,`(3) <b>ordinary</b> annuity: ${fm(oa)} × [(1 − (1 + ${k})<sup>−${y}</sup>) ÷ ${k}] = ${fm(pv[2])}`,`(4) ${fm(bonus)} + ${fm(ob)} × [(1 − (1 + ${k})<sup>−${y}</sup>) ÷ ${k}] = ${fm(pv[3])}`,`Best: <b>offer ${best}</b>, worth <b>${fm(Math.max(...pv))}</b> today.`]};}},
 unknown:{cat:"NPV",name:"Solve for an unknown future amount",gen(){
   const I=ri(4,20)*1000, a=Math.round(I*ri(15,30)/100/100)*100, b=Math.round(I*ri(25,45)/100/100)*100, k=ri(3,9)/100;
   const left=I-pvsa(a,k,1)-pvsa(b,k,3), X=left*Math.pow(1+k,5);
   return {text:`An investment costs ${fm(I)} today. It pays ${fm(a)} at the end of year 1, ${fm(b)} at the end of year 3, and an undisclosed amount at the end of year 5. If the appropriate rate of return is ${pc(k)}, how big must the year-5 payment be for the investment to be worthwhile (NPV = 0)?`,
     parts:[money("a","Year-5 payment",c2(X),4)],
     sol:[`Unequal payments → each is a <b>single amount</b>. Worthwhile when PV of all payments = cost.`,`PV of ${fm(a)} = ${fm(pvsa(a,k,1))}; PV of ${fm(b)} = ${fm(pvsa(b,k,3))}`,`PV still needed = ${fm(I)} − ${fm(pvsa(a,k,1))} − ${fm(pvsa(b,k,3))} = ${fm(left)}`,`Move it to year 5: ${fm(left)} × (1 + ${k})<sup>5</sup> = <b>${fm(X)}</b>`]};}},
 afford:{cat:"Loans & mortgages",name:"What can you afford?",gen(){
   const S=ri(2,15)*1000, P=ri(20,60)*100, y=ri(3,6), k=ri(30,70)/1000, due=R()<.5;
   const L=P*kPV(k,y)*(due?1+k:1);
   return {text:`You have ${fm(S)} saved and can afford loan payments of ${fm(P)} a year ${due?"starting immediately":"starting one year from now"} for ${y} years. The interest rate is ${pc(k)} compounded annually. (a) What's the largest loan you can take? (b) What's the most expensive car you can buy?`,
     parts:[money("a","Maximum loan",c2(L),3),money("b","Maximum car price",c2(L+S),1)],
     sol:[`A loan is received today and repaid later → <b>PV of an ${due?"annuity due":"ordinary annuity"}</b>.`,`(a) ${fm(P)} × [(1 − (1 + ${k})<sup>−${y}</sup>) ÷ ${k}]${due?` × (1 + ${k})`:""} = <b>${fm(L)}</b>`,`(b) Car = loan + savings = ${fm(L)} + ${fm(S)} = <b>${fm(L+S)}</b>`]};}},
 student:{cat:"Loans & mortgages",name:"Will the loan be paid off?",gen(){
   const L=ri(15,40)*1000, rn=ri(25,60)/1000, y=5, r=eff(rn,4,12), need=L/kPV(r,y*12), P=Math.floor(need*ri(80,95)/100/10)*10;
   const bal=fvsa(L,r,y*12)-P*kOA(r,y*12);
   return {text:`You owe ${fm(L)} in student loans, starting to accumulate interest on graduation at ${pc(rn)} compounded quarterly. You plan to pay ${fm(P)} at the end of each month, starting a month after graduation. (a) What monthly payment would pay it off in exactly ${y} years? (b) With your ${fm(P)} plan, how much will you still owe after ${y} years?`,
     parts:[money("a","Payment that clears it in "+y+" years",c2(need),3),money("b","Still owing after "+y+" years",c2(bal),3)],
     sol:[`m = 4, p = 12 → r = (1 + ${rn} ÷ 4)<sup>4/12</sup> − 1 = ${f4(r)}; n = ${y*12}`,`(a) Loan today = PV<sub>OA</sub> of payments → PMT = ${fm(L)} ÷ ${kPV(r,y*12).toFixed(4)} = <b>${fm(need)}</b>. Your ${fm(P)} is less, so it won't be paid off.`,`(b) Compare at year ${y}: the loan grows to FV<sub>SA</sub> = ${fm(fvsa(L,r,y*12))}; your payments grow to FV<sub>OA</sub> = ${fm(P*kOA(r,y*12))}`,`Still owing = <b>${fm(bal)}</b>`]};}},
 nper:{cat:"Loans & mortgages",name:"How long? (solve for n)",gen(){
   if(R()<.5){
     const L=ri(30,70)*1000, rn=ri(5,9)/100, r=eff(rn,4,12), P=ri(Math.ceil(L*r/10)+8,Math.ceil(L*r/10)+40)*10;
     const nx=-Math.log(1-L*r/P)/Math.log(1+r), N=Math.ceil(nx-1e-9);
     return {text:`A friend borrows ${fm(L)} at ${pc(rn)} compounded quarterly and agrees to pay ${fm(P)} at the end of each month until the loan is paid off. (a) How many monthly payments will it take? (b) About how many years is that?`,
       parts:[int("a","Number of monthly payments (round up)",N,4),money("b","Years (n ÷ 12, 2 decimals)",c2(N/12),1,[c2(nx/12)])],
       sol:[`A loan today repaid by end-of-month payments → <b>PV of an ordinary annuity</b>, solved for n.`,`m = 4, p = 12 → r = (1 + ${rn} ÷ 4)<sup>4/12</sup> − 1 = ${f4(r)} (keep every decimal)`,`${fm(L)} = ${fm(P)} × [(1 − (1 + r)<sup>−n</sup>) ÷ r] → (1 + r)<sup>−n</sup> = 1 − ${fm(L)} × r ÷ ${fm(P)} = ${(1-L*r/P).toFixed(6)}`,`Take logs: n = −ln(${(1-L*r/P).toFixed(6)}) ÷ ln(1 + r) = ${nx.toFixed(2)}`,`(a) A part-payment still counts, so round up: <b>${N} payments</b>`,`(b) ${N} ÷ 12 = <b>${(N/12).toFixed(2)} years</b> (about ${Math.floor(N/12)} years and ${N%12} months)`]};
   }
   const T=ri(40,150)*1000, P=ri(2,8)*1000, rn=ri(2,6)/100, nx=Math.log(1+T*rn/P)/Math.log(1+rn), N=Math.ceil(nx-1e-9);
   return {text:`You can save ${fm(P)} at the end of every year in an account earning ${pc(rn)} compounded annually. How many years until you have at least ${fm(T)}?`,
     parts:[int("a","Years (round up)",N,3)],
     sol:[`Equal end-of-year deposits building to a target → <b>FV of an ordinary annuity</b>, solved for n.`,`${fm(T)} = ${fm(P)} × [((1 + ${rn})<sup>n</sup> − 1) ÷ ${rn}] → (1.${String(Math.round(rn*100)).padStart(2,"0")})<sup>n</sup> = 1 + ${fm(T)} × ${rn} ÷ ${fm(P)} = ${(1+T*rn/P).toFixed(6)}`,`n = ln(${(1+T*rn/P).toFixed(6)}) ÷ ln(${1+rn}) = ${nx.toFixed(2)}`,`You need a whole extra deposit to pass the target, so round up: <b>${N} years</b>`]};}},
 mortlump:{cat:"Loans & mortgages",name:"Mortgage with a lump-sum prepayment",gen(){
   const H=ri(240,420)*1000, dpv=ri(5,15)*5000, L=H-dpv, rn=ri(35,65)/1000, r=eff(rn,2,12), n=300, P=L/kPV(r,n), T=5, LS=ri(1,5)*5000;
   const bal0=P*kPV(r,n-T*12), bal=bal0-LS, prin=L-bal;
   return {text:`You buy a home for ${fm(H)} with a ${fm(dpv)} down payment and take a 5-year mortgage term at ${pc(rn)} compounded semi-annually, amortized over 25 years, with payments at the end of each month. At the end of the 5-year term, right before renewing, you also pay a lump sum of ${fm(LS)}. (a) What is the monthly payment? (b) How much will you owe when you renew? (c) How much principal will you have repaid by then, including the lump sum?`,
     parts:[money("a","Monthly payment",c2(P),3),money("b","Balance at renewal (after the lump sum)",c2(bal),3,[c2(c2(P)*kPV(r,n-T*12)-LS)]),money("c","Principal repaid",c2(prin),2,[c2(L-(c2(P)*kPV(r,n-T*12)-LS))])],
     sol:[`Borrowed = ${fm(H)} − ${fm(dpv)} = ${fm(L)}. A mortgage is a <b>PV of an ordinary annuity</b>.`,`m = 2, p = 12 → r = (1 + ${rn} ÷ 2)<sup>2/12</sup> − 1 = ${f4(r)} (keep every decimal); n = 25 × 12 = 300`,`(a) PMT = ${fm(L)} ÷ ${kPV(r,n).toFixed(4)} = <b>${fm(P)}</b>`,`(b) Balance before the lump sum = PV<sub>OA</sub> of the remaining ${n-T*12} payments = ${fm(bal0)}. Subtract the lump sum: ${fm(bal0)} − ${fm(LS)} = <b>${fm(bal)}</b>`,`(c) Principal repaid = amount borrowed − balance = ${fm(L)} − ${fm(bal)} = <b>${fm(prin)}</b>`,`At renewal you'd re-calculate the payment on ${fm(bal)} over the remaining 20 years at the new rate.`]};}},
 loanint:{cat:"Loans & mortgages",name:"Interest paid and balance owing",gen(){
   const L=ri(2,20)*1000, rn=ri(5,11)/100, n=ri(4,8), t=ri(2,n-1), P=L/kPV(rn,n), I=P*n-L, B=P*kPV(rn,n-t);
   return {text:`You borrow ${fm(L)} at ${pc(rn)} compounded annually and repay it with ${n} equal payments at the end of each year. (a) What is each payment? (b) How much interest do you pay in total over the life of the loan? (c) What is the balance still owing right after the ${t}${t===2?"nd":t===3?"rd":"th"} payment?`,
     parts:[money("a","Annual payment",c2(P),2),money("b","Total interest",c2(I),2,[c2(c2(P)*n-L)]),money("c","Balance after "+t+" payments",c2(B),3,[c2(c2(P)*kPV(rn,n-t))])],
     sol:[`Loan today = <b>PV of an ordinary annuity</b>; r = ${pc(rn)}, n = ${n}`,`(a) PMT = ${fm(L)} ÷ ${kPV(rn,n).toFixed(4)} = <b>${fm(P)}</b>`,`(b) Interest = total paid − amount borrowed = ${fm(P)} × ${n} − ${fm(L)} = <b>${fm(I)}</b>`,`(c) The balance owing is the PV of the payments still to come: ${n-t} left. Balance = ${fm(P)} × [(1 − (1 + ${rn})<sup>−${n-t}</sup>) ÷ ${rn}] = <b>${fm(B)}</b>`,`Shortcut to remember: balance at any point = PV<sub>OA</sub> of the remaining payments.`]};}},
 reqprofit:{cat:"NPV",name:"Required annual profit",gen(){
   const C=ri(20,90)*10000, E=ri(5,30)*10000, y=ri(4,8), k=ri(5,10)/100;
   const pvc=C+E*kPV(k,y), A=pvc/kPV(k,y);
   return {text:`Expanding internationally will cost ${fm(C)} in marketing immediately, plus ${fm(E)} a year in extra sales staff (paid at each year end) for ${y} years. The cost of capital is ${pc(k)} compounded annually. What average annual profit (at each year end) must the expansion earn over the ${y} years to be worthwhile?`,
     parts:[money("a","Required annual profit",c2(A),4)],
     sol:[`Worthwhile when PV of profits ≥ PV of costs (NPV ≥ 0).`,`PV of costs = ${fm(C)} + ${fm(E)} × [(1 − (1 + ${k})<sup>−${y}</sup>) ÷ ${k}] = ${fm(pvc)}`,`Profits are an ordinary annuity: PMT × ${kPV(k,y).toFixed(4)} = ${fm(pvc)} → PMT = <b>${fm(A)}</b> a year`,`Shortcut check: that's the ${fm(E)} staff cost plus ${fm(C/kPV(k,y))} to recover the upfront cost with interest.`]};}},
 margin:{cat:"Margin & stocks",name:"Margin buy vs going long",gen(){
   const P0=ri(20,80), mr=pick([.6,.7,.7,.8]), S=ri(10,40)*10, mo=pick([3,6,9]), ir=ri(3,10)/100, P1=P0+ri(3,15);
   const cmv=S*P0, own=cmv*mr, loan=cmv-own, sl=Math.floor(own/P0);
   const intr=loan*ir*mo/12, gain=S*P1-cmv-.02*cmv-.02*S*P1-intr;
   const glong=sl*P1-sl*P0-.02*sl*P0-.02*sl*P1;
   return {text:`You have ${fm(own)} to invest. Stock in a company trades at ${fm(P0)}. The margin requirement is ${mr*100}%, the broker charges ${pc(ir)} a year on margin loans, and commission is 2% on every purchase and sale. You sell ${mo} months later at ${fm(P1)}. (a) How many shares can you buy using the full margin? (b) What is your capital gain on the margin purchase? (c) What would your capital gain have been going long (own money only, ${sl} shares)?`,
     parts:[int("a","Shares on full margin",S,2),money("b","Capital gain (margin)",c2(gain),4),money("c","Capital gain (long)",c2(glong),2)],
     sol:[`Your money is ${mr*100}% of the transaction: CMV = ${fm(own)} ÷ ${mr} = ${fm(cmv)}; loan = ${fm(cmv)} − ${fm(own)} = ${fm(loan)}`,`(a) Shares = ${fm(cmv)} ÷ ${fm(P0)} = <b>${S}</b>`,`(b) Sale ${S} × ${fm(P1)} = ${fm(S*P1)}; less purchase ${fm(cmv)}; less purchase commission 2% = ${fm(.02*cmv)}; less sale commission 2% = ${fm(.02*S*P1)}; less interest ${fm(loan)} × ${ir} × ${mo}/12 = ${fm(intr)}`,`Capital gain = <b>${fm(gain)}</b> (yield ${pc(Math.round(gain/own*1e4)/1e4)} on your own money)`,`(c) Long: ${sl} × (${fm(P1)} − ${fm(P0)}) − 2% × ${fm(sl*P0)} − 2% × ${fm(sl*P1)} = <b>${fm(glong)}</b>. Margin magnifies the gain (and would magnify a loss).`]};}},
 margincall:{cat:"Margin & stocks",name:"Margin call",gen(){
   const P0=ri(30,90), mr=pick([.6,.7,.75,.8]), S=ri(10,50)*10;
   const cmv=S*P0, loan=cmv*(1-mr); let P2=Math.floor(P0*(1-ri(10,30)/100)); if(P2<1) P2=1;
   const c2v=S*P2, eq=(c2v-loan)/c2v, mx=(1-mr)*c2v, call=loan-mx;
   return {text:`You bought ${S} shares at ${fm(P0)} using the full ${mr*100}% margin requirement. The price falls to ${fm(P2)}. (a) What is your equity percentage now? (b) How much is the margin call?`,
     parts:[rate("a","Equity % (as a decimal)",eq,2),money("b","Margin call",c2(Math.max(0,call)),3)],
     sol:[`Original CMV = ${S} × ${fm(P0)} = ${fm(cmv)}; loan = ${((1-mr)*100).toFixed(0)}% = ${fm(loan)}`,`New CMV = ${S} × ${fm(P2)} = ${fm(c2v)}`,`(a) Equity % = (CMV − loan) ÷ CMV = (${c2v.toFixed(2)} − ${loan.toFixed(2)}) ÷ ${c2v.toFixed(2)} = <b>${f4(eq)}</b> = ${pc(Math.round(eq*1e4)/1e4)}, below ${mr*100}% → margin call`,`Max loan = (100% − ${mr*100}%) × ${fm(c2v)} = ${fm(mx)}`,`(b) Margin call = existing loan − max loan = ${fm(loan)} − ${fm(mx)} = <b>${fm(call)}</b>`]};}},
 shares:{cat:"Margin & stocks",name:"Shares on margin",gen(){
   const P=ri(15,95), mr=pick([.6,.7,.75,.8]), M=ri(20,120)*100, cmv=M/mr, S=Math.floor(cmv/P+1e-9);
   return {text:`You want to buy stock at ${fm(P)} using as little of your own money as possible. The margin requirement is ${mr*100}% and you have ${fm(M)}. How many shares can you buy (ignore commissions)?`,
     parts:[int("a","Shares",S,2)],
     sol:[`CMV = ${fm(M)} ÷ ${mr} = ${fm(cmv)}`,`Shares = ${fm(cmv)} ÷ ${fm(P)} = ${(cmv/P).toFixed(2)} → round <b>down</b> to <b>${S}</b> (you can't buy part of a share, and rounding up would break the margin requirement).`]};}},
};
const CATS=["Mixed",...new Set(Object.values(G).map(g=>g.cat))];
const store2=store;
let cat=store2.get("bu111-tvmcat","Mixed"); if(!CATS.includes(cat)) cat="Mixed";
let cur=null, curKey=null, exam=null;
function stats(){const d=L.data; d.tvm=d.tvm||{}; return d.tvm}
function record(k,ok){const s=stats(); const x=s[k]||{n:0,ok:0}; x.n++; if(ok)x.ok++; x.last=Date.now(); x.lastOk=ok; s[k]=x; L.tvmSave()}
function chooseKey(){
  const keys=Object.keys(G).filter(k=>cat==="Mixed"||G[k].cat===cat), s=stats();
  const w=keys.map(k=>{const x=s[k]; return !x?3:1+3*(x.n-x.ok)/x.n+(x.lastOk===false?2:0)});
  let t=w.reduce((a,b)=>a+b,0)*R(), i=0; while(i<keys.length-1&&(t-=w[i])>0) i++; return keys[i];
}
function parse(v){v=String(v).replace(/[$,\s]/g,"").replace(/−/g,"-"); if(v.endsWith("%")) return parseFloat(v)/100; return parseFloat(v)}
function check(p,v){
  let x=parse(v); if(!isFinite(x)) return {st:"empty"};
  const tgts=[p.ans,...(p.alt||[])];
  if(p.kind==="rate"){ if(x>1&&p.ans<1) x=x/100; const ok=tgts.some(t=>Math.abs(x-t)<=0.00006); if(ok) return {st:"ok"}; return {st:tgts.some(t=>Math.abs(x-t)<=Math.abs(t)*.02)?"close":"no"}}
  if(p.kind==="int") return {st:Math.round(x)===p.ans&&Math.abs(x-p.ans)<1e-9?"ok":"no"};
  if(tgts.some(t=>Math.abs(x-t)<=0.011)) return {st:"ok"};
  return {st:tgts.some(t=>Math.abs(x-t)<=Math.max(1,Math.abs(t)*.003))?"close":"no"};
}
const fmtAns=p=>p.kind==="$"?fm(p.ans):p.kind==="rate"?f4(p.ans):String(p.ans);
function card(prob,k,num){
  const g=G[k], marks=prob.parts.reduce((s,p)=>s+p.marks,0);
  return `<div class="tv-card" data-k="${k}">
   <div class="meta"><span class="tag">${g.cat}</span><span class="src">${g.name}</span><span class="num">${num?num+" · ":""}${marks} marks</span></div>
   <p class="scenario">${prob.text}</p>
   <div class="tv-parts">${prob.parts.map((p,i)=>`<label class="tv-part"><span><b>${prob.parts.length>1?p.lab+")":""}</b> ${p.q} <small>(${p.marks} mark${p.marks>1?"s":""})</small></span><span class="tv-in"><input inputmode="decimal" autocomplete="off" data-i="${i}" placeholder="${p.kind==="$"?"e.g. 1234.56":p.kind==="rate"?"e.g. 0.0485":"whole number"}"><i class="tv-mk"></i></span></label>`).join("")}</div>
   <div class="row-btns">${exam?"":`<button class="btn primary tv-check" type="button">Check</button><button class="btn tv-hint" type="button">Setup hint</button><button class="btn tv-sol" type="button">Show the solution</button><button class="btn tv-new" type="button">New problem</button>`}</div>
   <div class="tv-fb" hidden></div><ol class="tv-steps" hidden></ol></div>`;
}
function wire(box,prob,k){
  const ins=[...box.querySelectorAll("input")], fb=box.querySelector(".tv-fb"), st=box.querySelector(".tv-steps");
  const showSol=()=>{st.innerHTML=prob.sol.map(s=>`<li>${s}</li>`).join(""); st.hidden=false};
  const doCheck=(final)=>{
    let got=0, tot=0, close=false, any=false, all=true;
    prob.parts.forEach((p,i)=>{const r=check(p,ins[i].value); tot+=p.marks; const mk=ins[i].nextElementSibling;
      if(r.st!=="empty") any=true; else all=false;
      mk.className="tv-mk "+(r.st==="ok"?"ok":r.st==="empty"?"":"no"); mk.textContent=r.st==="ok"?"✓":r.st==="empty"?"":"✗";
      if(r.st==="ok") got+=p.marks; if(r.st==="close") close=true;});
    if(!any&&!final){fb.hidden=false; fb.innerHTML="Type an answer first."; return null}
    const ok=got===tot; if(!box.dataset.rec){record(k,ok); box.dataset.rec="1"}
    fb.hidden=false;
    fb.innerHTML=ok?`<b>All correct.</b> ${got} / ${tot}.`:`<b>${got} / ${tot}.</b> ${close?"Very close: you probably rounded part-way through, or used a rounded rate. Carry every decimal and round only the final answer. ":""}Correct: ${prob.parts.map(p=>`${prob.parts.length>1?p.lab+") ":""}${fmtAns(p)}`).join(" · ")}`;
    if(!ok||final) showSol();
    return {got,tot};
  };
  if(!exam){
    box.querySelector(".tv-check").onclick=()=>doCheck(false);
    box.querySelector(".tv-sol").onclick=()=>{if(!box.dataset.rec){record(k,false);box.dataset.rec="1"} showSol(); prob.parts.forEach((p,i)=>{if(!ins[i].value) ins[i].placeholder="Answer: "+fmtAns(p)})};
    box.querySelector(".tv-hint").onclick=()=>{st.innerHTML=prob.sol.slice(0,2).map(s=>`<li>${s}</li>`).join("")+`<li class="small">…try the rest, then check.</li>`; st.hidden=false};
    box.querySelector(".tv-new").onclick=()=>next();
    ins.forEach(x=>x.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();doCheck(false)}}));
  }
  return doCheck;
}
function next(){
  curKey=chooseKey(); cur=G[curKey].gen();
  $("tvBox").innerHTML=card(cur,curKey); wire($("tvBox").firstElementChild,cur,curKey); renderStats();
}
function chips(){
  $("tvCats").innerHTML="";
  CATS.forEach(c=>{const b=document.createElement("button");b.className="chip";b.type="button";b.setAttribute("aria-pressed",c===cat);b.textContent=c;
    b.onclick=()=>{cat=c;store2.set("bu111-tvmcat",c);chips();next()}; $("tvCats").appendChild(b)});
}
function renderStats(){
  const s=stats(), ks=Object.keys(G), n=ks.reduce((a,k)=>a+(s[k]?s[k].n:0),0), ok=ks.reduce((a,k)=>a+(s[k]?s[k].ok:0),0);
  const weak=ks.filter(k=>s[k]&&s[k].n>=1&&s[k].ok/s[k].n<.67).map(k=>G[k].name).slice(0,4);
  $("tvStats").innerHTML=n?`${ok} of ${n} problems fully right${weak.length?` · Weakest: ${weak.join(", ")}`:""}`:"No problems done yet. Problems you miss come back more often.";
}
/* exam set: 4 problems, about 19 marks, timed */
let timer=null;
function startExam(){
  const pools=[["mortgage","semimort"],["retire","retire2"],["bond"]];
  const ks=pools.map(p=>pick(p));
  exam={ks,probs:ks.map(k=>G[k].gen()),start:Date.now(),checks:[]};
  const tot=exam.probs.reduce((s,p)=>s+p.parts.reduce((a,x)=>a+x.marks,0),0), mins=Math.round(tot*2.2);
  exam.mins=mins;
  $("tvBox").innerHTML=`<div class="tv-exam-h"><b>Exam set</b> · ${exam.probs.length} problems (mortgage, retirement, bond, like recent finals) · ${tot} marks · suggested time <b>${mins} min</b> <span class="tv-clock" id="tvClock"></span></div>`+exam.probs.map((p,i)=>card(p,ks[i],`Problem ${i+1}`)).join("")+`<div class="row-btns"><button class="btn primary" type="button" id="tvSubmit">Submit and mark</button><button class="btn" type="button" id="tvQuit">Leave exam set</button></div>`;
  const boxes=[...$("tvBox").querySelectorAll(".tv-card")]; exam.checks=boxes.map((b,i)=>wire(b,exam.probs[i],ks[i]));
  clearInterval(timer); timer=setInterval(()=>{const el=$("tvClock"); if(!el){clearInterval(timer);return} const s=Math.floor((Date.now()-exam.start)/1000), left=exam.mins*60-s; el.textContent=left>=0?`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")} left`:`${Math.floor(-left/60)} min over`},1000);
  $("tvSubmit").onclick=()=>{clearInterval(timer); let g=0,t=0; exam.checks.forEach(fn=>{const r=fn(true); g+=r.got; t+=r.tot});
    const took=Math.round((Date.now()-exam.start)/60000);
    $("tvSubmit").outerHTML=`<p class="tv-score"><b>${g} / ${t}</b> in ${took} min. ${g===t?"Full marks.":"Read each solution below, then try another set."}</p>`;
    L.tvmExam(g,t); exam=null; $("tvQuit").textContent="Back to practice";};
  $("tvQuit").onclick=()=>{clearInterval(timer);exam=null;next()};
  $("tvBox").scrollIntoView({block:"start"});
}
function init(){
  chips(); next();
  $("tvExamBtn").onclick=startExam;
  $("tvSheetBtn").onclick=()=>{const s=$("tvSheet"); s.hidden=!s.hidden; $("tvSheetBtn").setAttribute("aria-pressed",!s.hidden)};
}
function show(k,prob){curKey=k; cur=prob; $("tvBox").innerHTML=card(cur,curKey); wire($("tvBox").firstElementChild,cur,curKey); renderStats(); $("tvBox").scrollIntoView({block:"start"})}
return {init,stats:()=>stats(),G,show};
})();
