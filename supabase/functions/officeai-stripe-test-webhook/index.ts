import Stripe from "npm:stripe@18.5.0";
import {createClient} from "npm:@supabase/supabase-js@2.57.0";
const reply=(status:number,body:string)=>new Response(body,{status});
Deno.serve(async req=>{
 if(req.method!=="POST")return reply(405,"Method not allowed");
 const key=Deno.env.get("OFFICEAI_STRIPE_TEST_SECRET_KEY")??"";
 const secret=Deno.env.get("OFFICEAI_STRIPE_TEST_WEBHOOK_SECRET")??"";
 if(Deno.env.get("OFFICEAI_STRIPE_TEST_ENABLED")!=="true"||! /^(sk|rk)_test_/.test(key)||!secret.startsWith("whsec_"))return reply(503,"Disabled");
 const stripe=new Stripe(key,{httpClient:Stripe.createFetchHttpClient()});
 let event:Stripe.Event;
 try{event=await stripe.webhooks.constructEventAsync(await req.text(),req.headers.get("stripe-signature")??"",secret,300,Stripe.createSubtleCryptoProvider())}catch{return reply(400,"Invalid signature")}
 if(event.livemode||event.type!=="checkout.session.completed")return reply(200,"Ignored");
 const s=event.data.object as Stripe.Checkout.Session;
 if(s.metadata?.project!=="officeai"||s.metadata?.environment!=="test"||s.livemode||s.mode!=="payment")return reply(200,"Ignored");
 if(s.payment_status!=="paid"||s.currency!=="eur"||typeof s.payment_intent!=="string")return reply(200,"Not paid");
 const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,{auth:{persistSession:false}});
 const {data:r,error}=await db.from("officeai_stripe_test_attempts").select("*").eq("id",s.metadata.attempt_id??"").eq("stripe_session_id",s.id).maybeSingle();
 if(error||!r)return reply(503,"Reconciliation required");
 if(r.contract_id!==s.metadata.contract_id||r.billing_date!==s.metadata.billing_date||s.amount_subtotal!==r.setup_cents+r.first_month_cents)return reply(409,"Payment mismatch");
 if(r.status==="paid"&&r.stripe_payment_intent_id===s.payment_intent)return reply(200,"Already recorded");
 if(r.status!=="open")return reply(409,"Unexpected attempt status");
 const {data:updated,error:writeError}=await db.from("officeai_stripe_test_attempts").update({status:"paid",stripe_payment_intent_id:s.payment_intent}).eq("id",r.id).eq("status","open").select("id").maybeSingle();
 if(writeError||!updated)return reply(503,"Retry required");
 // Sandbox only: never activate a contract or mark the production ledger paid.
 return reply(200,"Sandbox payment recorded");
});
