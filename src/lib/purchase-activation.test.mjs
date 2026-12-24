import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mock } from 'bun:test';

let row, calls;
const base={status:'paid',user_id:'owned-user',email:'buyer@example.com',full_name:'Cliente',company_name:'Oficina',invite_token_hash:'private-invite',activation_expires_at:'2100-12-31T00:00:00Z',paid_payload:{priceId:'pontotech_lifetime',status:'active',periodEnd:'infinity'}};
const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),v=>v.toString(16).padStart(2,'0')).join('');
const id='efd260e1-d5d7-46c8-8585-a105fb112114';
mock.module('@tanstack/react-start',()=>({createServerFn:()=>({inputValidator(validate){this.validate=validate;return this;},middleware(){return this;},handler(fn){return input=>fn({...input,data:this.validate?.(input.data)});}})}));
mock.module('@/integrations/supabase/auth-middleware',()=>({requireSupabaseAuth:{}}));
mock.module('@/integrations/supabase/client.server',()=>({supabaseAdmin:{from:()=>{
 const filters={};return {select(){return this;},eq(key,value){filters[key]=value;return this;},async maybeSingle(){return {data:row&&Object.entries(filters).every(([k,v])=>row[k]===v)?row:null};}};
}}}));
mock.module('@/lib/public-purchase.server',()=>({hashPurchaseToken:hash}));
mock.module('@/lib/email-templates/send-email',()=>({sendTemplateEmail:async()=>({sent:true})}));
mock.module('@supabase/supabase-js',()=>({createClient:()=>({auth:{verifyOtp:async()=>{calls.push('verify');return {data:{session:{},user:{id:'owned-user'}},error:null};},updateUser:async()=>{calls.push('password');return {error:null};}},rpc:async()=>{calls.push('complete');return {error:null};}})}));
const {activatePublicPurchase}=await import('../utils/public-purchase.functions.ts');
const setup=async()=>{calls=[];row={...base,id,browser_token_hash:await hash('a'.repeat(72)),activation_token_hash:await hash('b'.repeat(54))};};
test('correct checkout capability creates password only on its paid identity',async()=>{
 await setup();const result=await activatePublicPurchase({data:{purchaseId:id,browserToken:'a'.repeat(72),password:'Arvore!47'}});
 assert.deepEqual(result,{ok:true,email:'buyer@example.com'});assert.deepEqual(calls,['verify','password','complete']);assert.equal(JSON.stringify(result).includes('private-invite'),false);
});
test('wrong checkout capability never reaches Auth',async()=>{await setup();const result=await activatePublicPurchase({data:{purchaseId:id,browserToken:'c'.repeat(72),password:'Arvore!47'}});assert.ok(result.error);assert.deepEqual(calls,[]);});
test('payment ID from another purchase cannot authorize password',async()=>{await setup();const result=await activatePublicPurchase({data:{purchaseId:'afd260e1-d5d7-46c8-8585-a105fb112114',browserToken:'a'.repeat(72),password:'Arvore!47'}});assert.ok(result.error);assert.deepEqual(calls,[]);});
test('pending, refunded and already activated purchases cannot create a password',async()=>{for(const status of ['pending','revoked','activated']){await setup();row.status=status;const result=await activatePublicPurchase({data:{purchaseId:id,browserToken:'a'.repeat(72),password:'Arvore!47'}});assert.ok(result.error);assert.deepEqual(calls,[]);}});
test('email activation preserves exact capability authorization',async()=>{await setup();const result=await activatePublicPurchase({data:{purchaseId:id,token:'b'.repeat(54),password:'Arvore!47'}});assert.equal(result.ok,true);assert.deepEqual(calls,['verify','password','complete']);});
test('weak password is rejected before consuming the invitation',async()=>{await setup();const result=await activatePublicPurchase({data:{purchaseId:id,browserToken:'a'.repeat(72),password:'abcdefgh'}});assert.ok(result.error);assert.deepEqual(calls,[]);});
