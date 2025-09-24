"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runObserver = runObserver;
const Postor_1 = require("./clases/Postor");
const ProductoSubasta_1 = require("./clases/ProductoSubasta");
function runObserver() {
    const producto = new ProductoSubasta_1.ProductoSubasta(100);
    const postor1 = new Postor_1.Postor("Juan");
    const postor2 = new Postor_1.Postor("Maria");
    const postor3 = new Postor_1.Postor("Pedro");
    producto.registrarObservador(postor1);
    producto.registrarObservador(postor2);
    producto.registrarObservador(postor3);
    console.log(`Precio incial: ${producto.precio}`);
    let aceptada = producto.realizarOferta(150, "Juan");
    console.log(`oferta de 150 por Juan ${aceptada ? "aceptada" : "rechazada"} Precio actual ${producto.precio}. Mejor postor: ${producto.postorActual}`);
    aceptada = producto.realizarOferta(120, "Maria");
    console.log(`oferta de 120 por Maria ${aceptada ? "aceptada" : "rechazada"} Precio actual ${producto.precio}. Mejor postor ${producto.postorActual}`);
    aceptada = producto.realizarOferta(150, "Ana");
    console.log(`Oferta 150 por Ana: ${aceptada ? "aceptada" : "rechazada"}. Precio ahora: ${producto.precio}. Mejor postor: ${producto.postorActual}`);
}
//# sourceMappingURL=index.js.map