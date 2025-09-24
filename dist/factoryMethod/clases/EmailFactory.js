"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailFactory = void 0;
const EmailNotification_1 = require("./EmailNotification");
const NotificationFactory_1 = require("./NotificationFactory");
class EmailFactory extends NotificationFactory_1.NotificationFactory {
    createNotification() {
        return new EmailNotification_1.EmailNotification();
    }
}
exports.EmailFactory = EmailFactory;
//# sourceMappingURL=EmailFactory.js.map