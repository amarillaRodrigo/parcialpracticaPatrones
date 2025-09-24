"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Postor = void 0;
class Postor {
    nombre;
    constructor(nombre) {
        this.nombre = nombre;
    }
    actualizar(nuevoPrecio) {
        console.log(`[${this.nombre}] fue notificado. Nuevo precio ${nuevoPrecio}`);
    }
}
exports.Postor = Postor;
//# sourceMappingURL=Postor.js.map