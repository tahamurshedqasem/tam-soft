// app/loading.js
"use client";

import { useEffect, useState } from "react";

export default function Loading() {
  const [message, setMessage] = useState("جاري التحميل...");

  useEffect(() => {
    // تغيير الرسالة حسب لغة المتصفح
    const userLang = navigator.language || "en";
    if (userLang.startsWith("ar")) {
      setMessage("جاري التحميل...");
    } else {
      setMessage("Loading...");
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
      <div className="text-center">
        {/* Logo مع حركة دوران */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          {/* الخلفية المتدرجة */}
          <div className="absolute inset-0 gradient-bg rounded-2xl animate-pulse"></div>

          {/* حرف T في المنتصف */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl font-bold text-white">TS</span>
          </div>

          {/* دائرة دوارة */}
          <div className="absolute -inset-4 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>

          {/* دوائر صغيرة دوارة */}
          <div
            className="absolute -inset-8 border-2 border-primary-300 border-b-transparent rounded-full animate-spin"
            style={{ animationDuration: "3s" }}
          ></div>
        </div>

        {/* نص التحميل */}
        <h2 className="text-3xl font-bold gradient-text mb-3">Tam Soft</h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg">{message}</p>

        {/* شريط تقدم متحرك */}
        <div className="w-48 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mt-6 mx-auto">
          <div className="h-full gradient-bg rounded-full animate-progress"></div>
        </div>

        {/* نقاط متحركة */}
        <div className="flex justify-center space-x-2 mt-4">
          <div
            className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"
            style={{ animationDelay: "0s" }}
          ></div>
          <div
            className="w-2 h-2 bg-primary-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
          <div
            className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"
            style={{ animationDelay: "0.4s" }}
          ></div>
        </div>
      </div>
    </div>
  );
}
