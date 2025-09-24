import { Sujeto } from "../interfaces/Sujeto";
import { Observador } from "../interfaces/Observador";
export declare class ProductoSubasta implements Sujeto {
    private precioActual;
    private observadores;
    private mejorPostor?;
    constructor(precioInicial: number);
    get precio(): number;
    get postorActual(): string | undefined;
    set precioNuevo(precio: number);
    registrarObservador(obs: Observador): void;
    eliminarObservador(obs: Observador): void;
    notificarObservadores(): void;
    realizarOferta(monto: number, postor: string): boolean;
}
//# sourceMappingURL=ProductoSubasta.d.ts.map