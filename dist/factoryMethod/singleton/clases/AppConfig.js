"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class AppConfig {
    static instancia;
    appName;
    appVersion;
    constructor() {
        this.appName = "App";
        this.appVersion = "1.0.0";
        console.log("Instancia de appConfig creada");
    }
    static obtenerInstancia() {
        if (!AppConfig.instancia) {
            AppConfig.instancia = new AppConfig();
        }
        return AppConfig.instancia;
    }
    displayConfig() {
        console.log(`App Nombre: ${this.appName}, App version ${this.appVersion}`);
    }
}
exports.default = AppConfig;
//# sourceMappingURL=AppConfig.js.map