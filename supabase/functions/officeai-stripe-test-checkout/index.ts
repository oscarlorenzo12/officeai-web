import { createClient } from "npm:@supabase/supabase-js@2.57.0";
import { initialCheckout } from "../_shared/officeai-checkout.mjs";
const origin="https://oscarlorenzo12.github.io";
const headers={"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS","Content-Type":"application/json","Cache-Control":"no-store"};
const reply=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers});
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(req.method!=="POST")return reply(405,{error:"Method not allowed"});
 const key=Deno.env.get("OFFICEAI_STRIPE_TEST_SECRET_KEY")??"";
 if(Deno.env.get("OFFICEAI_STRIPE_TEST_ENABLED")!=="true"||! /^(sk|rk)_test_/.test(key))return reply(503,{error:"Sandbox disabled"});
 try{
 const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,{auth:{persistSession:false}});
 const token=req.headers.get("Authorization")?.match(/^Bearer (.+)$/i)?.[1];
 if(!token)return reply(401,{error:"Unauthorized"});
 const {data:{user},error:authError}=await db.auth.getUser(token);
 if(authError||!user)return reply(401,{error:"Unauthorized"});
 const {contract_id}=await req.json();
 if(typeof contract_id!=="string"||! /^[0-9a-f-]{36}$/i.test(contract_id))return reply(400,{error:"Invalid contract"});
 const {data:r,error}=await db.rpc("officeai_stripe_test_reserve",{p_contract:contract_id,p_actor:user.id});
 if(error||!r)return reply(409,{error:"Contract not eligible or payment already reserved"});
 const {data:c,error:ce}=await db.from("officeai_service_contracts").select("monthly_eur").eq("id",contract_id).single();
 if(ce||!c)throw new Error("Contract unavailable");
 const payload=initialCheckout({contractId:contract_id,attemptId:r.id,setupCents:r.setup_cents,monthlyCents:Math.round(Number(c.monthly_eur)*100),madridDate:r.billing_date,expiresAt:Math.floor(Date.parse(r.expires_at)/1000),nowSeconds:Math.floor(Date.now()/1000)});
 if(payload.bill.firstMonthCents!==r.first_month_cents)throw new Error("Amount changed");
 const form=new URLSearchParams();
 function encode(value:any,path:string){if(value!==null&&typeof value==="object"){for(const [k,v] of Object.entries(value))encode(v,path?path+"["+k+"]":k)}else form.append(path,String(value))}
 encode(payload.params,"");
 const response=await fetch("https://api.stripe.com/v1/checkout/sessions",{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/x-www-form-urlencoded","Idempotency-Key":payload.idempotencyKey},body:form});
 const session=await response.json();
 if(!response.ok||session.livemode!==false||!session.id?.startsWith("cs_test_")||!session.url)throw new Error("Stripe session unavailable");
 const {data:saved,error:saveError}=await db.from("officeai_stripe_test_attempts").update({status:"open",stripe_session_id:session.id}).eq("id",r.id).eq("status","reserved").select("id").single();
 if(saveError||!saved)throw new Error("Session reconciliation required");
 return reply(200,{url:session.url,attempt_id:r.id});
 }catch{return reply(502,{error:"Checkout unavailable; reservation requires reconciliation before retry"})}
});
