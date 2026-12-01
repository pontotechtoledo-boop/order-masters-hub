ALTER TABLE public.service_orders ADD COLUMN IF NOT EXISTS device_lock_type text NOT NULL DEFAULT 'none';
ALTER TABLE public.service_orders ADD COLUMN IF NOT EXISTS device_lock_value text;
ALTER TABLE public.service_orders DROP CONSTRAINT IF EXISTS service_orders_device_lock_type_check;
ALTER TABLE public.service_orders ADD CONSTRAINT service_orders_device_lock_type_check CHECK (device_lock_type IN ('none','pattern','pin','text','no_power'));

CREATE OR REPLACE FUNCTION public.edit_service_order(_order_id uuid, _changes jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE o public.service_orders%ROWTYPE; s public.sales%ROWTYPE; new_total numeric; new_status public.order_status;
BEGIN
 SELECT so.* INTO o FROM public.service_orders so JOIN public.organization_members m ON m.organization_id=so.organization_id AND m.user_id=auth.uid() AND m.active WHERE so.id=_order_id FOR UPDATE OF so;
 IF NOT FOUND THEN RAISE EXCEPTION 'Ordem não encontrada ou acesso não autorizado'; END IF;
 new_total:=(_changes->>'total')::numeric;
 IF new_total IS NULL OR new_total<0 THEN RAISE EXCEPTION 'Valor da ordem inválido'; END IF;
 new_status:=(_changes->>'status')::public.order_status;
 UPDATE public.devices SET category=_changes->>'category',brand=_changes->>'brand',model=_changes->>'model',serial_number=nullif(_changes->>'serial','') WHERE id=o.device_id AND organization_id=o.organization_id;
 UPDATE public.service_orders SET reported_issue=_changes->>'issue', apparent_issue=nullif(_changes->>'apparent_issue',''), terms=nullif(_changes->>'terms',''), status=new_status, subtotal=new_total+discount, estimated_at=nullif(_changes->>'estimated_at','')::timestamptz, completed_at=CASE WHEN new_status='completed' THEN coalesce(completed_at,now()) ELSE completed_at END,
  device_lock_type=CASE WHEN _changes ? 'lock_type' THEN coalesce(nullif(_changes->>'lock_type',''),'none') ELSE device_lock_type END,
  device_lock_value=CASE WHEN _changes ? 'lock_type' THEN nullif(_changes->>'lock_value','') ELSE device_lock_value END
 WHERE id=o.id RETURNING * INTO o;
 SELECT * INTO s FROM public.sales WHERE service_order_id=o.id AND organization_id=o.organization_id FOR UPDATE;
 IF FOUND THEN
 UPDATE public.sales SET subtotal=new_total+discount,total=new_total WHERE id=s.id;
 PERFORM public.sync_sale_income(o.organization_id,s.id,s.department,new_total,s.payment_method,coalesce(s.notes,'Receita da OS-'||o.order_number));
 END IF;
 RETURN to_jsonb(o);
END; $function$;