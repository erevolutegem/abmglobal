import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { google } from "googleapis";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, email, phone, message, service } = body;

        // 1. Send Email
        if (process.env.SMTP_USER && process.env.SMTP_PASS) {
            const transporter = nodemailer.createTransport({
                host: "smtp.gmail.com", // Adjust as needed
                port: 587,
                secure: false,
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
                },
            });

            await transporter.sendMail({
                from: `"ABM Global Engineering" <${process.env.SMTP_USER}>`,
                to: process.env.NOTIFY_EMAIL || process.env.SMTP_USER,
                subject: `New Lead: ${name} - ${service}`,
                html: `
            <h3>New Contact Form Submission</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Service Interest:</strong> ${service}</p>
            <p><strong>Message:</strong><br/>${message}</p>
          `,
            });
        } else {
            console.log("Mock Email Sent:", { name, email, phone, service, message });
        }

        // 2. Append to Google Sheets
        if (process.env.GOOGLE_SHEETS_ID && process.env.GOOGLE_CLIENT_EMAIL && process.env.GOOGLE_PRIVATE_KEY) {
            const auth = new google.auth.GoogleAuth({
                credentials: {
                    client_email: process.env.GOOGLE_CLIENT_EMAIL,
                    private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
                },
                scopes: ['https://www.googleapis.com/auth/spreadsheets'],
            });

            const sheets = google.sheets({ version: 'v4', auth });

            await sheets.spreadsheets.values.append({
                spreadsheetId: process.env.GOOGLE_SHEETS_ID,
                range: 'Sheet1!A:F',
                valueInputOption: 'USER_ENTERED',
                requestBody: {
                    values: [
                        [new Date().toISOString(), name, email, phone, service, message]
                    ]
                }
            });
        } else {
            console.log("Mock Sheet Append:", { name, email, phone, service, message });
        }

        return NextResponse.json({ success: true, message: "Sent successfully" });
    } catch (error) {
        console.error("Contact API Error:", error);
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}
