
import "dotenv/config";
import { SendEmail } from "../Backend/config/email.js";

const TestEmail = async () => {
    try {
        await SendEmail({
            to: process.env.EMAIL_FROM,
            subject: "Swift Email Test",
            html: `
                <h2>Welcome to Swift!</h2>
                <p>Your email service is working successfully.</p>
                <p>We are excited to have you with us!</p>
            `
        });

        console.log("Test email sent successfully!");
    } catch (error) {
        console.log("Test failed:", error.message);
    }
};

TestEmail();

console.log("SMTP HOST:", process.env.SMTP_HOST);
console.log("SMTP PORT:", process.env.SMTP_PORT);
console.log("SMTP USER exists:", !!process.env.SMTP_USER);
console.log("SMTP PASS exists:", !!process.env.SMTP_PASS);
console.log("SMTP PASS length:", process.env.SMTP_PASS?.length);
