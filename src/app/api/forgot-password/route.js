// app/api/forgot-password/route.js
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const { email, locale } = await request.json();

    // التحقق من وجود البريد الإلكتروني
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // إنشاء رمز إعادة التعيين (في الإنتاج استخدم JWT أو رمز عشوائي مع قاعدة بيانات)
    const resetToken =
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15);

    // رابط إعادة التعيين (في الإنتاج استخدم الرمز الحقيقي)
    const resetLink = `${process.env.NEXTAUTH_URL}/${locale}/reset-password?token=${resetToken}`;

    // تكوين ناقل البريد الإلكتروني
    const transporter = nodemailer.createTransport({
      service: "gmail", // أو استخدم SMTP الخاص بك
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    // محتوى البريد الإلكتروني حسب اللغة
    const emailContent =
      locale === "ar"
        ? {
            subject: "إعادة تعيين كلمة المرور - Tam Soft",
            html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px;">
          <div style="background: white; padding: 30px; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px; margin: 0 auto;"></div>
              <h1 style="color: #333; margin-top: 10px;">Tam Soft</h1>
            </div>
            
            <h2 style="color: #333; text-align: center;">إعادة تعيين كلمة المرور</h2>
            
            <p style="color: #666; line-height: 1.6; text-align: center;">
              لقد تلقينا طلباً لإعادة تعيين كلمة المرور لحسابك في Tam Soft.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetLink}" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                إعادة تعيين كلمة المرور
              </a>
            </div>
            
            <p style="color: #666; line-height: 1.6; font-size: 14px; text-align: center;">
              إذا لم تطلب إعادة تعيين كلمة المرور، يرجى تجاهل هذا البريد الإلكتروني.
              <br>
              رابط إعادة التعيين صالح لمدة ساعة واحدة.
            </p>
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            
            <p style="color: #999; font-size: 12px; text-align: center;">
  هذا بريد إلكتروني تلقائي، يرجى عدم الرد عليه.
            </p>
          </div>
        </div>
      `,
          }
        : {
            subject: "Password Reset - Tam Soft",
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px;">
          <div style="background: white; padding: 30px; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px; margin: 0 auto;"></div>
              <h1 style="color: #333; margin-top: 10px;">Tam Soft</h1>
            </div>
            
            <h2 style="color: #333; text-align: center;">Password Reset Request</h2>
            
            <p style="color: #666; line-height: 1.6; text-align: center;">
              We received a request to reset the password for your Tam Soft account.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetLink}" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                Reset Password
              </a>
            </div>
            
            <p style="color: #666; line-height: 1.6; font-size: 14px; text-align: center;">
              If you didn't request a password reset, please ignore this email.
              <br>
              This reset link will expire in 1 hour.
            </p>
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            
            <p style="color: #999; font-size: 12px; text-align: center;">
              This is an automated email, please do not reply.
            </p>
          </div>
        </div>
      `,
          };

    // إرسال البريد الإلكتروني
    await transporter.sendMail({
      from: `"Tam Soft" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: emailContent.subject,
      html: emailContent.html,
    });

    // هنا يمكنك حفظ الرمز في قاعدة البيانات مع وقت انتهاء الصلاحية
    // await saveResetToken(email, resetToken, expiresAt);

    return NextResponse.json(
      { message: "Reset email sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send reset email" },
      { status: 500 },
    );
  }
}
