// mailer.js - sends email through Brevo's HTTPS API
// (Render's free plan blocks normal SMTP ports, but HTTPS works.)
const API_KEY = process.env.BREVO_API_KEY;
const FROM_EMAIL = process.env.MAIL_FROM;
const FROM_NAME = process.env.MAIL_FROM_NAME || "BAXONN BANK";

function emailEnabled() {
  return Boolean(API_KEY && FROM_EMAIL);
}

async function sendCodeEmail(to, name, code) {
  const text =
    "Hello " + name + ",\n\n" +
    "Your BAXONN BANK activation code is: " + code + "\n\n" +
    "It expires in a few minutes. If you did not request it, you can ignore this email.\n\n" +
    "BAXONN BANK is a practice project. No real money is involved.";

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "accept": "application/json", "content-type": "application/json", "api-key": API_KEY },
    body: JSON.stringify({
      sender: { name: FROM_NAME, email: FROM_EMAIL },
      to: [{ email: to, name: name }],
      subject: "Your BAXONN BANK activation code",
      textContent: text
    }),
    signal: AbortSignal.timeout(10000)
  });
  if (!res.ok) throw new Error("Email failed with status " + res.status);
}

module.exports = { emailEnabled, sendCodeEmail };