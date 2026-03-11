// app/[locale]/forgot-password/page.js
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { Mail, ArrowLeft, Send, CheckCircle, AlertCircle } from "lucide-react";

export default function ForgotPasswordPage() {
  const { t, locale } = useLanguage();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccessMessage("");

    try {
      const response = await fetch("/api/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, locale }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send reset email");
      }

      setIsSubmitted(true);
      setSuccessMessage(t("forgotPassword.emailSent"));

      // حفظ البريد الإلكتروني في localStorage للاستخدام في صفحة إعادة التعيين
      localStorage.setItem("resetEmail", email);
    } catch (err) {
      setError(err.message || t("forgotPassword.error"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendEmail = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, locale }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to resend email");
      }

      setSuccessMessage(t("forgotPassword.emailResent"));
    } catch (err) {
      setError(err.message || t("forgotPassword.error"));
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full blur-3xl opacity-20 dark:opacity-10" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-20 dark:opacity-10" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative w-full max-w-md"
      >
        {/* Back to Login Link */}
        <motion.div variants={itemVariants} className="mb-6">
          <Link
            href={`/${locale}/login`}
            className="inline-flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 ml-2 rtl:ml-0 rtl:mr-2" />
            {t("forgotPassword.backToLogin")}
          </Link>
        </motion.div>

        {/* Forgot Password Card */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8"
        >
          {!isSubmitted ? (
            <>
              {/* Header */}
              <div className="text-center mb-8">
                <motion.div
                  variants={itemVariants}
                  className="w-16 h-16 gradient-bg rounded-full mx-auto mb-4 flex items-center justify-center"
                >
                  <Mail className="w-8 h-8 text-white" />
                </motion.div>
                <h1 className="text-3xl font-bold mb-2 gradient-text">
                  {t("forgotPassword.title")}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {t("forgotPassword.subtitle")}
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center space-x-2 rtl:space-x-reverse"
                >
                  <AlertCircle className="w-5 h-5 text-red-500" />
                  <p className="text-sm text-red-600 dark:text-red-400">
                    {error}
                  </p>
                </motion.div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium mb-2">
                    {t("forgotPassword.email")}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                        error
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 dark:border-gray-600 focus:ring-primary-500"
                      } bg-white dark:bg-gray-700 focus:ring-2 outline-none transition`}
                      placeholder={t("forgotPassword.emailPlaceholder")}
                      required
                    />
                  </div>
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 gradient-bg text-white rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse">
                      <Send className="w-5 h-5" />
                      <span>{t("forgotPassword.sendResetLink")}</span>
                    </div>
                  )}
                </motion.button>
              </form>
            </>
          ) : (
            /* Success Message */
            <motion.div variants={itemVariants} className="text-center py-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full mx-auto mb-6 flex items-center justify-center"
              >
                <CheckCircle className="w-10 h-10 text-green-500" />
              </motion.div>

              <h2 className="text-2xl font-bold mb-3 gradient-text">
                {t("forgotPassword.checkEmail")}
              </h2>

              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {t("forgotPassword.resetLinkSent")}
              </p>

              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 mb-6">
                <p className="font-semibold text-primary-600 dark:text-primary-400 break-all">
                  {email}
                </p>
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
                {t("forgotPassword.checkSpam")}
              </p>

              {successMessage && (
                <p className="text-sm text-green-600 dark:text-green-400 mb-4">
                  {successMessage}
                </p>
              )}

              <div className="flex flex-col space-y-3">
                <button
                  onClick={handleResendEmail}
                  disabled={isLoading}
                  className="text-primary-600 hover:underline dark:text-primary-400 font-medium disabled:opacity-50"
                >
                  {isLoading
                    ? t("forgotPassword.sending")
                    : t("forgotPassword.resendEmail")}
                </button>

                <Link
                  href={`/${locale}/login`}
                  className="inline-flex items-center justify-center text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
                >
                  <ArrowLeft className="w-4 h-4 ml-2 rtl:ml-0 rtl:mr-2" />
                  {t("forgotPassword.backToLogin")}
                </Link>
              </div>
            </motion.div>
          )}

          {/* Additional Help */}
          {!isSubmitted && (
            <motion.div
              variants={itemVariants}
              className="mt-6 text-center text-sm text-gray-500"
            >
              <p>
                {t("forgotPassword.needHelp")}{" "}
                <Link
                  href={`/${locale}/contact`}
                  className="text-primary-600 hover:underline dark:text-primary-400"
                >
                  {t("forgotPassword.contactSupport")}
                </Link>
              </p>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
