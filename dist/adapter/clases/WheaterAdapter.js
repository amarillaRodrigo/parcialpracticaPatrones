"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WheaterAdapter = void 0;
class WheaterAdapter {
    externalApi;
    constructor(externalApi) {
        this.externalApi = externalApi;
    }
    getTemperature(city) {
        console.log("Adaptador: convirtiendo solicitud para la api externa");
        const apiRequest = { location: city };
        const apiResponse = this.externalApi.fetchWeather(apiRequest);
        return `La temperatura es ${apiResponse.temperature}º ${apiResponse.unit}`;
    }
}
exports.WheaterAdapter = WheaterAdapter;
//# sourceMappingURL=WheaterAdapter.js.map