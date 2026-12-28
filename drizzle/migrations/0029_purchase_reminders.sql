CREATE TABLE public.purchase_reminders (
  purchase_id UUID PRIMARY KEY REFERENCES public.public_subscription_purchases(id) ON DELETE CASCADE,
  sent_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  provider_message_id TEXT,
  status TEXT NOT NULL DEFAULT 'sent',
  detail TEXT
);

GRANT SELECT ON public.purchase_reminders TO authenticated;
GRANT ALL ON public.purchase_reminders TO service_role;

ALTER TABLE public.purchase_reminders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "platform owners can read purchase reminders"
  ON public.purchase_reminders FOR SELECT TO authenticated
  USING ((SELECT public.is_platform_owner()));