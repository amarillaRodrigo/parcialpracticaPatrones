import { Sujeto } from "../interfaces/Sujeto";
import { Observador } from "../interfaces/Observador";

export class ProductoSubasta implements Sujeto{

    private precioActual: number;
    private observadores: Observador[] = [];
    private mejorPostor?: string;

    constructor(precioInicial: number){
        this.precioActual = precioInicial
    }

    get precio(): number {
        return this.precioActual
    }

    get postorActual():string | undefined{
        return this.mejorPostor
    }

    set precioNuevo(precio: number){
        this.precioActual = precio;
        this.notificarObservadores();
    }
    registrarObservador(obs: Observador): void {
        this.observadores.push(obs)
    }

    eliminarObservador(obs: Observador): void {
        this.observadores = this.observadores.filter((observer) => observer !== obs)
    }

    notificarObservadores(): void {
        this.observadores.forEach((observer) => observer.actualizar(this.precio))
    }

    realizarOferta(monto: number, postor: string): boolean{
        if (monto > this.precioActual){
            this.precioNuevo = monto;
            this.mejorPostor = postor;
            return true;
        }
        return false;
    }
}