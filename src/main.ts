import { calcularSubtotal, calcularIva, calcularTotal } from './calculos';

interface ProductoCarrito {
  nombre: string;
  precio: number;
}

class TicketDeCompra {
  private items: ProductoCarrito[];
  private tasaIva: number;

  constructor(items: ProductoCarrito[], tasaIva: number) {
    this.items = items;
    this.tasaIva = tasaIva;
  }

  private get precios(): number[] {
    return this.items.map(p => p.precio);
  }

  generar(): void {
    const subtotal = calcularSubtotal(this.precios);
    const iva = calcularIva(subtotal, this.tasaIva);
    const total = calcularTotal(subtotal, iva);

    console.log("====== TICKET DE COMPRA ======");
    this.items.forEach(p => {
      console.log(`${p.nombre.padEnd(15)} Q${p.precio.toFixed(2)}`);
    });
    console.log("------------------------------");
    console.log(`Subtotal:       Q${subtotal.toFixed(2)}`);
    console.log(`IVA (${(this.tasaIva * 100).toFixed(0)}%):      Q${iva.toFixed(2)}`);
    console.log(`Total:          Q${total.toFixed(2)}`);
    console.log("==============================");
  }
}

const carrito: ProductoCarrito[] = [
  { nombre: "Producto A", precio: 102.50 },
  { nombre: "Producto B", precio: 45.00 },
  { nombre: "Producto C", precio: 12.99 },
  { nombre: "Producto D", precio: 8.50 },
];

const TASA_IVA = 0.12;

const ticket = new TicketDeCompra(carrito, TASA_IVA);
ticket.generar();
