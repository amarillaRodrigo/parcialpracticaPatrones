import { Properties } from "../interfaces/appProperties";

export default class AppConfig implements Properties {
  private static instancia: AppConfig;
  public appName: string;
  public appVersion: string;

  private constructor() {
    this.appName = "App";
    this.appVersion = "1.0.0";
    console.log("Instancia de appConfig creada");
    
  }

  static obtenerInstancia(): AppConfig {
    if (!AppConfig.instancia) {
      AppConfig.instancia = new AppConfig();
    }
    return AppConfig.instancia;
  }

  public displayConfig():void{
    console.log(`App Nombre: ${this.appName}, App version ${this.appVersion}`);
    
  }
}