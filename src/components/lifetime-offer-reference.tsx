import { formatPlanPrice, isDecemberOffer, lifetimeDecemberSaving, lifetimeNormalPrice } from '@/lib/subscriptions';

export function LifetimeOfferReference() {
  if (!isDecemberOffer()) return null;
  return <div className="mt-3 space-y-1 text-sm">
    <p>Preço normal previsto: <span className="font-semibold">{formatPlanPrice(lifetimeNormalPrice)}</span></p>
    <p className="font-semibold">Economize {formatPlanPrice(lifetimeDecemberSaving)} na condição de dezembro.</p>
  </div>;
}