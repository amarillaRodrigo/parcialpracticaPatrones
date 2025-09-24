import { IWheaterService } from "../interfaces/IWheaterService";
import { ExternalWheaterApi } from "./ExternalWheaterApi";
export declare class WheaterAdapter implements IWheaterService {
    private externalApi;
    constructor(externalApi: ExternalWheaterApi);
    getTemperature(city: string): string;
}
//# sourceMappingURL=WheaterAdapter.d.ts.map