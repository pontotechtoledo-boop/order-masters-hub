CREATE TABLE public.order_tracking_links (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES public.organizations(id), order_id uuid NOT NULL UNIQUE REFERENCES public.service_orders(id), token text NOT NULL UNIQUE DEFAULT encode(gen_random_bytes(32),'hex'), created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.order_tracking_links TO authenticated;
GRANT ALL ON public.order_tracking_links TO service_role;
ALTER TABLE public.order_tracking_links ENABLE ROW LEVEL SECURITY;
CREATE INDEX order_tracking_links_org_idx ON public.order_tracking_links(organization_id);
CREATE POLICY order_tracking_links_members_read ON public.order_tracking_links FOR SELECT TO authenticated USING (public.is_org_member(organization_id));
CREATE FUNCTION public.create_order_tracking_link(_order_id uuid) RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE o public.service_orders; t text;
BEGIN
 SELECT * INTO o FROM public.service_orders WHERE id=_order_id;
 IF NOT FOUND OR NOT public.is_org_member(o.organization_id) THEN RAISE EXCEPTION 'Ordem não encontrada'; END IF;
 IF NOT public.organization_has_write_access(o.organization_id) THEN RAISE EXCEPTION 'Assinatura inativa'; END IF;
 INSERT INTO public.order_tracking_links(organization_id,order_id) VALUES(o.organization_id,o.id) ON CONFLICT (order_id) DO NOTHING;
 SELECT token INTO t FROM public.order_tracking_links WHERE order_id=o.id;
 RETURN t;
END; $$;
REVOKE ALL ON FUNCTION public.create_order_tracking_link(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.create_order_tracking_link(uuid) TO authenticated;
CREATE FUNCTION public.read_order_tracking(_token text) RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE l public.order_tracking_links; o public.service_orders; company text; equipment text; stage text;
BEGIN
 IF _token IS NULL OR _token !~ '^[a-f0-9]{64}$' THEN RAISE EXCEPTION 'Link inválido'; END IF;
 SELECT * INTO l FROM public.order_tracking_links WHERE token=_token;
 IF NOT FOUND THEN RAISE EXCEPTION 'Acompanhamento indisponível'; END IF;
 SELECT * INTO o FROM public.service_orders WHERE id=l.order_id;
 SELECT name INTO company FROM public.organizations WHERE id=o.organization_id;
 SELECT concat_ws(' ',nullif(category,''),nullif(brand,''),nullif(model,'')) INTO equipment FROM public.devices WHERE id=o.device_id;
 stage := CASE WHEN o.status IN ('received','triage') THEN 'open'
   WHEN o.status IN ('ready','completed','delivered') THEN 'done'
   WHEN o.status IN ('cancelled','no_repair') THEN 'closed'
   ELSE 'progress' END;
 RETURN jsonb_build_object('company',company,'number',o.order_number,'device',coalesce(equipment,''),'stage',stage,'status',o.status,'createdAt',o.created_at,'updatedAt',o.updated_at,'completedAt',coalesce(o.completed_at,o.delivered_at));
END; $$;
REVOKE ALL ON FUNCTION public.read_order_tracking(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.read_order_tracking(text) TO anon,authenticated;