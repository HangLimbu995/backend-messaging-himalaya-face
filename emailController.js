import nodemailer from "nodemailer";
import { z } from "zod";

export const transport = async ({ service, email, pass }) => {
  try {
    if (!service || !email || !pass) {
      throw new Error("Missing required parameters for transporter");
    }

    const transporter = await nodemailer.createTransport({
      service,
      auth: {
        user: email,
        pass,
      },
    });

    return transporter;
  } catch (error) {
    console.error("Error creating transporter: ", error);
    throw error;
  }
};

const newsletterSchema = z.object({
  email: z.string().email(),
});

export const newsletterSubscription = async (req, res) => {
  try {
    const data = req.body;
    const parseResult = newsletterSchema.safeParse({ email: data.email });
    if (!parseResult.success) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email format" });
    }
    const { email } = parseResult.data;
    if (!email) {
      return res
        .status(400)
        .json({ success: false, message: "Email is required" });
    }

    const senderEmail = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_APP_PASS;
    const receiverEmail = process.env.RECEIVER_EMAIL;

    const emailTransporter = await transport({
      service: "gmail",
      email: senderEmail,
      pass,
    });

    await emailTransporter.sendMail({
      from: senderEmail,
      to: receiverEmail,
      subject: `New Newsletter Subscription from ${email}`,
      //   text: `This is a visiter from website enquiring about the service. Please add ${email} to the newsletter subscription list and reply to them appropriately. `,
      html: `    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; padding: 20px; background-color: #f9f9f9;">
      <div style="max-width: 600px; margin: auto; background: #fff; border-radius: 8px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); overflow: hidden;">
        <div style="background-color: #F9CB00; color: #000; padding: 16px 24px; text-align: center; font-size: 20px; font-weight: bold;">
          New Newsletter Subscription
        </div>
        <div style="padding: 24px;">
          <h2 style="margin-top: 0;">Hello Admin,</h2>
          <p>A new visitor has subscribed to your newsletter.</p>
          <p style="font-size: 15px;">
            Please add <strong>${email}</strong> to your mailing list and reply to them appropriately.
          </p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
          <p style="font-size: 13px; color: #777;">
            This message was automatically generated from your website's contact form.
          </p>
        </div>
      </div>
    </div>`,
      //   replyTo: email, // allows you to reply directly to the customer
    });

    res
      .status(200)
      .json({ success: true, message: "Subscription successful!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Subscription failed" });
  }
};

const contactFormSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10),
});

export const contactFormSubmission = async (req, res) => {
  try {
    const data = req.body;
    const parseResult = contactFormSchema.safeParse({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });

    if (!parseResult.success) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid form data" });
    }
    const { email, message, name, subject } = parseResult.data;



    const senderEmail = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_APP_PASS;
    const receiverEmail = process.env.RECEIVER_EMAIL;

    const emailTransporter = await transport({
      service: "gmail",
      email: senderEmail,
      pass,
    });

   await emailTransporter.sendMail({
      from: senderEmail,
      to: receiverEmail,
      subject: `New Contact Message — ${subject}`,
      html: `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;500;700&family=Ultra&display=swap');
      
      body {
        margin: 0;
        padding: 0;
        background-color: #000000;
        color: #AFAFAF;
        font-family: 'Lato', Arial, sans-serif;
      }
      .container {
        max-width: 600px;
        margin: auto;
        background: #111;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      }
      .header {
        background: linear-gradient(90deg, #E2792B, #F9CB00);
        padding: 20px;
        text-align: center;
      }
      .header h1 {
        font-family: 'Ultra', serif;
        font-size: 24px;
        color: #000;
        margin: 0;
      }
      .header p {
        font-size: 13px;
        color: #222;
        margin: 4px 0 0;
      }
      .content {
        padding: 20px;
        background: #000;
      }
      .content h2 {
        font-family: 'Ultra', serif;
        color: #F9CB00;
        font-size: 18px;
        margin-bottom: 8px;
      }
      .details {
        width: 100%;
        border-collapse: collapse;
        font-size: 14px;
      }
      .details td {
        padding: 6px 0;
        vertical-align: top;
      }
      .details td:first-child {
        width: 90px;
        font-weight: bold;
        color: #E2792B;
      }
      .message {
        margin-top: 18px;
        background: #111;
        border: 1px solid #222;
        padding: 14px;
        border-radius: 6px;
        color: #ccc;
        font-size: 14px;
        white-space: pre-line;
      }
      .footer {
        background: #000;
        text-align: center;
        padding: 14px;
        color: #777;
        font-size: 12px;
      }
      a {
        color: #F9CB00;
        text-decoration: none;
      }
      @media (max-width: 600px) {
        .content, .header, .footer {
          padding: 14px;
        }
        .header h1 {
          font-size: 20px;
        }
        .content h2 {
          font-size: 16px;
        }
      }
    </style>
  </head>
  <body>
    <div class="container">
      <!-- Header -->
      <div class="header">
        <h1>New Inquiry — HimalayaFace</h1>
        <p>Contact form message from your website</p>
      </div>

      <!-- Body -->
      <div class="content">
        <h2>Customer Details</h2>
        <table class="details">
          <tr>
            <td>Name:</td>
            <td>${name}</td>
          </tr>
          <tr>
            <td>Email:</td>
            <td><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <td>Subject:</td>
            <td>${subject}</td>
          </tr>
        </table>

        <h2 style="margin-top:20px;">Message</h2>
        <div class="message">
          ${message}
        </div>

        <p style="margin-top:20px; font-size:12px; text-align:center; color:#777;">
          You can reply directly to this email: 
          <a href="mailto:${email}">${email}</a>
        </p>
      </div>

      <!-- Footer -->
      <div class="footer">
        © ${new Date().getFullYear()} HimalayaFace — Crafted for the wild.
      </div>
    </div>
  </body>
  </html>
  `,
    });

    return res.status(200).json({ success: true, message: "Message sent!" });
  } catch (error) {
    console.error("Contact form submission error: ", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to send message" });
  }
};
