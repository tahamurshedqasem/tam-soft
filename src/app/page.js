// app/page.js
import { redirect } from "next/navigation";
import { cookies, headers } from "next/headers";
import Loading from "./loading";

export default function RootPage() {
  // قراءة الكوكيز
  const cookieStore = cookies();
  const savedLocale = cookieStore.get("NEXT_LOCALE")?.value;

  // التحقق من اللغة المحفوظة
  if (savedLocale === "ar") {
    redirect("/ar");
  } else if (savedLocale === "en") {
    redirect("/en");
  } else {
    // إذا لم تكن هناك لغة محفوظة، نتحقق من لغة المتصفح
    const headersList = headers();
    const acceptLanguage = headersList.get("accept-language") || "";

    if (acceptLanguage.includes("ar")) {
      redirect("/ar");
    } else {
      redirect("/en");
    }
  }

  // هذا الكود لن يظهر أبداً بسبب التوجيه،
  // ولكن نضيف loader كـ fallback
  return <Loading />;
}
