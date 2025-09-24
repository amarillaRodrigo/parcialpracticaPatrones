"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runFactoryMethod = runFactoryMethod;
const PushFactory_1 = require("./clases/PushFactory");
const SmsFactory_1 = require("./clases/SmsFactory");
const EmailFactory_1 = require("./clases/EmailFactory");
function ClientCode(factory) {
    const notification = factory.createNotification();
    notification.enviar("Hola mundo");
}
function runFactoryMethod() {
    console.log("App lanzada con email factory");
    ClientCode(new EmailFactory_1.EmailFactory());
    console.log("App lanzada con sms factory");
    ClientCode(new SmsFactory_1.SmsFactory());
    console.log("App lanzada con push factory");
    ClientCode(new PushFactory_1.PushFactory());
}
//# sourceMappingURL=index.js.map