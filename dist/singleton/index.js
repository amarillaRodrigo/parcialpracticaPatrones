"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runSingleton = runSingleton;
const AppConfig_1 = __importDefault(require("./clases/AppConfig"));
function ClientCode() {
    const appConfig = AppConfig_1.default.obtenerInstancia();
    const appConfig2 = AppConfig_1.default.obtenerInstancia();
    console.log(appConfig === appConfig2);
    appConfig.displayConfig();
}
function runSingleton() {
    console.log("App lanzada con singleton");
    ClientCode();
}
ClientCode();
//# sourceMappingURL=index.js.map