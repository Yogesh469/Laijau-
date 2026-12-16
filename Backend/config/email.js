
import "dotenv/config";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

export const SendEmail = async ({ to, subject, html }) => {
    try {
        const response = await transporter.sendMail({
            from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM}>`,
            to,
            subject,
            html
        });

        console.log("Email sent successfully:", response.messageId);
        return response;

    } catch (error) {
        console.error("Email sending failed:", error);
        throw error;
    }
};

export default transporter;
