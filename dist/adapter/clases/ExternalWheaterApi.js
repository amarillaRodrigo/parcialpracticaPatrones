"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExternalWheaterApi = void 0;
class ExternalWheaterApi {
    fetchWeather(request) {
        console.log(`Api externa: obteniendo clima para ${request.location}`);
        return { temperature: 20, unit: "C" };
    }
}
exports.ExternalWheaterApi = ExternalWheaterApi;
//# sourceMappingURL=ExternalWheaterApi.js.map