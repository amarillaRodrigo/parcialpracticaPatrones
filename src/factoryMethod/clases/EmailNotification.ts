import { INotification } from "../interfaces/Notification";

export class EmailNotification implements INotification{
    enviar(mensaje: string):void{
        console.log(`Enviando email ${mensaje}`);
        
    }
}
