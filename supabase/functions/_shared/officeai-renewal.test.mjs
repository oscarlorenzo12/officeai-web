import {test} from "node:test";
import assert from "node:assert/strict";
import {renewalRequest} from "./officeai-renewal.mjs";
const input={attemptId:"12345678-1234-1234-1234-123456789012",contractId:"12345678-1234-1234-1234-123456789013",customerId:"cus_Test123",paymentMethodId:"pm_Test123",monthlyCents:4900,billingDate:"2026-12-15",nowSeconds:Date.parse("2026-12-15T12:00:00Z")/1000};
test("renewal on January 1 without initial proration",()=>{const r=renewalRequest(input);assert.equal(r.params.trial_end,Date.parse("2027-01-01T12:00:00Z")/1000);assert.equal(r.params.proration_behavior,"none");assert.equal(r.params.items[0].price_data.unit_amount,4900);assert.deepEqual(r.params.payment_settings.payment_method_types,["card"]);});
test("stable idempotency key",()=>assert.equal(renewalRequest(input).idempotencyKey,renewalRequest({...input,nowSeconds:input.nowSeconds+10}).idempotencyKey));
test("reject past renewal",()=>assert.throws(()=>renewalRequest({...input,nowSeconds:Date.parse("2027-01-02T00:00:00Z")/1000})));
test("reject invalid payment method",()=>assert.throws(()=>renewalRequest({...input,paymentMethodId:"invalid"})));
test("reject zero fee",()=>assert.throws(()=>renewalRequest({...input,monthlyCents:0})));
