import { INotification } from "../interfaces/Notification";
import { NotificationFactory } from "./NotificationFactory";
import { PushNotification } from "./PushNotification";

export class PushFactory extends NotificationFactory{
    public createNotification(): INotification {
        return new PushNotification()
    }
}