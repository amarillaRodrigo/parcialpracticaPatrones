export class ExternalWheaterApi {
    public fetchWeather(request: {location:string}): {temperature: number, unit: string}{
        console.log(`Api externa: obteniendo clima para ${request.location}`);
        return {temperature: 20, unit: "C"};
    }
}