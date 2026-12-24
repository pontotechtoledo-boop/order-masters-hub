import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PasswordRequirements } from '@/components/password-requirements';
import { newPasswordSchema } from '@/lib/password-guidance';
import { supabase } from '@/integrations/supabase/client';
import { activatePublicPurchase } from '@/utils/public-purchase.functions';

type Credential = { purchaseId: string; browserToken: string } | { purchaseId: string; token: string };

export function PurchasePasswordForm({ credential, onComplete }: { credential: Credential; onComplete?: () => void }) {
  const activate = useServerFn(activatePublicPurchase);
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [message, setMessage] = useState('');
  const [saved, setSaved] = useState(false);
  const mutation = useMutation({
    mutationFn: async (value: string) => {
      const result = await activate({ data: { ...credential, password: value } });
      if ('error' in result) throw new Error(result.error);
      setSaved(true);
      onComplete?.();
      const { error } = await supabase.auth.signInWithPassword({ email: result.email, password: value });
      setPassword('');
      setConfirmation('');
      if (error) {
        setMessage('Sua senha foi salva. Entre com seu e-mail e a senha que acabou de criar.');
        return;
      }
      await navigate({ to: '/dashboard', replace: true });
    },
    onError: (error) => setMessage(error instanceof Error ? error.message : 'Não foi possível concluir. Tente novamente ou recupere a senha.'),
  });
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (mutation.isPending || saved) return;
    setMessage('');
    const validation = newPasswordSchema.safeParse(password);
    if (!validation.success) { setMessage(validation.error.issues.map(issue => issue.message).join('; ')); return; }
    if (password !== confirmation) { setMessage('As senhas precisam ser iguais.'); return; }
    mutation.mutate(password);
  };
  return <div className="max-w-md space-y-4">
    {saved ? <><p role="status">Sua senha foi salva.</p><Button asChild><a href="/auth">Entrar no sistema</a></Button></> : <form onSubmit={submit} className="grid gap-4">
      <p>Crie sua senha aqui para entrar no sistema. Não é necessário esperar pelo e-mail.</p>
      <label className="grid gap-2 text-sm">Senha de acesso<Input required type="password" autoComplete="new-password" minLength={8} maxLength={128} value={password} onChange={event => setPassword(event.target.value)} aria-describedby="purchase-password-rules" disabled={mutation.isPending}/></label>
      <PasswordRequirements password={password} id="purchase-password-rules"/>
      <label className="grid gap-2 text-sm">Confirmar senha<Input required type="password" autoComplete="new-password" minLength={8} maxLength={128} value={confirmation} onChange={event => setConfirmation(event.target.value)} disabled={mutation.isPending}/></label>
      <Button disabled={mutation.isPending}>{mutation.isPending ? 'Salvando e entrando…' : 'Salvar senha e acessar meu sistema'}</Button>
      <p className="text-xs text-muted-foreground">Também enviamos um link por e-mail para concluir o cadastro em outro momento. Se precisar, use “Esqueci minha senha” no login. Não compre novamente.</p>
    </form>}
    {message && <p role="alert" className="text-sm text-destructive">{message}</p>}
    <a href="/auth" className="block text-sm text-primary underline">Já defini minha senha / Recuperar acesso</a>
  </div>;
}