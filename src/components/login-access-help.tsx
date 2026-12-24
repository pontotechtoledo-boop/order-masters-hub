import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';

export function LoginAccessHelp({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<'recovery' | 'first' | null>(null);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setMessage('');
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(recoveryEmail.trim(), { redirectTo: `${window.location.origin}/reset-password` });
      setMessage(error ? 'Não foi possível enviar agora. Tente novamente em alguns minutos.' : 'Se o e-mail estiver cadastrado, você receberá um link para definir sua senha. Confira também o spam.');
    } catch {
      setMessage('Não foi possível enviar agora. Tente novamente em alguns minutos.');
    } finally {
      setSending(false);
    }
  };
  return <Dialog open={open} onOpenChange={setOpen}>
    <Button type="button" variant="link" className="h-auto p-0 text-xs normal-case" aria-label="Esqueci minha senha" onClick={() => { setChoice(null); setRecoveryEmail(email.trim()); setMessage(''); setOpen(true); }}>Esqueci minha senha</Button>
    <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Ajuda para acessar</DialogTitle>
        <DialogDescription>Escolha a opção que descreve sua situação.</DialogDescription>
      </DialogHeader>
      <div className="grid gap-2">
        <Button type="button" variant={choice === 'recovery' ? 'default' : 'outline'} className="h-auto whitespace-normal py-3" aria-pressed={choice === 'recovery'} onClick={() => { setChoice('recovery'); setMessage(''); }}>Já tenho senha, mas esqueci</Button>
        <Button type="button" variant={choice === 'first' ? 'default' : 'outline'} className="h-auto whitespace-normal py-3" aria-pressed={choice === 'first'} onClick={() => { setChoice('first'); setMessage(''); }}>Primeiro acesso após a compra</Button>
      </div>
      {choice === 'first' && <div className="space-y-3 text-sm">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Após o pagamento confirmado, crie sua senha na própria tela da compra ou pelo botão “Concluir cadastro e criar senha” no e-mail recebido. Confira também o spam.</li>
          <li>Para entrar novamente, acesse serviceproos.app e use o e-mail informado na compra e a senha que você criou.</li>
          <li>Não encontrou o e-mail ou o link expirou? Informe o e-mail da compra abaixo para solicitar um link de recuperação.</li>
        </ol>
        <p className="font-semibold">Não é necessário comprar novamente.</p>
      </div>}
      {choice && <form onSubmit={send} className="grid gap-3">
        <label className="grid gap-2 text-sm font-semibold">{choice === 'first' ? 'E-mail informado na compra' : 'E-mail cadastrado'}<Input type="email" autoComplete="email" required value={recoveryEmail} onChange={event => setRecoveryEmail(event.target.value)} disabled={sending}/></label>
        <Button type="submit" disabled={sending}>{sending ? 'Enviando…' : 'Enviar link para definir senha'}</Button>
        {message && <p role="status" className="text-sm text-muted-foreground">{message}</p>}
      </form>}
      <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Voltar ao login</Button>
    </DialogContent>
  </Dialog>;
}