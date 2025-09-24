import { INotification } from "../interfaces/Notification";

export class PushNotification implements INotification{
    enviar(mensaje: string):void {
        console.log(`Enviando mensaje push ${mensaje}`);
        
    }
}