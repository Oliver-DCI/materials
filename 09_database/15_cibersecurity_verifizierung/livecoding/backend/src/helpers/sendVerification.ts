import nodemailer from "nodemailer";

// await sendVerificatonCode(email: string, code: string)
export const sendVerificationCode = async (userEmail: string, code: string) => {
  const testAccount = await nodemailer.createTestAccount();
  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  const info = await transporter.sendMail({
    from: "app@example.com",
    to: userEmail,
    subject: "Welcome, hier is your code!",
    text: `Thanks for signing up. ${code}`,
  });
  const infoUrl = nodemailer.getTestMessageUrl(info);
  console.log("Das ist die Link für deine Verifizierung", infoUrl);

  return info;
};
