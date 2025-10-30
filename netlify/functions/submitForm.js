exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    }
  }

  try {
    const params = new URLSearchParams(event.body)
    const formData = {}
    
    for (const [key, value] of params.entries()) {
      formData[key] = value
    }

    const timestamp = new Date().toISOString()
    
    const submissionData = {
      ...formData,
      timestamp,
      source: 'S2P Beta Signup',
    }

    console.log('Form submission received:', JSON.stringify(submissionData, null, 2))

    if (process.env.SEND_EMAILS === 'true') {
      let nodemailer
      try {
        nodemailer = require('nodemailer')
      } catch (error) {
        console.warn('nodemailer not installed, skipping email sending')
        return {
          statusCode: 200,
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: 'Form submitted successfully (email disabled)',
            data: submissionData,
          }),
        }
      }
      
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.sendgrid.net',
        port: parseInt(process.env.SMTP_PORT || '587', 10),
        secure: false,
        auth: {
          user: process.env.SMTP_USER || 'apikey',
          pass: process.env.SMTP_PASS,
        },
      })

      const confirmationEmail = {
        from: process.env.FROM_EMAIL || 'noreply@s2p.co.za',
        to: formData.email,
        subject: 'Welcome to S2P Beta Program!',
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #2E7D32 0%, #388E3C 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f5f5f5; padding: 30px; }
              .button { display: inline-block; background: #2E7D32; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
              .footer { background: #333; color: white; padding: 20px; text-align: center; font-size: 12px; border-radius: 0 0 8px 8px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Welcome to S2P!</h1>
                <p>Software2People</p>
              </div>
              <div class="content">
                <h2>Thank you for joining our beta program, ${formData.fullName}!</h2>
                <p>We're excited to have you on board. S2P is designed to help businesses like yours navigate compliance with ease.</p>
                
                <p><strong>What happens next?</strong></p>
                <ul>
                  <li>Our team will review your application within 48 hours</li>
                  <li>You'll receive personalized compliance insights for your ${formData.businessType} business</li>
                  <li>We'll set up your account and send you login credentials</li>
                  <li>You'll get early access to all S2P features</li>
                </ul>

                <p><strong>Your submission details:</strong></p>
                <ul>
                  <li>Business: ${formData.businessName}</li>
                  <li>Type: ${formData.businessType}</li>
                  <li>Province: ${formData.province}</li>
                  <li>Language: ${formData.language}</li>
                </ul>

                <p>If you have any questions, feel free to reply to this email. We're here to help!</p>
                
                <p style="margin-top: 30px;"><em>Elevate and Celebrate.</em></p>
              </div>
              <div class="footer">
                <p>&copy; ${new Date().getFullYear()} S2P (Software2People). All rights reserved.</p>
                <p>Compliance should open doors, not close them.</p>
              </div>
            </div>
          </body>
          </html>
        `,
        text: `
Welcome to S2P Beta Program!

Thank you for joining, ${formData.fullName}!

We're excited to have you on board. S2P is designed to help businesses like yours navigate compliance with ease.

What happens next?
- Our team will review your application within 48 hours
- You'll receive personalized compliance insights for your ${formData.businessType} business
- We'll set up your account and send you login credentials
- You'll get early access to all S2P features

Your submission details:
- Business: ${formData.businessName}
- Type: ${formData.businessType}
- Province: ${formData.province}
- Language: ${formData.language}

If you have any questions, feel free to reply to this email. We're here to help!

Elevate and Celebrate.

© ${new Date().getFullYear()} S2P (Software2People). All rights reserved.
        `,
      }

      const notificationEmail = {
        from: process.env.FROM_EMAIL || 'noreply@s2p.co.za',
        to: process.env.NOTIFICATION_EMAIL || 'team@s2p.co.za',
        subject: `New S2P Beta Signup: ${formData.fullName}`,
        html: `
          <h2>New Beta Signup Received</h2>
          <h3>Personal Information</h3>
          <ul>
            <li><strong>Name:</strong> ${formData.fullName}</li>
            <li><strong>Email:</strong> ${formData.email}</li>
            <li><strong>Phone:</strong> ${formData.phone || 'Not provided'}</li>
            <li><strong>Language:</strong> ${formData.language}</li>
            <li><strong>Province:</strong> ${formData.province}</li>
          </ul>
          
          <h3>Business Information</h3>
          <ul>
            <li><strong>Business Name:</strong> ${formData.businessName}</li>
            <li><strong>Business Type:</strong> ${formData.businessType}</li>
            <li><strong>Employees:</strong> ${formData.employees}</li>
            <li><strong>Compliance Status:</strong> ${formData.complianceStatus}</li>
            <li><strong>Current Tracking Method:</strong> ${formData.trackingMethod || 'Not specified'}</li>
          </ul>
          
          <h3>Compliance Focus</h3>
          <p>${formData.complianceFocus || 'Not specified'}</p>
          
          <h3>Assistance Level</h3>
          <p>${formData.assistanceLevel}</p>
          
          <p><em>Submitted: ${timestamp}</em></p>
        `,
      }

      await transporter.sendMail(confirmationEmail)
      await transporter.sendMail(notificationEmail)
      
      console.log('Emails sent successfully')
    }

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: 'Form submitted successfully',
        data: submissionData,
      }),
    }
  } catch (error) {
    console.error('Error processing form submission:', error)
    
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'Failed to process form submission',
        message: error.message,
      }),
    }
  }
}
