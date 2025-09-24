"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductoSubasta = void 0;
class ProductoSubasta {
    precioActual;
    observadores = [];
    mejorPostor;
    constructor(precioInicial) {
        this.precioActual = precioInicial;
    }
    get precio() {
        return this.precioActual;
    }
    get postorActual() {
        return this.mejorPostor;
    }
    set precioNuevo(precio) {
        this.precioActual = precio;
        this.notificarObservadores();
    }
    registrarObservador(obs) {
        this.observadores.push(obs);
    }
    eliminarObservador(obs) {
        this.observadores = this.observadores.filter((observer) => observer !== obs);
    }
    notificarObservadores() {
        this.observadores.forEach((observer) => observer.actualizar(this.precio));
    }
    realizarOferta(monto, postor) {
        if (monto > this.precioActual) {
            this.precioNuevo = monto;
            this.mejorPostor = postor;
            return true;
        }
        return false;
    }
}
exports.ProductoSubasta = ProductoSubasta;
//# sourceMappingURL=ProductoSubasta.js.map