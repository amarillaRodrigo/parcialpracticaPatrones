import { INotification } from "../interfaces/Notification";

export class SmsNotification implements INotification{
    enviar(mensaje: string): void {
        console.log(`Enviando mensaje SMS ${mensaje}`);
    }
}