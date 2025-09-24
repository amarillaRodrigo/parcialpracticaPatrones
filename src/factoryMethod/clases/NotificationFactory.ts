import { INotification } from "../interfaces/Notification";

export abstract class NotificationFactory{
    public abstract createNotification():INotification

    public sendNotification(mensaje:string): void{
        const notification = this.createNotification()
        notification.enviar(mensaje)
    }
}

