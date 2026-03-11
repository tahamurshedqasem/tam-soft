// app/[locale]/reset-password/page.js
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

export default function ResetPasswordPage() {
  const { t, locale } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isReset, setIsReset] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  // التحقق من صحة الرمز عند تحميل الصفحة
  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        setError(t("resetPassword.invalidToken"));
        return;
      }

      try {
        const response = await fetch(`/api/verify-reset-token?token=${token}`);
        const data = await response.json();

        if (response.ok) {
          setIsVerified(true);
        } else {
          setError(data.error || t("resetPassword.invalidToken"));
        }
      } catch (err) {
        setError(t("resetPassword.error"));
      }
    };

    verifyToken();
  }, [token, t]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccessMessage("");

    // التحقق من تطابق كلمتي المرور
    if (formData.password !== formData.confirmPassword) {
      setError(t("resetPassword.passwordMismatch"));
      setIsLoading(false);
      return;
    }

    // التحقق من قوة كلمة المرور
    if (formData.password.length < 8) {
      setError(t("resetPassword.passwordTooShort"));
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          password: formData.password,
          locale,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || t("resetPassword.error"));
      }

      setIsReset(true);
      setSuccessMessage(t("resetPassword.success"));

      // حذف البريد الإلكتروني المحفوظ
      localStorage.removeItem("resetEmail");

      // التوجيه إلى صفحة تسجيل الدخول بعد 3 ثوانٍ
      setTimeout(() => {
        router.push(`/${locale}/login`);
      }, 3000);
    } catch (err) {
      setError(err.message);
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

  // التحقق من قوة كلمة المرور
  const getPasswordStrength = () => {
    const password = formData.password;
    if (!password) return 0;

    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.match(/[a-z]+/)) strength += 25;
    if (password.match(/[A-Z]+/)) strength += 25;
    if (password.match(/[0-9]+/)) strength += 25;
    if (password.match(/[$@#&!]+/)) strength += 25;

    return Math.min(strength, 100);
  };

  const passwordStrength = getPasswordStrength();

  const getStrengthColor = () => {
    if (passwordStrength < 50) return "bg-red-500";
    if (passwordStrength < 75) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getStrengthText = () => {
    if (passwordStrength < 50) return t("resetPassword.weak");
    if (passwordStrength < 75) return t("resetPassword.medium");
    return t("resetPassword.strong");
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-md w-full text-center"
        >
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            {t("resetPassword.invalidToken")}
          </h1>
          <Link
            href={`/${locale}/forgot-password`}
            className="inline-flex items-center text-primary-600 hover:underline dark:text-primary-400"
          >
            <ArrowLeft className="w-4 h-4 ml-2 rtl:ml-0 rtl:mr-2" />
            {t("resetPassword.requestNewLink")}
          </Link>
        </motion.div>
      </div>
    );
  }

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
            {t("resetPassword.backToLogin")}
          </Link>
        </motion.div>

        {/* Reset Password Card */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8"
        >
          {!isReset ? (
            <>
              {/* Header */}
              <div className="text-center mb-8">
                <motion.div
                  variants={itemVariants}
                  className="w-16 h-16 gradient-bg rounded-full mx-auto mb-4 flex items-center justify-center"
                >
                  <Lock className="w-8 h-8 text-white" />
                </motion.div>
                <h1 className="text-3xl font-bold mb-2 gradient-text">
                  {t("resetPassword.title")}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {t("resetPassword.subtitle")}
                </p>
              </div>

              {/* Token Verification Status */}
              {!isVerified && !error && (
                <div className="mb-6 text-center">
                  <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">
                    {t("resetPassword.verifying")}
                  </p>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start space-x-3 rtl:space-x-reverse"
                >
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-red-600 dark:text-red-400">
                      {error}
                    </p>
                    {error.includes("expired") && (
                      <Link
                        href={`/${locale}/forgot-password`}
                        className="text-sm text-primary-600 hover:underline dark:text-primary-400 mt-2 inline-block"
                      >
                        {t("resetPassword.requestNewLink")}
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Success Message */}
              {successMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center space-x-3 rtl:space-x-reverse"
                >
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <p className="text-sm text-green-600 dark:text-green-400">
                    {successMessage}
                  </p>
                </motion.div>
              )}

              {/* Reset Form */}
              {isVerified && !error && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* New Password */}
                  <motion.div variants={itemVariants}>
                    <label className="block text-sm font-medium mb-2">
                      {t("resetPassword.newPassword")}
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        className="w-full pl-10 pr-12 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 outline-none transition"
                        placeholder={t("resetPassword.newPasswordPlaceholder")}
                        required
                        disabled={!isVerified}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>

                    {/* Password Strength Indicator */}
                    {formData.password && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-500">
                            {t("resetPassword.passwordStrength")}
                          </span>
                          <span
                            className="text-xs font-medium"
                            style={{
                              color:
                                passwordStrength < 50
                                  ? "#ef4444"
                                  : passwordStrength < 75
                                    ? "#eab308"
                                    : "#22c55e",
                            }}
                          >
                            {getStrengthText()}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${passwordStrength}%` }}
                            transition={{ duration: 0.3 }}
                            className={`h-full ${getStrengthColor()}`}
                          />
                        </div>
                        <ul className="mt-2 space-y-1">
                          <li className="text-xs flex items-center text-gray-500">
                            <CheckCircle
                              className={`w-3 h-3 mr-1 ${formData.password.length >= 8 ? "text-green-500" : "text-gray-300"}`}
                            />
                            {t("resetPassword.minLength")}
                          </li>
                          <li className="text-xs flex items-center text-gray-500">
                            <CheckCircle
                              className={`w-3 h-3 mr-1 ${formData.password.match(/[a-z]/) ? "text-green-500" : "text-gray-300"}`}
                            />
                            {t("resetPassword.hasLowercase")}
                          </li>
                          <li className="text-xs flex items-center text-gray-500">
                            <CheckCircle
                              className={`w-3 h-3 mr-1 ${formData.password.match(/[A-Z]/) ? "text-green-500" : "text-gray-300"}`}
                            />
                            {t("resetPassword.hasUppercase")}
                          </li>
                          <li className="text-xs flex items-center text-gray-500">
                            <CheckCircle
                              className={`w-3 h-3 mr-1 ${formData.password.match(/[0-9]/) ? "text-green-500" : "text-gray-300"}`}
                            />
                            {t("resetPassword.hasNumber")}
                          </li>
                        </ul>
                      </div>
                    )}
                  </motion.div>

                  {/* Confirm Password */}
                  <motion.div variants={itemVariants}>
                    <label className="block text-sm font-medium mb-2">
                      {t("resetPassword.confirmPassword")}
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            confirmPassword: e.target.value,
                          })
                        }
                        className="w-full pl-10 pr-12 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 outline-none transition"
                        placeholder={t(
                          "resetPassword.confirmPasswordPlaceholder",
                        )}
                        required
                        disabled={!isVerified}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                    {formData.confirmPassword &&
                      formData.password !== formData.confirmPassword && (
                        <p className="mt-2 text-sm text-red-500">
                          {t("resetPassword.passwordMismatch")}
                        </p>
                      )}
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoading || !isVerified}
                    className="w-full py-3 gradient-bg text-white rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      </div>
                    ) : (
                      t("resetPassword.resetPassword")
                    )}
                  </motion.button>
                </form>
              )}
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
                {t("resetPassword.success")}
              </h2>

              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {t("resetPassword.successMessage")}
              </p>

              <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
                {t("resetPassword.redirecting")}
              </p>

              <Link
                href={`/${locale}/login`}
                className="inline-flex items-center justify-center text-primary-600 hover:underline dark:text-primary-400"
              >
                {t("resetPassword.goToLogin")}
              </Link>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
