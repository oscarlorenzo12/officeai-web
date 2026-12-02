import { initialCheckout } from "./officeai-checkout.mjs";
const nowSeconds=Date.parse("2026-04-16T10:00:00Z")/1000;
const input={contractId:"11111111-1111-4111-8111-111111111111",attemptId:"22222222-2222-4222-8222-222222222222",setupCents:4900,monthlyCents:4900,madridDate:"2026-04-16",nowSeconds,expiresAt:nowSeconds+3600};
const r=initialCheckout(input);
function check(ok,label){if(!ok)throw new Error(label)}
check(r.bill.totalCents===7350,"initial amount");
check(r.params.payment_method_types.join(",")==="card","card only");
check(r.params.payment_intent_data.setup_future_usage==="off_session","future payments");
check(r.params.line_items.reduce((sum,x)=>sum+x.price_data.unit_amount,0)===7350,"line totals");
check(r.idempotencyKey===initialCheckout(input).idempotencyKey,"stable key");
check(r.params.metadata.environment==="test","sandbox marker");
for(const patch of [{expiresAt:nowSeconds+60},{expiresAt:nowSeconds+86400},{contractId:"invalid"},{monthlyCents:-1}]){
 let rejected=false;try{initialCheckout({...input,...patch})}catch{rejected=true}
 check(rejected,"invalid input accepted");
}
console.log("10 checkout checks passed");
