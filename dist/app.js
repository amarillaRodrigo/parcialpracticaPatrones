"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const factoryMethod_1 = require("./factoryMethod");
const singleton_1 = require("./singleton");
const adapter_1 = require("./adapter");
const observer_1 = require("./observer");
console.log("Factory Method");
(0, factoryMethod_1.runFactoryMethod)();
console.log("Singleton");
(0, singleton_1.runSingleton)();
console.log("Adapter");
(0, adapter_1.runAdapterMethod)();
console.log("Observer");
(0, observer_1.runObserver)();
//# sourceMappingURL=app.js.map