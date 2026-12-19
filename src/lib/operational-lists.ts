export const INITIAL_LIST_LIMIT = 5;

export function initialList<T>(items: T[], filtered: boolean): T[] {
  return filtered ? items : items.slice(0, INITIAL_LIST_LIMIT);
}

export function matchesCustomerSearch(query: string, name: string, document = ""): boolean {
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const text = normalize(query);
  if (!text) return true;
  const digits = query.replace(/\D/g, "");
  return normalize(name).includes(text) || (/^[\d.\-/\s]+$/.test(query) && !!digits && document.replace(/\D/g, "").includes(digits));
}

export function matchesOrderSearch(query: string, number: string, name: string, document: string): boolean {
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const text = normalize(query);
  if (!text) return true;
  if (/^(?:os\s*[-#]?\s*|#)?\d+$/i.test(text)) {
    const digits = text.replace(/\D/g, "");
    if (/^(?:os|#)/i.test(text)) return Number(number.replace(/\D/g, "")) === Number(digits);
    return Number(number.replace(/\D/g, "")) === Number(digits) || document.replace(/\D/g, "").includes(digits);
  }
  const digits = text.replace(/\D/g, "");
  return normalize(name).includes(text) || normalize(number).includes(text) || (digits.length >= 3 && document.replace(/\D/g, "").includes(digits));
}

export const warrantyNumber = (orderNumber: string | number) => String(orderNumber).replace(/^OS-/, "");

export function warrantyOrderSelection(fixedOrderId: string | undefined, selectedOrderId: string) {
  return { locked: Boolean(fixedOrderId), orderId: fixedOrderId ?? selectedOrderId };
}
// Coluna da Bancada para cada situação da OS. Segue os mesmos marcos do acompanhamento público
// (read_order_tracking): nenhuma OS ativa pode sumir da Bancada por estar em uma situação intermediária.
export type WorkbenchColumn = "Aberta" | "Em processo" | "Finalizada";
export function workbenchColumn(stage: string): WorkbenchColumn | null {
  if (stage === "Aberta" || stage === "Triagem") return "Aberta";
  if (stage === "Finalizada" || stage === "Pronta para retirada" || stage === "Entregue") return "Finalizada";
  if (stage === "Cancelada" || stage === "Sem reparo") return null;
  return "Em processo";
}
