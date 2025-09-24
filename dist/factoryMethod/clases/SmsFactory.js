"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmsFactory = void 0;
const SMSNotification_1 = require("./SMSNotification");
const NotificationFactory_1 = require("./NotificationFactory");
class SmsFactory extends NotificationFactory_1.NotificationFactory {
    createNotification() {
        return new SMSNotification_1.SmsNotification();
    }
}
exports.SmsFactory = SmsFactory;
//# sourceMappingURL=SmsFactory.js.map