import { NotificationFactory } from "./clases/NotificationFactory";
import { PushFactory } from "./clases/PushFactory";
import { SmsFactory } from "./clases/SmsFactory";
import { EmailFactory } from "./clases/EmailFactory";

function ClientCode(factory: NotificationFactory){
    const notification = factory.createNotification()
    notification.enviar("Hola mundo")
}

export function runFactoryMethod(){
    console.log("App lanzada con email factory");
    ClientCode(new EmailFactory())

    console.log("App lanzada con sms factory");
    ClientCode(new SmsFactory())

    console.log("App lanzada con push factory");
    ClientCode(new PushFactory())
    
}