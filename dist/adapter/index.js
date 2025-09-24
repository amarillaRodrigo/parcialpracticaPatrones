"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runAdapterMethod = runAdapterMethod;
const ExternalWheaterApi_1 = require("./clases/ExternalWheaterApi");
const WheaterAdapter_1 = require("./clases/WheaterAdapter");
function ClientCode(service, city) {
    const temperature = service.getTemperature(city);
    console.log(temperature);
}
function runAdapterMethod() {
    console.log("Cliente usando la api externa directamente");
    const externalApi = new ExternalWheaterApi_1.ExternalWheaterApi();
    console.log("Cliente usando la api a traves del adaptador");
    const adapter = new WheaterAdapter_1.WheaterAdapter(externalApi);
    ClientCode(adapter, "Madrid");
}
//# sourceMappingURL=index.js.map