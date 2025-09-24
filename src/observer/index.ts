import { Postor } from "./clases/Postor";
import { ProductoSubasta } from "./clases/ProductoSubasta";

export function runObserver(){
    
    const producto = new ProductoSubasta(100)
    const postor1 = new Postor("Juan")
    const postor2 = new Postor("Maria")
    const postor3 = new Postor("Pedro")

    producto.registrarObservador(postor1)
    producto.registrarObservador(postor2)
    producto.registrarObservador(postor3)

    console.log(`Precio incial: ${producto.precio}`);

    let aceptada = producto.realizarOferta(150, "Juan")
    console.log(`oferta de 150 por Juan ${aceptada ? "aceptada" : "rechazada"} Precio actual ${producto.precio}. Mejor postor: ${producto.postorActual}`);
    
    aceptada = producto.realizarOferta(120, "Maria")
    console.log(`oferta de 120 por Maria ${aceptada ? "aceptada" : "rechazada"} Precio actual ${producto.precio}. Mejor postor ${producto.postorActual}`);

    aceptada = producto.realizarOferta(150, "Ana");
    console.log(`Oferta 150 por Ana: ${aceptada ? "aceptada" : "rechazada"}. Precio ahora: ${producto.precio}. Mejor postor: ${producto.postorActual}`);
    
}