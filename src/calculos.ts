export function calcularSubtotal(items: number[]): number {
  return items.reduce((acc, precio) => acc + precio, 0);
}

export function calcularIva(subtotal: number, tasa: number): number {
  return subtotal * tasa;
}

export function calcularTotal(subtotal: number, iva: number): number {
  return subtotal + iva;
}
