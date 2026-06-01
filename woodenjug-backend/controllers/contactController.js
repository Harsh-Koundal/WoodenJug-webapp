import Contact from "../models/Contact.js";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
    },
});

export const contactMail = async (req, res) => {
    try {
        const {inquiryType, name, email, phone, company, subject, message} = req.body;

        if(!inquiryType || !name || !email || !subject || !message){
            return res.status(400).json({message:"required fileds are empty inquiryType, name, email, subject, message"});
        }

        await Contact.create({
            inquiryType,
            name,
            email,
            phone,
            company,
            subject,
            message,
        });

        const adminMail = {
            from: `"Wooden Jug - Inquiry" <${process.env.MAIL_USER}>`,
            to: process.env.ADMIN_MAIL,
            subject: `${subject} | Inquiry: ${inquiryType}`,
            html: `
                <h2>New Inquiry Received</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone || "Not Provided"}</p>
                <p><strong>Company:</strong> ${company || "Not Provided"}</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <p><strong>Inquiry Type:</strong> ${inquiryType}</p>
                <p><strong>Message:</strong><br>${message}</p>
            `
        };

        await transporter.sendMail(adminMail);

        const userMail={
            from: `"Wooden Jug Support" <${process.env.MAIL_USER}>`,
            to: email,
            subject: "We received your inquiry",
            html: `
                <h3>Hello ${name},</h3>
                <p>Thank you for contacting Wooden Jug. We have received your inquiry and will respond soon.</p>
                <p><b>Subject:</b> ${subject}</p>
                <p><b>Inquiry Type:</b> ${inquiryType}</p>
                <p>Regards,<br>Wooden Jug Team</p>
            `
        };

        await transporter.sendMail(userMail);

        return res.status(200).json({message:"Message SentSuccessfully"});

    }catch(err){
        console.error("Error:",err);
        res.status(500).json({message:"Failed to send message"});
    }
}