import nodemailer from "nodemailer";

export async function POST(req) {
   try {
    const data = await req.json();

    console.log("New contact form submission");
    console.log(data);

    const { name, email, subject, summary } = data;

    // transporter setup
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // you receive
      replyTo:email,
      subject: `New Contact: ${subject}`,
      html: `
        <h3>New Contact Message</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b> ${summary}</p>
      `,
    };
    console.log("EMAIL_USER:", process.env.EMAIL_USER);
  console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "Found" : "Missing");
  console.log("Starting email send...");

    await transporter.sendMail(mailOptions);

    return Response.json({ message: "Success" }, { status: 200 });

  } catch (error) {
    console.error(error);
    return Response.json({ message: "Error" }, { status: 500 });
  }
}