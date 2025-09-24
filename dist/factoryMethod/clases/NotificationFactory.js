"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationFactory = void 0;
class NotificationFactory {
    sendNotification(mensaje) {
        const notification = this.createNotification();
        notification.enviar(mensaje);
    }
}
exports.NotificationFactory = NotificationFactory;
//# sourceMappingURL=NotificationFactory.js.map