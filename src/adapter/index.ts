import { IWheaterService } from "./interfaces/IWheaterService";
import { ExternalWheaterApi } from "./clases/ExternalWheaterApi";
import { WheaterAdapter } from "./clases/WheaterAdapter";

function ClientCode(service: IWheaterService, city:string){
    const temperature = service.getTemperature(city)
    console.log(temperature);
    
}

export function runAdapterMethod(){
   
    console.log("Cliente usando la api externa directamente");
    const externalApi = new ExternalWheaterApi()

    console.log("Cliente usando la api a traves del adaptador");
    const adapter = new WheaterAdapter(externalApi)
    ClientCode(adapter, "Madrid")

}
