import { initialBilling } from "./officeai-billing.mjs";
// Pure builder only. Caller must authenticate, authorize accepted contract,
// reserve a unique payment attempt, and derive all inputs server-side.
export function initialCheckout({contractId,attemptId,setupCents,monthlyCents,madridDate,expiresAt,nowSeconds}) {
 const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
 if(!uuid.test(contractId)||!uuid.test(attemptId))throw new Error("Invalid identifiers");
 const bill=initialBilling(setupCents,monthlyCents,madridDate);
 const localDate=t=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(t*1000));
 if(!Number.isSafeInteger(expiresAt)||!Number.isSafeInteger(nowSeconds)||expiresAt-nowSeconds<1800||expiresAt-nowSeconds>86400||localDate(nowSeconds)!==madridDate||localDate(expiresAt)!==madridDate)throw new Error("Invalid checkout window");
 if(bill.totalCents<50)throw new Error("Below minimum card payment");
 const metadata={project:"officeai",environment:"test",contract_id:contractId,attempt_id:attemptId,billing_date:madridDate};
 const line_items=[];
 for(const [name,amount,tax_code] of [["Alta y configuración",bill.setupCents,"txcd_20120002"],["Primera mensualidad proporcional",bill.firstMonthCents,"txcd_10103001"]]){
 if(amount>0)line_items.push({quantity:1,price_data:{currency:"eur",unit_amount:amount,tax_behavior:"exclusive",product_data:{name:"OfficeAI - "+name,tax_code,metadata:{project:"officeai",environment:"test"}}}});
 }
 const base="https://oscarlorenzo12.github.io/officeai-web/clientes.html";
 return {bill,idempotencyKey:"officeai-test-initial-"+attemptId,params:{mode:"payment",payment_method_types:["card"],customer_creation:"always",line_items,automatic_tax:{enabled:true},expires_at:expiresAt,metadata,payment_intent_data:{setup_future_usage:"off_session",metadata},success_url:base+"?checkout=returned",cancel_url:base+"?checkout=cancelled"}};
}
