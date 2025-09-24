import { INotification } from "../interfaces/Notification";
export declare abstract class NotificationFactory {
    abstract createNotification(): INotification;
    sendNotification(mensaje: string): void;
}
//# sourceMappingURL=NotificationFactory.d.ts.map