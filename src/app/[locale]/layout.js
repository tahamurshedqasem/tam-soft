
import { Inter, Cairo } from "next/font/google";
import "../../app/globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/language-provider";
import Provider from "@/components/SessionProvider";
import { getServerSession } from "next-auth";
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic"],
  display: "swap",
});

export default async function LocaleLayout({ children, params }) {
  const locale = params.locale || "en";
  const session = await getServerSession();

  return (
    <div
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={locale === "ar" ? cairo.className : inter.className}
    >
      <LanguageProvider locale={locale}>
        <Provider session={session}>
          <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </Provider>
      </LanguageProvider>
    </div>
  );
}