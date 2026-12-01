import {initialBilling} from "./officeai-billing.mjs";
// Sandbox subscription: no second charge for the already-paid initial month.
// Use noon UTC on the first day: remains day 1 in Madrid across DST.
export function renewalRequest({attemptId,contractId,customerId,paymentMethodId,monthlyCents,billingDate,nowSeconds}){
 if(![attemptId,contractId].every(v=>typeof v==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v)))throw Error("Invalid identifiers");
 if(!/^cus_[A-Za-z0-9]+$/.test(customerId)||!/^pm_[A-Za-z0-9]+$/.test(paymentMethodId))throw Error("Invalid payment details");
 if(!Number.isSafeInteger(monthlyCents)||monthlyCents<50)throw Error("Invalid monthly fee");
 const {nextBillingDate}=initialBilling(0,monthlyCents,billingDate);
 const anchor=Date.parse(nextBillingDate+"T12:00:00Z")/1000;
 if(!Number.isSafeInteger(nowSeconds)||anchor<=nowSeconds)throw Error("Renewal requires reconciliation");
 return {idempotencyKey:"officeai-test-renewal-"+attemptId,params:{customer:customerId,default_payment_method:paymentMethodId,collection_method:"charge_automatically",payment_settings:{payment_method_types:["card"]},trial_end:anchor,proration_behavior:"none",items:[{price_data:{currency:"eur",product:"officeai_test_custom_monthly",unit_amount:monthlyCents,recurring:{interval:"month"},tax_behavior:"exclusive"}}],metadata:{project:"officeai",environment:"test",contract_id:contractId,attempt_id:attemptId}}};
}
