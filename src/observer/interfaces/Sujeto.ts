import { Observador } from "../interfaces/Observador";

export interface Sujeto {
    registrarObservador(obs: Observador): void;
    eliminarObservador(obs: Observador): void;
    notificarObservadores(): void;
}