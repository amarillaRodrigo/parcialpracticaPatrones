import { INotification } from "../interfaces/Notification";
import { EmailNotification } from "./EmailNotification";
import { NotificationFactory } from "./NotificationFactory";

export class EmailFactory extends NotificationFactory{
    public createNotification(): INotification {
        return new EmailNotification();
    }
}