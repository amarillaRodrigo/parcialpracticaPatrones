import { INotification } from "../interfaces/Notification";
import { SmsNotification } from "./SMSNotification";
import { NotificationFactory } from "./NotificationFactory";

export class SmsFactory extends NotificationFactory{
    public createNotification(): INotification {
        return new SmsNotification()
    }
}