// // // components/Navigation.js
// // "use client";

// // import { useState, useEffect } from "react";
// // import Link from "next/link";
// // import { usePathname } from "next/navigation";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { Menu, X, Sun, Moon, Globe, LogIn, UserPlus } from "lucide-react";
// // import { useTheme } from "./theme-provider";
// // import { useLanguage } from "./language-provider";

// // const navigation = [
// //   { name: "nav.home", href: "" }, // Empty for home
// //   { name: "nav.services", href: "services" },
// //   { name: "nav.portfolio", href: "portfolio" },
// //   { name: "nav.pricing", href: "pricing" },
// //   { name: "nav.about", href: "about" },
// //   { name: "nav.contact", href: "contact" },
// // ];

// // export default function Navigation() {
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [mounted, setMounted] = useState(false);
// //   const [scrolled, setScrolled] = useState(false);
// //   const pathname = usePathname();
// //   const { theme, toggleTheme } = useTheme();
// //   const { locale, setLocale, t } = useLanguage();

// //   useEffect(() => {
// //     setMounted(true);

// //     const handleScroll = () => {
// //       setScrolled(window.scrollY > 20);
// //     };

// //     window.addEventListener("scroll", handleScroll);
// //     return () => window.removeEventListener("scroll", handleScroll);
// //   }, []);

// //   // Get current path without locale
// //   const getPathWithoutLocale = (path) => {
// //     return path.replace(/^\/(en|ar)/, "") || "/";
// //   };

// //   // Create href with current locale
// //   const getLocalizedHref = (href) => {
// //     if (href === "") return `/${locale}`; // This fixes the home link
// //     return `/${locale}/${href}`;
// //   };

// //   // Check if link is active
// //   const isActiveLink = (href) => {
// //     const currentPath = getPathWithoutLocale(pathname);
// //     if (href === "") return currentPath === "/";
// //     return currentPath === `/${href}`;
// //   };

// //   // Animation variants
// //   const navVariants = {
// //     hidden: { opacity: 0, y: -20 },
// //     visible: {
// //       opacity: 1,
// //       y: 0,
// //       transition: {
// //         duration: 0.5,
// //         ease: "easeOut",
// //       },
// //     },
// //   };

// //   const mobileMenuVariants = {
// //     hidden: { opacity: 0, height: 0 },
// //     visible: {
// //       opacity: 1,
// //       height: "auto",
// //       transition: {
// //         duration: 0.3,
// //         ease: "easeInOut",
// //       },
// //     },
// //     exit: {
// //       opacity: 0,
// //       height: 0,
// //       transition: {
// //         duration: 0.3,
// //         ease: "easeInOut",
// //       },
// //     },
// //   };

// //   const buttonVariants = {
// //     hover: {
// //       scale: 1.05,
// //       transition: {
// //         duration: 0.2,
// //         ease: "easeInOut",
// //       },
// //     },
// //     tap: {
// //       scale: 0.95,
// //     },
// //   };

// //   if (!mounted) return null;

// //   return (
// //     <motion.nav
// //       initial="hidden"
// //       animate="visible"
// //       variants={navVariants}
// //       className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
// //         scrolled
// //           ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg"
// //           : "bg-white/80 dark:bg-gray-900/80 backdrop-blur-md"
// //       } border-b border-gray-200 dark:border-gray-800`}
// //     >
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="flex justify-between items-center h-16">
// //           {/* Logo with animation */}
// //           <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
// //             <Link href={`/${locale}`} className="flex items-center space-x-2">
// //               <motion.div
// //                 className="w-8 h-8 gradient-bg rounded-lg"
// //                 animate={{
// //                   rotate: [0, 10, -10, 0],
// //                 }}
// //                 transition={{
// //                   duration: 2,
// //                   repeat: Infinity,
// //                   repeatType: "reverse",
// //                 }}
// //               />
// //               <span className="font-bold text-xl gradient-text">Tam Soft</span>
// //             </Link>
// //           </motion.div>

// //           {/* Desktop Navigation */}
// //           <div className="hidden md:flex items-center space-x-8">
// //             {navigation.map((item) => {
// //               const isActive = isActiveLink(item.href);
// //               return (
// //                 <motion.div
// //                   key={item.name}
// //                   whileHover={{ y: -2 }}
// //                   whileTap={{ y: 0 }}
// //                 >
// //                   <Link
// //                     href={getLocalizedHref(item.href)}
// //                     className={`relative text-sm font-medium transition-colors hover:text-primary-600 dark:hover:text-primary-400 group ${
// //                       isActive
// //                         ? "text-primary-600 dark:text-primary-400"
// //                         : "text-gray-700 dark:text-gray-300"
// //                     }`}
// //                   >
// //                     {t(item.name)}
// //                     {isActive && (
// //                       <motion.div
// //                         layoutId="activeNav"
// //                         className="absolute -bottom-1 left-0 right-0 h-0.5 gradient-bg"
// //                         initial={{ opacity: 0 }}
// //                         animate={{ opacity: 1 }}
// //                         transition={{ duration: 0.3 }}
// //                       />
// //                     )}
// //                   </Link>
// //                 </motion.div>
// //               );
// //             })}
// //           </div>

// //           {/* Right side buttons */}
// //           <div className="hidden md:flex items-center space-x-3">
// //             {/* Language Toggle with animation */}
// //             <motion.button
// //               variants={buttonVariants}
// //               whileHover="hover"
// //               whileTap="tap"
// //               onClick={() => setLocale(locale === "en" ? "ar" : "en")}
// //               className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative group"
// //               aria-label="Toggle language"
// //             >
// //               <Globe className="w-5 h-5" />
// //               <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
// //                 {locale === "en" ? "العربية" : "English"}
// //               </span>
// //             </motion.button>

// //             {/* Theme Toggle with animation */}
// //             <motion.button
// //               variants={buttonVariants}
// //               whileHover="hover"
// //               whileTap="tap"
// //               onClick={toggleTheme}
// //               className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative group"
// //               aria-label="Toggle theme"
// //             >
// //               <motion.div
// //                 animate={{ rotate: theme === "dark" ? 180 : 0 }}
// //                 transition={{ duration: 0.5 }}
// //               >
// //                 {theme === "dark" ? (
// //                   <Sun className="w-5 h-5" />
// //                 ) : (
// //                   <Moon className="w-5 h-5" />
// //                 )}
// //               </motion.div>
// //               <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
// //                 {theme === "dark" ? "Light mode" : "Dark mode"}
// //               </span>
// //             </motion.button>

// //             {/* Auth Buttons - Fixed translations */}
// //             <motion.div
// //               variants={buttonVariants}
// //               whileHover="hover"
// //               whileTap="tap"
// //               className="flex items-center space-x-2 ml-2"
// //             >
// //               <Link
// //                 href={getLocalizedHref("login")}
// //                 className="px-4 py-2 text-primary-600 dark:text-primary-400 border border-primary-600 dark:border-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all flex items-center space-x-2"
// //               >
// //                 <LogIn className="w-4 h-4" />
// //                 <span>{t("nav.login") || "Login"}</span>
// //               </Link>
// //               <Link
// //                 href={getLocalizedHref("register")}
// //                 className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90 transition-all flex items-center space-x-2"
// //               >
// //                 <UserPlus className="w-4 h-4" />
// //                 <span>{t("nav.register") || "Register"}</span>
// //               </Link>
// //             </motion.div>
// //           </div>

// //           {/* Mobile menu button and actions */}
// //           <div className="md:hidden flex items-center space-x-2">
// //             <motion.button
// //               whileTap={{ scale: 0.9 }}
// //               onClick={() => setLocale(locale === "en" ? "ar" : "en")}
// //               className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
// //               aria-label="Toggle language"
// //             >
// //               <Globe className="w-5 h-5" />
// //             </motion.button>

// //             <motion.button
// //               whileTap={{ scale: 0.9 }}
// //               onClick={toggleTheme}
// //               className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
// //               aria-label="Toggle theme"
// //             >
// //               {theme === "dark" ? (
// //                 <Sun className="w-5 h-5" />
// //               ) : (
// //                 <Moon className="w-5 h-5" />
// //               )}
// //             </motion.button>

// //             <motion.button
// //               whileTap={{ scale: 0.9 }}
// //               onClick={() => setIsOpen(!isOpen)}
// //               className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
// //               aria-label="Toggle menu"
// //             >
// //               <AnimatePresence mode="wait">
// //                 {isOpen ? (
// //                   <motion.div
// //                     key="close"
// //                     initial={{ rotate: -90, opacity: 0 }}
// //                     animate={{ rotate: 0, opacity: 1 }}
// //                     exit={{ rotate: 90, opacity: 0 }}
// //                     transition={{ duration: 0.2 }}
// //                   >
// //                     <X className="w-6 h-6" />
// //                   </motion.div>
// //                 ) : (
// //                   <motion.div
// //                     key="menu"
// //                     initial={{ rotate: 90, opacity: 0 }}
// //                     animate={{ rotate: 0, opacity: 1 }}
// //                     exit={{ rotate: -90, opacity: 0 }}
// //                     transition={{ duration: 0.2 }}
// //                   >
// //                     <Menu className="w-6 h-6" />
// //                   </motion.div>
// //                 )}
// //               </AnimatePresence>
// //             </motion.button>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Mobile Navigation with Animation */}
// //       <AnimatePresence>
// //         {isOpen && (
// //           <motion.div
// //             variants={mobileMenuVariants}
// //             initial="hidden"
// //             animate="visible"
// //             exit="exit"
// //             className="md:hidden overflow-hidden"
// //           >
// //             <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900 border-b shadow-lg">
// //               {navigation.map((item, index) => (
// //                 <motion.div
// //                   key={item.name}
// //                   initial={{ opacity: 0, x: -20 }}
// //                   animate={{ opacity: 1, x: 0 }}
// //                   transition={{ delay: index * 0.05 }}
// //                 >
// //                   <Link
// //                     href={getLocalizedHref(item.href)}
// //                     className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
// //                       isActiveLink(item.href)
// //                         ? "text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20"
// //                         : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
// //                     }`}
// //                     onClick={() => setIsOpen(false)}
// //                   >
// //                     {t(item.name)}
// //                   </Link>
// //                 </motion.div>
// //               ))}

// //               {/* Mobile Auth Buttons */}
// //               <motion.div
// //                 initial={{ opacity: 0, y: 20 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 transition={{ delay: navigation.length * 0.05 }}
// //                 className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700 space-y-2"
// //               >
// //                 <Link
// //                   href={getLocalizedHref("login")}
// //                   className="flex items-center justify-center px-3 py-2 text-primary-600 dark:text-primary-400 border border-primary-600 dark:border-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
// //                   onClick={() => setIsOpen(false)}
// //                 >
// //                   <LogIn className="w-4 h-4 mr-2" />
// //                   {t("nav.login") || "Login"}
// //                 </Link>
// //                 <Link
// //                   href={getLocalizedHref("register")}
// //                   className="flex items-center justify-center px-3 py-2 gradient-bg text-white rounded-md hover:opacity-90 transition-all"
// //                   onClick={() => setIsOpen(false)}
// //                 >
// //                   <UserPlus className="w-4 h-4 mr-2" />
// //                   {t("nav.register") || "Register"}
// //                 </Link>
// //               </motion.div>
// //             </div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //     </motion.nav>
// //   );
// // }
// // components/Navigation.js
// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";
// import { Menu, X, Sun, Moon, Globe, LogIn, UserPlus } from "lucide-react";
// import { useTheme } from "./theme-provider";
// import { useLanguage } from "./language-provider";

// const navigation = [
//   { name: "nav.home", href: "" }, // Empty for home
//   { name: "nav.services", href: "services" },
//   { name: "nav.portfolio", href: "portfolio" },
//   { name: "nav.pricing", href: "pricing" },
//   { name: "nav.about", href: "about" },
//   { name: "nav.contact", href: "contact" },
// ];

// export default function Navigation() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [mounted, setMounted] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const pathname = usePathname();
//   const { theme, toggleTheme } = useTheme();
//   const { locale, setLocale, t } = useLanguage();

//   useEffect(() => {
//     setMounted(true);

//     const handleScroll = () => {
//       setScrolled(window.scrollY > 20);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Get current path without locale
//   const getPathWithoutLocale = (path) => {
//     return path.replace(/^\/(en|ar)/, "") || "/";
//   };

//   // Create href with current locale
//   const getLocalizedHref = (href) => {
//     if (href === "") return `/${locale}`;
//     return `/${locale}/${href}`;
//   };

//   // Check if link is active
//   const isActiveLink = (href) => {
//     const currentPath = getPathWithoutLocale(pathname);
//     if (href === "") return currentPath === "/";
//     return currentPath === `/${href}`;
//   };

//   // Animation variants
//   const navVariants = {
//     hidden: { opacity: 0, y: -20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.5,
//         ease: "easeOut",
//       },
//     },
//   };

//   const mobileMenuVariants = {
//     hidden: { opacity: 0, height: 0 },
//     visible: {
//       opacity: 1,
//       height: "auto",
//       transition: {
//         duration: 0.3,
//         ease: "easeInOut",
//       },
//     },
//     exit: {
//       opacity: 0,
//       height: 0,
//       transition: {
//         duration: 0.3,
//         ease: "easeInOut",
//       },
//     },
//   };

//   const buttonVariants = {
//     hover: {
//       scale: 1.05,
//       transition: {
//         duration: 0.2,
//         ease: "easeInOut",
//       },
//     },
//     tap: {
//       scale: 0.95,
//     },
//   };

//   if (!mounted) return null;

//   return (
//     <motion.nav
//       initial="hidden"
//       animate="visible"
//       variants={navVariants}
//       className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
//         scrolled
//           ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg"
//           : "bg-white/80 dark:bg-gray-900/80 backdrop-blur-md"
//       } border-b border-gray-200 dark:border-gray-800`}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo with animation */}
//           <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//             <Link href={`/${locale}`} className="flex items-center space-x-2 rtl:space-x-reverse">
//               <motion.div
//                 className="w-8 h-8 gradient-bg rounded-lg"
//                 animate={{
//                   rotate: [0, 10, -10, 0],
//                 }}
//                 transition={{
//                   duration: 2,
//                   repeat: Infinity,
//                   repeatType: "reverse",
//                 }}
//               />
//               <span className="font-bold text-xl gradient-text">Tam Soft</span>
//             </Link>
//           </motion.div>

//           {/* Desktop Navigation - أضفنا rtl:space-x-reverse للمسافات في العربية */}
//           <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
//             {navigation.map((item) => {
//               const isActive = isActiveLink(item.href);
//               return (
//                 <motion.div
//                   key={item.name}
//                   whileHover={{ y: -2 }}
//                   whileTap={{ y: 0 }}
//                 >
//                   <Link
//                     href={getLocalizedHref(item.href)}
//                     className={`relative text-sm font-medium transition-colors hover:text-primary-600 dark:hover:text-primary-400 group ${
//                       isActive
//                         ? "text-primary-600 dark:text-primary-400"
//                         : "text-gray-700 dark:text-gray-300"
//                     }`}
//                   >
//                     {t(item.name)}
//                     {isActive && (
//                       <motion.div
//                         layoutId="activeNav"
//                         className="absolute -bottom-1 left-0 right-0 h-0.5 gradient-bg"
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ duration: 0.3 }}
//                       />
//                     )}
//                   </Link>
//                 </motion.div>
//               );
//             })}
//           </div>

//           {/* Right side buttons - أضفنا rtl:space-x-reverse للمسافات في العربية */}
//           <div className="hidden md:flex items-center space-x-3 rtl:space-x-reverse">
//             {/* Language Toggle with animation */}
//             <motion.button
//               variants={buttonVariants}
//               whileHover="hover"
//               whileTap="tap"
//               onClick={() => setLocale(locale === "en" ? "ar" : "en")}
//               className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative group"
//               aria-label="Toggle language"
//             >
//               <Globe className="w-5 h-5" />
//               <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                 {locale === "en" ? "العربية" : "English"}
//               </span>
//             </motion.button>

//             {/* Theme Toggle with animation */}
//             <motion.button
//               variants={buttonVariants}
//               whileHover="hover"
//               whileTap="tap"
//               onClick={toggleTheme}
//               className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative group"
//               aria-label="Toggle theme"
//             >
//               <motion.div
//                 animate={{ rotate: theme === "dark" ? 180 : 0 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 {theme === "dark" ? (
//                   <Sun className="w-5 h-5" />
//                 ) : (
//                   <Moon className="w-5 h-5" />
//                 )}
//               </motion.div>
//               <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                 {theme === "dark" ? "Light mode" : "Dark mode"}
//               </span>
//             </motion.button>

//             {/* Auth Buttons - أضفنا rtl:space-x-reverse للمسافات في العربية */}
//             <motion.div
//               variants={buttonVariants}
//               whileHover="hover"
//               whileTap="tap"
//               className="flex items-center space-x-2 rtl:space-x-reverse ml-2 rtl:ml-0 rtl:mr-2"
//             >
//               <Link
//                 href={getLocalizedHref("login")}
//                 className="px-4 py-2 text-primary-600 dark:text-primary-400 border border-primary-600 dark:border-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all flex items-center space-x-2 rtl:space-x-reverse"
//               >
//                 <LogIn className="w-4 h-4" />
//                 <span>{t("nav.login") || "Login"}</span>
//               </Link>
//               <Link
//                 href={getLocalizedHref("register")}
//                 className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90 transition-all flex items-center space-x-2 rtl:space-x-reverse"
//               >
//                 <UserPlus className="w-4 h-4" />
//                 <span>{t("nav.register") || "Register"}</span>
//               </Link>
//             </motion.div>
//           </div>

//           {/* Mobile menu button and actions */}
//           <div className="md:hidden flex items-center space-x-2 rtl:space-x-reverse">
//             <motion.button
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setLocale(locale === "en" ? "ar" : "en")}
//               className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
//               aria-label="Toggle language"
//             >
//               <Globe className="w-5 h-5" />
//             </motion.button>

//             <motion.button
//               whileTap={{ scale: 0.9 }}
//               onClick={toggleTheme}
//               className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
//               aria-label="Toggle theme"
//             >
//               {theme === "dark" ? (
//                 <Sun className="w-5 h-5" />
//               ) : (
//                 <Moon className="w-5 h-5" />
//               )}
//             </motion.button>

//             <motion.button
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setIsOpen(!isOpen)}
//               className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
//               aria-label="Toggle menu"
//             >
//               <AnimatePresence mode="wait">
//                 {isOpen ? (
//                   <motion.div
//                     key="close"
//                     initial={{ rotate: -90, opacity: 0 }}
//                     animate={{ rotate: 0, opacity: 1 }}
//                     exit={{ rotate: 90, opacity: 0 }}
//                     transition={{ duration: 0.2 }}
//                   >
//                     <X className="w-6 h-6" />
//                   </motion.div>
//                 ) : (
//                   <motion.div
//                     key="menu"
//                     initial={{ rotate: 90, opacity: 0 }}
//                     animate={{ rotate: 0, opacity: 1 }}
//                     exit={{ rotate: -90, opacity: 0 }}
//                     transition={{ duration: 0.2 }}
//                   >
//                     <Menu className="w-6 h-6" />
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </motion.button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Navigation with Animation */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             variants={mobileMenuVariants}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="md:hidden overflow-hidden"
//           >
//             <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900 border-b shadow-lg">
//               {navigation.map((item, index) => (
//                 <motion.div
//                   key={item.name}
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: index * 0.05 }}
//                 >
//                   <Link
//                     href={getLocalizedHref(item.href)}
//                     className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
//                       isActiveLink(item.href)
//                         ? "text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20"
//                         : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//                     }`}
//                     onClick={() => setIsOpen(false)}
//                   >
//                     {t(item.name)}
//                   </Link>
//                 </motion.div>
//               ))}

//               {/* Mobile Auth Buttons */}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: navigation.length * 0.05 }}
//                 className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700 space-y-2"
//               >
//                 <Link
//                   href={getLocalizedHref("login")}
//                   className="flex items-center justify-center px-3 py-2 text-primary-600 dark:text-primary-400 border border-primary-600 dark:border-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   <LogIn className="w-4 h-4 ml-2 rtl:ml-0 rtl:mr-2" />
//                   {t("nav.login") || "Login"}
//                 </Link>
//                 <Link
//                   href={getLocalizedHref("register")}
//                   className="flex items-center justify-center px-3 py-2 gradient-bg text-white rounded-md hover:opacity-90 transition-all"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   <UserPlus className="w-4 h-4 ml-2 rtl:ml-0 rtl:mr-2" />
//                   {t("nav.register") || "Register"}
//                 </Link>
//               </motion.div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.nav>
//   );
// }
// components/Navigation.js
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Globe, LogIn, UserPlus } from "lucide-react";
import { useTheme } from "./theme-provider";
import { useLanguage } from "./language-provider";

const navigation = [
  { name: "nav.home", href: "" },
  { name: "nav.services", href: "services" },
  { name: "nav.portfolio", href: "portfolio" },
  { name: "nav.pricing", href: "pricing" },
  { name: "nav.about", href: "about" },
  { name: "nav.contact", href: "contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navbarVisible, setNavbarVisible] = useState(true);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useLanguage();

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Show navbar when locale changes
  useEffect(() => {
    setNavbarVisible(true);
  }, [locale]);

  const getPathWithoutLocale = (path) => {
    return path?.replace(/^\/(en|ar)/, "") || "/";
  };

  const getLocalizedHref = (href) => {
    if (href === "") return `/${locale}`;
    return `/${locale}/${href}`;
  };

  const isActiveLink = (href) => {
    const currentPath = getPathWithoutLocale(pathname);
    if (href === "") return currentPath === "/";
    return currentPath === `/${href}`;
  };

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  if (!mounted || !navbarVisible) return null;

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg"
          : "bg-white/80 dark:bg-gray-900/80 backdrop-blur-md"
      } border-b border-gray-200 dark:border-gray-800`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href={`/${locale}`} className="flex items-center space-x-2 rtl:space-x-reverse">
              <motion.div
                className="w-8 h-8 gradient-bg rounded-lg"
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              />
              <span className="font-bold text-xl gradient-text">Tam Soft</span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {navigation.map((item) => {
              const isActive = isActiveLink(item.href);
              return (
                <motion.div
                  key={item.name}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  <Link
                    href={getLocalizedHref(item.href)}
                    className={`relative text-sm font-medium transition-colors hover:text-primary-600 dark:hover:text-primary-400 group ${
                      isActive
                        ? "text-primary-600 dark:text-primary-400"
                        : "text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {t(item.name)}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 gradient-bg"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-3 rtl:space-x-reverse">
            {/* Language Toggle */}
            <motion.button
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              onClick={() => {
                setNavbarVisible(false);
                setLocale(locale === "en" ? "ar" : "en");
                setTimeout(() => setNavbarVisible(true), 100);
              }}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative group"
              aria-label="Toggle language"
            >
              <Globe className="w-5 h-5" />
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {locale === "en" ? "العربية" : "English"}
              </span>
            </motion.button>

            {/* Theme Toggle */}
            <motion.button
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative group"
              aria-label="Toggle theme"
            >
              <motion.div
                animate={{ rotate: theme === "dark" ? 180 : 0 }}
                transition={{ duration: 0.5 }}
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </motion.div>
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </span>
            </motion.button>

            {/* Auth Buttons */}
            <motion.div
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              className="flex items-center space-x-2 rtl:space-x-reverse ml-2 rtl:ml-0 rtl:mr-2"
            >
              <Link
                href={getLocalizedHref("login")}
                className="px-4 py-2 text-primary-600 dark:text-primary-400 border border-primary-600 dark:border-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all flex items-center space-x-2 rtl:space-x-reverse"
              >
                <LogIn className="w-4 h-4" />
                <span>{t("nav.login") || "Login"}</span>
              </Link>
              <Link
                href={getLocalizedHref("register")}
                className="px-4 py-2 gradient-bg text-white rounded-lg hover:opacity-90 transition-all flex items-center space-x-2 rtl:space-x-reverse"
              >
                <UserPlus className="w-4 h-4" />
                <span>{t("nav.register") || "Register"}</span>
              </Link>
            </motion.div>
          </div>

          {/* Mobile menu button and actions */}
          <div className="md:hidden flex items-center space-x-2 rtl:space-x-reverse">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setNavbarVisible(false);
                setLocale(locale === "en" ? "ar" : "en");
                setTimeout(() => setNavbarVisible(true), 100);
              }}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle language"
            >
              <Globe className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900 border-b shadow-lg">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={getLocalizedHref(item.href)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      isActiveLink(item.href)
                        ? "text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {t(item.name)}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile Auth Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navigation.length * 0.05 }}
                className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700 space-y-2"
              >
                <Link
                  href={getLocalizedHref("login")}
                  className="flex items-center justify-center px-3 py-2 text-primary-600 dark:text-primary-400 border border-primary-600 dark:border-primary-400 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  <LogIn className="w-4 h-4 ml-2 rtl:ml-0 rtl:mr-2" />
                  {t("nav.login") || "Login"}
                </Link>
                <Link
                  href={getLocalizedHref("register")}
                  className="flex items-center justify-center px-3 py-2 gradient-bg text-white rounded-md hover:opacity-90 transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  <UserPlus className="w-4 h-4 ml-2 rtl:ml-0 rtl:mr-2" />
                  {t("nav.register") || "Register"}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}