import { IWheaterService } from "../interfaces/IWheaterService";
import { ExternalWheaterApi } from "./ExternalWheaterApi";

export class WheaterAdapter implements IWheaterService{
    private externalApi: ExternalWheaterApi

    constructor(externalApi: ExternalWheaterApi){
        this.externalApi = externalApi
    }

    getTemperature(city: string): string {
        console.log("Adaptador: convirtiendo solicitud para la api externa");
        const apiRequest= {location: city};
        const apiResponse = this.externalApi.fetchWeather(apiRequest);
    
    
    return `La temperatura es ${apiResponse.temperature}º ${apiResponse.unit}`

    }

}