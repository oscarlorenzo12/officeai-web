import { initialBilling } from "./officeai-billing.mjs";
const cases=[
[4900,4900,"2026-04-16",2450,7350,"2026-05-01"],
[4900,4900,"2026-04-01",4900,9800,"2026-05-01"],
[0,4900,"2026-04-30",163,163,"2026-05-01"],
[0,9900,"2028-02-29",341,341,"2028-03-01"],
[0,12900,"2026-12-31",416,416,"2027-01-01"]
];
for(const [setup,monthly,date,first,total,next] of cases){
 const r=initialBilling(setup,monthly,date);
 if(r.firstMonthCents!==first||r.totalCents!==total||r.nextBillingDate!==next) throw new Error("Billing regression: "+date);
}
for(const args of [[-1,4900,"2026-04-01"],[0,4900,"2026-02-29"],[0,1.5,"2026-04-01"]]){
 let rejected=false;try{initialBilling(...args)}catch{rejected=true}
 if(!rejected)throw new Error("Invalid input accepted");
}
console.log("8 billing checks passed");
