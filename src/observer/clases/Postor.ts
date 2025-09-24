import { Observador } from "../interfaces/Observador"

export class Postor implements Observador{
    private nombre: string

    constructor(nombre: string){
        this.nombre = nombre
    }

    actualizar(nuevoPrecio: number): void {
        console.log(`[${this.nombre}] fue notificado. Nuevo precio ${nuevoPrecio}`);
        
    }
}