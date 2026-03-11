// middleware.js
import { NextResponse } from "next/server";

const locales = ["en", "ar"];
const defaultLocale = "en";

export function middleware(request) {
  const pathname = request.nextUrl.pathname;

  // تجاهل الملفات الثابتة
  if (
    pathname.includes(".") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico"
  ) {
    return;
  }

  // التحقق مما إذا كان المسار الحالي هو المسار الرئيسي (بدون لغة)
  const isRootPath = pathname === "/";

  // التحقق مما إذا كان المسار يبدأ بلغة صحيحة
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  console.log("Pathname:", pathname);
  console.log("Has locale:", pathnameHasLocale);
  console.log("Is root:", isRootPath);

  // إذا كان المسار الرئيسي (/)
  if (isRootPath) {
    // محاولة الحصول على اللغة من الكوكيز
    const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
    console.log("Cookie locale:", cookieLocale);

    // إذا وجدنا لغة في الكوكيز
    if (cookieLocale && locales.includes(cookieLocale)) {
      console.log("Redirecting to:", `/${cookieLocale}`);
      return NextResponse.redirect(new URL(`/${cookieLocale}`, request.url));
    }

    // إذا لم نجد لغة في الكوكيز، نستخدم اللغة الافتراضية (الإنجليزية)
    console.log("Redirecting to default:", `/${defaultLocale}`);
    return NextResponse.redirect(new URL(`/${defaultLocale}`, request.url));
  }

  // إذا كان المسار لا يحتوي على لغة وليس المسار الرئيسي (مثلاً /services)
  if (!pathnameHasLocale && !isRootPath) {
    // نحاول الحصول على اللغة من الكوكيز
    const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
    console.log("Cookie locale for non-root:", cookieLocale);

    if (cookieLocale && locales.includes(cookieLocale)) {
      console.log("Redirecting to:", `/${cookieLocale}${pathname}`);
      return NextResponse.redirect(
        new URL(`/${cookieLocale}${pathname}`, request.url),
      );
    }

    // إذا لم نجد لغة في الكوكيز، نستخدم اللغة الافتراضية
    console.log("Redirecting to default:", `/${defaultLocale}${pathname}`);
    return NextResponse.redirect(
      new URL(`/${defaultLocale}${pathname}`, request.url),
    );
  }

  // نسمح بالمرور للمسارات الصحيحة
  console.log("Allowing path:", pathname);
  return;
}

export const config = {
  matcher: [
    // تطبق على جميع المسارات ما عدا هذه
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
