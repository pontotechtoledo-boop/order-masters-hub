import { useEffect, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { supabase } from '@/integrations/supabase/client';
import { createTrackingLink } from '@/utils/tracking.functions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Copy, Link2, MessageCircle } from 'lucide-react';

export function OrderTrackingPanel({ orderId, phone, client }: { orderId: string; phone?: string; client?: string }) {
  const create = useServerFn(createTrackingLink);
  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  useEffect(() => {
    supabase.from('order_tracking_links').select('token').eq('order_id', orderId).maybeSingle().then(({ data }) => setToken(data?.token ?? ''));
  }, [orderId]);
  const url = token && typeof window !== 'undefined' ? `${window.location.origin}/acompanhar/${token}` : '';
  const digits = (phone ?? '').replace(/\D/g, '');
  const wa = url && digits ? `https://wa.me/${digits.length <= 11 ? '55' + digits : digits}?text=${encodeURIComponent(`Olá${client ? ' ' + client.split(' ')[0] : ''}! Acompanhe o conserto do seu aparelho por este link: ${url}`)}` : '';
  return <section className="space-y-3 border-t pt-4">
    <h3 className="font-bold">Link de acompanhamento</h3>
    <p className="text-sm text-muted-foreground">O cliente vê o aparelho e se a OS está aberta, em andamento ou finalizada.</p>
    {url ? <>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-2"><Input aria-label="Link de acompanhamento" readOnly value={url} /><Button variant="outline" size="icon" title="Copiar link" onClick={async () => { try { await navigator.clipboard.writeText(url); setNote('Link copiado.'); } catch { setNote('Selecione e copie o link acima.'); } }}><Copy /></Button></div>
      {wa && <Button asChild variant="outline"><a href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle />Enviar pelo WhatsApp</a></Button>}
    </> : <Button disabled={busy} variant="outline" onClick={async () => {
      setBusy(true); setNote('');
      try { setToken(await create({ data: { orderId } })); }
      catch (e) { setNote(e instanceof Error ? e.message : 'Não foi possível gerar o link.'); }
      finally { setBusy(false); }
    }}><Link2 />{busy ? 'Gerando…' : 'Gerar link de acompanhamento'}</Button>}
    {note && <p role="status" className="text-sm text-muted-foreground">{note}</p>}
  </section>;
}
