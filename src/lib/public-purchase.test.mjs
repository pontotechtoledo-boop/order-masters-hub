import { test } from 'node:test';
import assert from 'node:assert/strict';
import { purchaseInput, paidPurchaseCanActivate, publicPurchasePaymentPayload, purchaseActivationInput, purchaseReadyForPassword } from './public-purchase.ts';

const input={name:'Cliente Exemplo',company:'Oficina Exemplo',email:'TEST@EXAMPLE.COM',document:'58.007.400/0001-09',environment:'sandbox',priceId:'pontotech_monthly',acceptedTerms:true};
test('first paid invoice binds the subscription to the persisted purchase checkout',()=>{
  const id='efd260e1-d5d7-46c8-8585-a105fb112114';
  const payload=publicPurchasePaymentPayload({checkoutId:'untrusted',subscriptionId:'sub_example',priceId:'pontotech_monthly'},id);
  assert.equal(payload.checkoutId,id);
  assert.equal(payload.priceId,'pontotech_monthly');
  assert.throws(()=>publicPurchasePaymentPayload({},'untrusted'));
});
test('public purchase requires valid CPF or CNPJ',()=>{
  assert.equal(purchaseInput.safeParse(input).success,true);
  assert.equal(purchaseInput.safeParse({...input,document:'11111111111'}).success,false);
});
test('public purchase normalizes email',()=>assert.equal(purchaseInput.parse(input).email,'test@example.com'));
test('purchase accepts only catalog plans and explicit agreement',()=>{
  assert.equal(purchaseInput.safeParse({...input,priceId:'pontotech_lifetime'}).success,true);
  assert.equal(purchaseInput.safeParse({...input,priceId:'free'}).success,false);
  assert.equal(purchaseInput.safeParse({...input,acceptedTerms:false}).success,false);
});
test('confirmed lifetime purchase activates without an expiry date',()=>{
  assert.equal(paidPurchaseCanActivate('paid',{priceId:'pontotech_lifetime',status:'active',periodEnd:'infinity'},Date.parse('2100-12-03T00:00:00Z')),true);
});
test('unpaid or revoked lifetime purchase cannot activate',()=>{
  const payload={priceId:'pontotech_lifetime',status:'active',periodEnd:'infinity'};
  assert.equal(paidPurchaseCanActivate('pending',payload),false);
  assert.equal(paidPurchaseCanActivate('revoked',payload),false);
  assert.equal(paidPurchaseCanActivate('paid',{...payload,status:'unpaid'}),false);
});
test('only confirmed paid purchase with current period permits activation',()=>{
  const now=Date.parse('2026-11-05T00:00:00Z');
  const payload={status:'active',periodEnd:'2026-12-05T00:00:00Z'};
  assert.equal(paidPurchaseCanActivate('paid',payload,now),true);
  assert.equal(paidPurchaseCanActivate('pending',payload,now),false);
  assert.equal(paidPurchaseCanActivate('revoked',payload,now),false);
  assert.equal(paidPurchaseCanActivate('paid',{...payload,status:'unpaid'},now),false);
  assert.equal(paidPurchaseCanActivate('paid',{...payload,periodEnd:'2026-11-04T00:00:00Z'},now),false);
});
const activation={purchaseId:'efd260e1-d5d7-46c8-8585-a105fb112114',password:'Arvore!47'};
test('checkout password setup requires a scoped browser capability, not an email or ID alone',()=>{
  assert.equal(purchaseActivationInput.safeParse({...activation,browserToken:'a'.repeat(72)}).success,true);
  assert.equal(purchaseActivationInput.safeParse(activation).success,false);
  assert.equal(purchaseActivationInput.safeParse({...activation,email:'test@example.com'}).success,false);
  assert.equal(purchaseActivationInput.safeParse({...activation,browserToken:'short'}).success,false);
  assert.equal(purchaseActivationInput.safeParse({...activation,browserToken:'a'.repeat(72),token:'b'.repeat(64)}).success,false);
});
test('email activation accepts Auth capabilities of different lengths while still requiring exact server hash matching',()=>{
  assert.equal(purchaseActivationInput.safeParse({...activation,token:'a'.repeat(54)}).success,true);
  assert.equal(purchaseActivationInput.safeParse({...activation,token:'a'.repeat(64)}).success,true);
  assert.equal(purchaseActivationInput.safeParse({...activation,token:'short'}).success,false);
});
const ready={status:'paid',user_id:'user',invite_token_hash:'invite',activation_expires_at:'2026-12-31T00:00:00Z',paid_payload:{priceId:'pontotech_lifetime',status:'active',periodEnd:'infinity'}};
const now=Date.parse('2026-12-24T00:00:00Z');
test('password setup waits for verified payment and provisioned identity',()=>{
  assert.equal(purchaseReadyForPassword(ready,now),true);
  for(const patch of [{status:'pending'},{status:'revoked'},{status:'activated'},{user_id:null},{invite_token_hash:null},{paid_payload:null},{paid_payload:{status:'unpaid',periodEnd:'infinity'}}])assert.equal(purchaseReadyForPassword({...ready,...patch},now),false);
});
test('expired capability cannot reset an already issued account',()=>{
  assert.equal(purchaseReadyForPassword({...ready,activation_expires_at:'2026-12-24T00:00:00Z'},now),false);
  assert.equal(purchaseReadyForPassword({...ready,activation_expires_at:'invalid'},now),false);
});
