import nodemailer from "nodemailer";

export const sendVerificationEmail = async (email: string, code: string) => {
  // ## 1. Test-Account und Transporter generieren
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

  // ### 2. Versandvorgang ausführen
  const info = await transporter.sendMail({
    from: '"My App" <noreply@example.com>',
    to: email,
    subject: "Dein Bestätigungscode",
    text: `Dein Code: ${code}`,
    html: `<b>Dein Code: ${code}</b>`, // HTML sieht in E-Mails schöner aus
  });

  // ### 3. Log für die Ethereal-Vorschau
  const previewUrl = nodemailer.getTestMessageUrl(info);
  console.log("📬 Email gesendet! Vorschau hier: ", previewUrl);

  return info;
};
