CREATE OR REPLACE FUNCTION public.assign_service_order_number() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  -- Serializa a numeração por empresa para que cliques simultâneos não repitam o número.
  PERFORM pg_advisory_xact_lock(hashtextextended('service_order_number:' || NEW.organization_id::text, 0));
  SELECT coalesce(max(o.order_number), 0) + 1 INTO NEW.order_number
    FROM public.service_orders o WHERE o.organization_id = NEW.organization_id;
  RETURN NEW;
END; $$;
REVOKE ALL ON FUNCTION public.assign_service_order_number() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER service_orders_assign_number BEFORE INSERT ON public.service_orders
  FOR EACH ROW EXECUTE FUNCTION public.assign_service_order_number();

CREATE UNIQUE INDEX service_orders_org_number_key ON public.service_orders (organization_id, order_number);