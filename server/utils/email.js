const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, text) => {
    try {
        let transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.sendMail({
            from: '"Bellaria Support" <' + process.env.EMAIL_USER + '>',
            to: to,
            subject: subject,
            text: text,
        });

        console.log(`[EMAIL SENT] To: ${to} | Subject: ${subject}`);
        return true;
    } catch (error) {
        console.error('[EMAIL ERROR] Sending failed:', error.message);
        // Fallback to console log if real email fails
        console.log(`
        ========================================
        [FALLBACK - EMAIL SIMULATION]
        To: ${to}
        Subject: ${subject}
        Body: ${text}
        ========================================
        `);
        return false;
    }
};

module.exports = { sendEmail };
