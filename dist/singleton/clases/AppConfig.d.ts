import { Properties } from "../interfaces/appProperties";
export default class AppConfig implements Properties {
    private static instancia;
    appName: string;
    appVersion: string;
    private constructor();
    static obtenerInstancia(): AppConfig;
    displayConfig(): void;
}
//# sourceMappingURL=AppConfig.d.ts.map