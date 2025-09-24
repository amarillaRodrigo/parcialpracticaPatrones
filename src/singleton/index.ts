import AppConfig from "./clases/AppConfig";

function ClientCode(){
    const appConfig = AppConfig.obtenerInstancia();
    const appConfig2 = AppConfig.obtenerInstancia();
    console.log(appConfig === appConfig2);
    appConfig.displayConfig();
}

export function runSingleton(){
    console.log("App lanzada con singleton");
    ClientCode();
}

ClientCode()