import { runFactoryMethod } from "./factoryMethod";
import { runSingleton } from "./singleton";
import { runAdapterMethod } from "./adapter";
import { runObserver } from "./observer";

console.log("Factory Method");

runFactoryMethod()

console.log("Singleton");
runSingleton()

console.log("Adapter");
runAdapterMethod()

console.log("Observer");
runObserver()
