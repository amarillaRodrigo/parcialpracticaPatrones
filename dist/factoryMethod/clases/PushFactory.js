"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PushFactory = void 0;
const NotificationFactory_1 = require("./NotificationFactory");
const PushNotification_1 = require("./PushNotification");
class PushFactory extends NotificationFactory_1.NotificationFactory {
    createNotification() {
        return new PushNotification_1.PushNotification();
    }
}
exports.PushFactory = PushFactory;
//# sourceMappingURL=PushFactory.js.map