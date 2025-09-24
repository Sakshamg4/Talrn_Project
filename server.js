import express from 'express'
import nodemailer from 'nodemailer'

const app = express()
const PORT = process.env.PORT || 5174

app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

app.post('/api/send-email', async (req, res) => {
  try {
    const { to, subject, text, html } = req.body || {}
    if (!to || !subject || (!text && !html)) {
      return res.status(400).json({ error: 'Missing fields: to, subject, text/html required' })
    }

    // Configure transporter
    let transporter
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })
    } else {
      // Fallback to Ethereal in dev if no SMTP creds provided
      const testAccount = await nodemailer.createTestAccount()
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      })
    }

    const info = await transporter.sendMail({
      from: process.env.FROM_EMAIL || 'no-reply@talrn.local',
      to,
      subject,
      text,
      html,
    })

    const previewUrl = nodemailer.getTestMessageUrl?.(info)
    res.json({ ok: true, messageId: info.messageId, previewUrl })
  } catch (err) {
    console.error('send-email error', err)
    res.status(500).json({ error: 'Failed to send email' })
  }
})

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})


