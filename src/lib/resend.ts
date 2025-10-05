import { Resend } from "resend"

if (!process.env.RESEND_API_KEY) {
  throw new Error("RESEND_API_KEY is not set")
}

export const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendOTPEmail(email: string, otp: string, name: string) {
  try {
    const { data, error } = await resend.emails.send({
      from: "Siteversity <noreply@siteversity.com>",
      to: [email],
      subject: "🔐 Your Verification Code - Siteversity",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Verification Code - Siteversity</title>
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center; border-radius: 16px 16px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 32px; font-weight: 700;">🔐 Verification Code</h1>
              <p style="color: #e2e8f0; margin: 12px 0 0 0; font-size: 18px;">Siteversity</p>
            </div>
            
            <div style="background: #ffffff; padding: 40px 30px; border-radius: 0 0 16px 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.1);">
              <h2 style="color: #1a202c; margin-top: 0; font-size: 24px;">Hello ${name}! 👋</h2>
              
              <p style="color: #4a5568; font-size: 16px; margin-bottom: 30px;">
                Your verification code is ready. Enter this code to complete your authentication:
              </p>
              
              <div style="text-align: center; margin: 40px 0;">
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px 40px; border-radius: 12px; font-size: 36px; font-weight: 700; letter-spacing: 8px; display: inline-block; box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);">
                  ${otp}
                </div>
              </div>
              
              <div style="background: #f7fafc; padding: 20px; border-radius: 12px; border-left: 4px solid #667eea; margin: 30px 0;">
                <p style="margin: 0; font-size: 14px; color: #4a5568;">
                  <strong>⏰ Important:</strong><br>
                  • This code expires in 10 minutes<br>
                  • Don't share this code with anyone<br>
                  • If you didn't request this, please ignore this email
                </p>
              </div>
              
              <div style="text-align: center; margin-top: 40px;">
                <p style="color: #718096; font-size: 14px; margin: 0;">
                  Need help? Contact us at <a href="mailto:support@siteversity.com" style="color: #667eea; text-decoration: none;">support@siteversity.com</a>
                </p>
              </div>
            </div>
            
            <div style="text-align: center; padding: 20px; color: #a0aec0; font-size: 12px;">
              © ${new Date().getFullYear()} Siteversity. All rights reserved.
            </div>
          </body>
        </html>
      `,
    })

    if (error) {
      console.error("Resend error:", error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error("Send OTP error:", error)
    return { success: false, error }
  }
}
