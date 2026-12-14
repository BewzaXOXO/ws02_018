interface IMessageSender {
    send(to: string, text: string): void;
}

class EmailSender implements IMessageSender {

    private connectSmtpServer(): void {
        console.log("กำลังเชื่อมต่อ SMTP Server...");
    }

    send(to: string, text: string): void {
        this.connectSmtpServer();

        console.log("ส่ง Email สำเร็จ!");
        console.log("ผู้รับ: " + to);
        console.log("ข้อความ: " + text);
    }
}

class SmsSender implements IMessageSender {

    private checkPhoneFormat(): void {
        console.log("กำลังตรวจสอบรูปแบบเบอร์โทรศัพท์...");
    }

    send(to: string, text: string): void {
        this.checkPhoneFormat();

        console.log("ส่ง SMS สำเร็จ!");
        console.log("เบอร์โทรศัพท์: " + to);
        console.log("ข้อความ: " + text);
    }
}

const email = new EmailSender();
email.send("test@gmail.com", "สวัสดี นี่คือ Email");

console.log("----------------------");

const sms = new SmsSender();
sms.send("0812345678", "สวัสดี นี่คือ SMS");