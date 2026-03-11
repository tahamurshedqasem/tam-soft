// // app/layout.js
// import { Inter, Cairo } from "next/font/google";
// import "./globals.css";
// import { ThemeProvider } from "@/components/theme-provider";
// import { LanguageProvider } from "@/components/language-provider";
// import Navigation from "@/components/Navigation";
// import Footer from "@/components/Footer";

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
// });

// const cairo = Cairo({
//   subsets: ["arabic"],
//   variable: "--font-cairo",
// });

// export const metadata = {
//   title: "Tam Soft - Digital Marketing Agency",
//   description:
//     "Professional digital marketing and social media management services",
//   keywords:
//     "digital marketing, social media management, content creation, branding",
// };

// export default function RootLayout({ children, params }) {
//   return (
//     <html
//       lang={params.locale}
//       dir={params.locale === "ar" ? "rtl" : "ltr"}
//       suppressHydrationWarning
//     >
//       <body
//         className={`${inter.variable} ${cairo.variable} font-sans antialiased`}
//       >
//         <ThemeProvider>
//           <LanguageProvider locale={params.locale}>
//             <div className="min-h-screen flex flex-col">
//               <Navigation />
//               <main className="flex-grow">{children}</main>
//               <Footer />
//             </div>
//           </LanguageProvider>
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }
// app/layout.js
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata = {
  title: "Tam Soft - Digital Marketing Agency",
  description:
    "Professional digital marketing and social media management services",
  keywords:
    "digital marketing, social media management, content creation, branding",
};

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}