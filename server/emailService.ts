/**
 * Brevo Email Service
 * Handles all email sending through Brevo API
 */

import * as brevo from '@getbrevo/brevo';

// Initialize Brevo API client
const apiInstance = new brevo.TransactionalEmailsApi();
apiInstance.setApiKey(
  brevo.TransactionalEmailsApiApiKeys.apiKey,
  process.env.BREVO_API_KEY || ''
);

const FROM_EMAIL = process.env.BREVO_FROM_EMAIL || 'noreply@schrool.com';
const FROM_NAME = process.env.BREVO_FROM_NAME || 'Schrool';

export interface SendEmailParams {
  to: string;
  toName?: string;
  subject: string;
  htmlContent: string;
  textContent?: string;
}

/**
 * Send email via Brevo
 */
export async function sendEmail(params: SendEmailParams): Promise<{ success: boolean; error?: string; messageId?: string }> {
  try {
    const sendSmtpEmail = new brevo.SendSmtpEmail();
    
    sendSmtpEmail.sender = { 
      name: FROM_NAME, 
      email: FROM_EMAIL 
    };
    
    sendSmtpEmail.to = [{ 
      email: params.to, 
      name: params.toName || params.to 
    }];
    
    sendSmtpEmail.subject = params.subject;
    sendSmtpEmail.htmlContent = params.htmlContent;
    
    if (params.textContent) {
      sendSmtpEmail.textContent = params.textContent;
    }

    const result = await apiInstance.sendTransacEmail(sendSmtpEmail);
    
    console.log(`✅ Email sent to ${params.to}: ${params.subject}`);
    console.log(`   Message ID: ${result.body.messageId}`);
    
    return { 
      success: true, 
      messageId: result.body.messageId 
    };
  } catch (error: any) {
    console.error(`❌ Failed to send email to ${params.to}:`, error);
    return { 
      success: false, 
      error: error.message || 'Unknown error' 
    };
  }
}

/**
 * Send magic link email to user
 */
export async function sendMagicLinkEmail(params: {
  email: string;
  name: string;
  token: string;
  userType: 'student' | 'parent';
}): Promise<{ success: boolean; error?: string }> {
  const { email, name, token, userType } = params;
  
  // Construct magic link URL
  const magicLinkUrl = `${process.env.VITE_APP_URL || 'https://schroolapp-athkxnrz.manus.space'}/auth/magic?token=${token}`;
  
  const subject = `Welcome to SCHROOL - Your Login Link`;
  
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to SCHROOL</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 32px; font-weight: bold;">SCHROOL</h1>
              <p style="color: #ffffff; margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">Your Learning Platform</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="color: #333333; margin: 0 0 20px 0; font-size: 24px;">Welcome, ${name}! 🎉</h2>
              
              <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                Your enrollment is complete! Click the button below to access your ${userType === 'student' ? 'student' : 'parent'} dashboard.
              </p>
              
              <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 30px 0;">
                This magic link will log you in automatically - no password needed!
              </p>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="${magicLinkUrl}" style="display: inline-block; padding: 16px 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                      Access My Dashboard →
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="color: #999999; font-size: 14px; line-height: 1.6; margin: 30px 0 0 0; padding-top: 20px; border-top: 1px solid #eeeeee;">
                <strong>Note:</strong> This link expires in 24 hours for security. If you didn't request this, please ignore this email.
              </p>
              
              <p style="color: #999999; font-size: 14px; line-height: 1.6; margin: 20px 0 0 0;">
                If the button doesn't work, copy and paste this link into your browser:<br>
                <a href="${magicLinkUrl}" style="color: #667eea; word-break: break-all;">${magicLinkUrl}</a>
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #eeeeee;">
              <p style="color: #999999; font-size: 14px; margin: 0 0 10px 0;">
                Need help? Contact us at <a href="mailto:support@schrool.com" style="color: #667eea; text-decoration: none;">support@schrool.com</a>
              </p>
              <p style="color: #cccccc; font-size: 12px; margin: 0;">
                © ${new Date().getFullYear()} SCHROOL. All rights reserved.
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
  
  const textContent = `
Welcome to SCHROOL, ${name}!

Your enrollment is complete! Click the link below to access your ${userType === 'student' ? 'student' : 'parent'} dashboard:

${magicLinkUrl}

This magic link will log you in automatically - no password needed!

Note: This link expires in 24 hours for security. If you didn't request this, please ignore this email.

Need help? Contact us at support@schrool.com

© ${new Date().getFullYear()} SCHROOL. All rights reserved.
  `;
  
  return sendEmail({
    to: email,
    toName: name,
    subject,
    htmlContent,
    textContent,
  });
}

/**
 * Send welcome email after enrollment
 */
export async function sendWelcomeEmail(params: {
  email: string;
  name: string;
  tier: 'standard' | 'elite';
  courseName: string;
}): Promise<{ success: boolean; error?: string }> {
  const { email, name, tier, courseName } = params;
  
  const subject = `Welcome to SCHROOL ${tier === 'elite' ? 'Elite' : 'Standard'} Program!`;
  
  const isElite = tier === 'elite';
  
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to SCHROOL</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: ${isElite ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}; padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 32px; font-weight: bold;">Welcome to SCHROOL ${isElite ? 'Elite' : 'Standard'}!</h1>
              <p style="color: #ffffff; margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">Let's start your learning journey</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="color: #333333; margin: 0 0 20px 0; font-size: 24px;">Hi ${name}! 🎉</h2>
              
              <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                Congratulations on enrolling in <strong>${courseName}</strong>!
              </p>
              
              <h3 style="color: #333333; margin: 30px 0 15px 0; font-size: 20px;">What's Next?</h3>
              
              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 20px 0;">
                ${isElite ? `
                <tr>
                  <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #f5576c; margin-bottom: 10px;">
                    <strong style="color: #333333; font-size: 16px;">📧 Step 1: Check Your Email</strong>
                    <p style="color: #666666; font-size: 14px; margin: 5px 0 0 0; line-height: 1.5;">
                      You'll receive a magic link to access your dashboard - no password needed!
                    </p>
                  </td>
                </tr>
                <tr><td style="height: 10px;"></td></tr>
                <tr>
                  <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #f5576c;">
                    <strong style="color: #333333; font-size: 16px;">🎓 Step 2: Access Your Course</strong>
                    <p style="color: #666666; font-size: 14px; margin: 5px 0 0 0; line-height: 1.5;">
                      Log in to your dashboard and start with Lesson 1. Complete all 3 difficulty levels (Easy, Medium, Challenging) to unlock the next lesson.
                    </p>
                  </td>
                </tr>
                <tr><td style="height: 10px;"></td></tr>
                <tr>
                  <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #f5576c;">
                    <strong style="color: #333333; font-size: 16px;">📞 Step 3: Phone Tutor Support</strong>
                    <p style="color: #666666; font-size: 14px; margin: 5px 0 0 0; line-height: 1.5;">
                      Need help? Call your dedicated tutor every Wednesday, 6-10 PM AEST.
                    </p>
                  </td>
                </tr>
                <tr><td style="height: 10px;"></td></tr>
                <tr>
                  <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #f5576c;">
                    <strong style="color: #333333; font-size: 16px;">📹 Step 4: Attend Zoom Sessions</strong>
                    <p style="color: #666666; font-size: 14px; margin: 5px 0 0 0; line-height: 1.5;">
                      Join your weekly Zoom sessions (24 sessions over 6 months). Check your dashboard for the schedule.
                    </p>
                  </td>
                </tr>
                ` : `
                <tr>
                  <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #00f2fe; margin-bottom: 10px;">
                    <strong style="color: #333333; font-size: 16px;">📧 Step 1: Check Your Email</strong>
                    <p style="color: #666666; font-size: 14px; margin: 5px 0 0 0; line-height: 1.5;">
                      You'll receive a magic link to access your dashboard - no password needed!
                    </p>
                  </td>
                </tr>
                <tr><td style="height: 10px;"></td></tr>
                <tr>
                  <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #00f2fe;">
                    <strong style="color: #333333; font-size: 16px;">🎓 Step 2: Access Your Course</strong>
                    <p style="color: #666666; font-size: 14px; margin: 5px 0 0 0; line-height: 1.5;">
                      Log in to your dashboard and start with Lesson 1. You have 12 months of self-paced access to complete all lessons.
                    </p>
                  </td>
                </tr>
                `}
              </table>
              
              <h3 style="color: #333333; margin: 30px 0 15px 0; font-size: 20px;">Important Reminders:</h3>
              
              <ul style="color: #666666; font-size: 14px; line-height: 1.8; padding-left: 20px;">
                <li><strong>8/10 Rule:</strong> Score at least 8/10 on all 3 difficulty levels to unlock the next lesson</li>
                <li><strong>Course Duration:</strong> ${isElite ? '6 months (mandatory Zoom attendance)' : '12 months (self-paced access)'}</li>
                ${isElite ? '<li><strong>Teacher Assignment:</strong> Your dedicated teacher will contact you within 24 hours</li>' : ''}
                <li><strong>Support:</strong> Ask questions anytime through your dashboard</li>
              </ul>
              
              <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 30px 0 0 0;">
                We're excited to have you on board! Let's achieve great things together. 🚀
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #eeeeee;">
              <p style="color: #999999; font-size: 14px; margin: 0 0 10px 0;">
                Questions? Contact us at <a href="mailto:support@schrool.com" style="color: #667eea; text-decoration: none;">support@schrool.com</a>
              </p>
              <p style="color: #cccccc; font-size: 12px; margin: 0;">
                © ${new Date().getFullYear()} SCHROOL. All rights reserved.
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
  
  return sendEmail({
    to: email,
    toName: name,
    subject,
    htmlContent,
  });
}


/**
 * Send email verification email
 */
export async function sendVerificationEmail(email: string, name: string): Promise<{ success: boolean; error?: string }> {
  const verificationUrl = `${process.env.VITE_APP_URL || 'https://schroolapp-athkxnrz.manus.space'}/auth/verify-email`;
  
  const subject = `Verify Your SCHROOL Email Address`;
  
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Email</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 32px; font-weight: bold;">SCHROOL</h1>
              <p style="color: #ffffff; margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">Verify Your Email</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="color: #333333; margin: 0 0 20px 0; font-size: 24px;">Welcome, ${name}! 🎉</h2>
              
              <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                Thank you for signing up for SCHROOL. Please verify your email address to complete your registration.
              </p>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="${verificationUrl}" style="display: inline-block; padding: 16px 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                      Verify Email Address →
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="color: #999999; font-size: 14px; line-height: 1.6; margin: 30px 0 0 0; padding-top: 20px; border-top: 1px solid #eeeeee;">
                <strong>Note:</strong> This link expires in 24 hours for security. If you didn't create this account, please ignore this email.
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #eeeeee;">
              <p style="color: #999999; font-size: 14px; margin: 0 0 10px 0;">
                Need help? Contact us at <a href="mailto:support@schrool.com" style="color: #667eea; text-decoration: none;">support@schrool.com</a>
              </p>
              <p style="color: #cccccc; font-size: 12px; margin: 0;">
                © ${new Date().getFullYear()} SCHROOL. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
  
  return sendEmail({
    to: email,
    toName: name,
    subject,
    htmlContent,
  });
}

/**
 * Send password reset email
 */
export async function sendPasswordResetEmail(email: string, resetToken: string): Promise<{ success: boolean; error?: string }> {
  const resetUrl = `${process.env.VITE_APP_URL || 'https://schroolapp-athkxnrz.manus.space'}/auth/reset-password?token=${resetToken}`;
  
  const subject = `Reset Your SCHROOL Password`;
  
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Password</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 32px; font-weight: bold;">SCHROOL</h1>
              <p style="color: #ffffff; margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">Reset Your Password</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="color: #333333; margin: 0 0 20px 0; font-size: 24px;">Password Reset Request</h2>
              
              <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                We received a request to reset your password. Click the button below to create a new password.
              </p>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="${resetUrl}" style="display: inline-block; padding: 16px 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                      Reset Password →
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="color: #999999; font-size: 14px; line-height: 1.6; margin: 30px 0 0 0; padding-top: 20px; border-top: 1px solid #eeeeee;">
                <strong>Note:</strong> This link expires in 1 hour for security. If you didn't request this, please ignore this email and your password will remain unchanged.
              </p>
              
              <p style="color: #999999; font-size: 14px; line-height: 1.6; margin: 20px 0 0 0;">
                If the button doesn't work, copy and paste this link into your browser:<br>
                <a href="${resetUrl}" style="color: #667eea; word-break: break-all;">${resetUrl}</a>
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #eeeeee;">
              <p style="color: #999999; font-size: 14px; margin: 0 0 10px 0;">
                Need help? Contact us at <a href="mailto:support@schrool.com" style="color: #667eea; text-decoration: none;">support@schrool.com</a>
              </p>
              <p style="color: #cccccc; font-size: 12px; margin: 0;">
                © ${new Date().getFullYear()} SCHROOL. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
  
  return sendEmail({
    to: email,
    subject,
    htmlContent,
  });
}


/**
 * Send enrollment confirmation email with verification link
 */
export async function sendEnrollmentConfirmationEmail(params: {
  parentEmail: string;
  parentName: string;
  studentName: string;
  studentGrade: string;
  courseName: string;
  verificationToken: string;
  tier: 'standard' | 'elite';
}): Promise<{ success: boolean; error?: string }> {
  const { parentEmail, parentName, studentName, studentGrade, courseName, verificationToken, tier } = params;
  
  // Construct verification link
  const verificationUrl = `${process.env.VITE_APP_URL || 'https://schroolapp-athkxnrz.manus.space'}/verify-enrollment/${verificationToken}`;
  
  const subject = `Welcome to SCHROOL! Verify Your Email to Get Started`;
  
  const isElite = tier === 'elite';
  
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to SCHROOL</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: ${isElite ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}; padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 32px; font-weight: bold;">SCHROOL</h1>
              <p style="color: #ffffff; margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">Your Learning Journey Starts Now! 🚀</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="color: #333333; margin: 0 0 20px 0; font-size: 24px;">Welcome, ${parentName}! 🎉</h2>
              
              <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                Congratulations! Your payment has been received and ${studentName} is now enrolled in <strong>${courseName}</strong>.
              </p>
              
              <!-- Enrollment Summary -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0; background-color: #f8f9fa; border-radius: 6px; overflow: hidden;">
                <tr>
                  <td style="padding: 20px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;">
                          <strong style="color: #333333;">Student Name:</strong>
                          <span style="color: #666666; float: right;">${studentName}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;">
                          <strong style="color: #333333;">Grade/Year:</strong>
                          <span style="color: #666666; float: right;">${studentGrade}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;">
                          <strong style="color: #333333;">Course:</strong>
                          <span style="color: #666666; float: right;">${courseName}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 10px 0;">
                          <strong style="color: #333333;">Program Type:</strong>
                          <span style="color: #666666; float: right;">${isElite ? 'Elite (with Zoom)' : 'Standard (Self-Paced)'}</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              
              <h3 style="color: #333333; margin: 30px 0 20px 0; font-size: 18px;">Verify Your Email to Get Started</h3>
              
              <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                Click the button below to verify your email and access your parent dashboard. You'll be able to monitor ${studentName}'s progress, view course materials, and communicate with teachers.
              </p>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="${verificationUrl}" style="display: inline-block; padding: 16px 40px; background: ${isElite ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                      Verify Email & Access Dashboard →
                    </a>
                  </td>
                </tr>
              </table>
              
              <h3 style="color: #333333; margin: 30px 0 20px 0; font-size: 18px;">What Happens Next?</h3>
              
              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 20px 0;">
                <tr>
                  <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid ${isElite ? '#f5576c' : '#00f2fe'}; margin-bottom: 10px;">
                    <strong style="color: #333333; font-size: 16px;">1️⃣ Verify Your Email</strong>
                    <p style="color: #666666; font-size: 14px; margin: 5px 0 0 0; line-height: 1.5;">
                      Click the verification link above to confirm your email address.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid ${isElite ? '#f5576c' : '#00f2fe'}; margin-bottom: 10px;">
                    <strong style="color: #333333; font-size: 16px;">2️⃣ Access Your Dashboard</strong>
                    <p style="color: #666666; font-size: 14px; margin: 5px 0 0 0; line-height: 1.5;">
                      You'll be automatically logged in to your parent dashboard with all enrollment details pre-loaded.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid ${isElite ? '#f5576c' : '#00f2fe'}; margin-bottom: 10px;">
                    <strong style="color: #333333; font-size: 16px;">3️⃣ Start Learning</strong>
                    <p style="color: #666666; font-size: 14px; margin: 5px 0 0 0; line-height: 1.5;">
                      ${studentName} can immediately start accessing course materials and lessons.
                    </p>
                  </td>
                </tr>
                ${isElite ? `
                <tr>
                  <td style="padding: 15px; background-color: #f8f9fa; border-left: 4px solid #f5576c;">
                    <strong style="color: #333333; font-size: 16px;">4️⃣ Teacher Assignment</strong>
                    <p style="color: #666666; font-size: 14px; margin: 5px 0 0 0; line-height: 1.5;">
                      Your dedicated teacher will contact you within 24 hours to schedule Zoom sessions.
                    </p>
                  </td>
                </tr>
                ` : ''}
              </table>
              
              <p style="color: #999999; font-size: 14px; line-height: 1.6; margin: 30px 0 0 0; padding-top: 20px; border-top: 1px solid #eeeeee;">
                <strong>Note:</strong> This verification link expires in 24 hours for security. If you didn't enroll, please contact us immediately at support@schrool.com.
              </p>
              
              <p style="color: #999999; font-size: 14px; line-height: 1.6; margin: 20px 0 0 0;">
                If the button doesn't work, copy and paste this link into your browser:<br>
                <a href="${verificationUrl}" style="color: ${isElite ? '#f5576c' : '#00f2fe'}; word-break: break-all; font-size: 12px;">${verificationUrl}</a>
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #eeeeee;">
              <p style="color: #999999; font-size: 14px; margin: 0 0 10px 0;">
                Questions? Contact us at <a href="mailto:support@schrool.com" style="color: ${isElite ? '#f5576c' : '#00f2fe'}; text-decoration: none;">support@schrool.com</a>
              </p>
              <p style="color: #cccccc; font-size: 12px; margin: 0;">
                © ${new Date().getFullYear()} SCHROOL. All rights reserved.
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
  
  const textContent = `
Welcome to SCHROOL, ${parentName}!

Congratulations! Your payment has been received and ${studentName} is now enrolled in ${courseName}.

Enrollment Details:
- Student Name: ${studentName}
- Grade/Year: ${studentGrade}
- Course: ${courseName}
- Program Type: ${isElite ? 'Elite (with Zoom)' : 'Standard (Self-Paced)'}

Verify Your Email:
Click the link below to verify your email and access your parent dashboard:
${verificationUrl}

You'll be automatically logged in with all enrollment details pre-loaded.

This verification link expires in 24 hours for security.

Questions? Contact us at support@schrool.com

© ${new Date().getFullYear()} SCHROOL. All rights reserved.
  `;
  
  return sendEmail({
    to: parentEmail,
    toName: parentName,
    subject,
    htmlContent,
    textContent,
  });
}
