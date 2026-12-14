"use strict";
class EmailSender {
    connectSmtpServer() {
        console.log("กำลังเชื่อมต่อ SMTP Server...");
    }
    send(to, text) {
        this.connectSmtpServer();
        console.log("ส่ง Email สำเร็จ!");
        console.log("ผู้รับ: " + to);
        console.log("ข้อความ: " + text);
    }
}
class SmsSender {
    checkPhoneFormat() {
        console.log("กำลังตรวจสอบรูปแบบเบอร์โทรศัพท์...");
    }
    send(to, text) {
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
