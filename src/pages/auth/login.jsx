import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { BRAND } from "../../config/constants";
import { Link } from "react-router-dom";

export default function Login() {
  const { t, i18n } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const isRTL = i18n.language === "ar";

  // Update document direction based on language
  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [isRTL, i18n.language]);

  // Dynamic validation schema with translations
  const LoginSchema = Yup.object().shape({
    email: Yup.string()
      .email(t("errors.email_invalid"))
      .required(t("errors.email_required")),
    password: Yup.string()
      .min(8, t("errors.password_min"))
      .required(t("errors.password_required")),
  });

  const handleSubmit = (values, { setSubmitting }) => {
    console.log("Login values:", values);
    // Add your login logic here
    setTimeout(() => {
      setSubmitting(false);
    }, 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: isRTL ? 20 : -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#09131a] via-[#0d1f2d] to-[#47b5ff] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#47b5ff] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#47b5ff] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-md w-full relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-white mb-3 tracking-tight">
            {t("auth.welcome_back")}
          </h1>
          <p className="text-gray-200 text-lg font-light">
            {t("auth.login_subtitle")} {BRAND.name}
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-gray-100"
        >
          <Formik
            initialValues={{ email: "", password: "", rememberMe: false }}
            validationSchema={LoginSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, errors, touched }) => (
              <Form className="space-y-6">
                {/* Email Field */}
                <motion.div variants={itemVariants}>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    {t("auth.email")}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <Field
                      id="email"
                      name="email"
                      type="email"
                      className={`block w-full pl-12 pr-4 py-3.5 border-2 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all ${
                        errors.email && touched.email
                          ? "border-red-400 bg-red-50/50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      placeholder={t("auth.email_placeholder")}
                    />
                  </div>
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="mt-2 text-sm text-red-600"
                  />
                </motion.div>

                {/* Password Field */}
                <motion.div variants={itemVariants}>
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    {t("auth.password")}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <Field
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      className={`block w-full pl-12 pr-12 py-3.5 border-2 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all ${
                        errors.password && touched.password
                          ? "border-red-400 bg-red-50/50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      placeholder={t("auth.password_placeholder")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="mt-2 text-sm text-red-600"
                  />
                </motion.div>

                {/* Remember Me and Forgot Password */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center justify-between"
                >
                  <label className="flex items-center cursor-pointer group">
                    <Field
                      type="checkbox"
                      name="rememberMe"
                      className="h-4 w-4 text-[#47b5ff] border-gray-300 rounded focus:ring-[#47b5ff] cursor-pointer"
                    />
                    <span className="ml-2 text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                      {t("auth.remember_me")}
                    </span>
                  </label>
                  <a
                    href="#"
                    className="text-sm font-semibold text-[#47b5ff] hover:text-[#3a9de6] transition-colors"
                  >
                    {t("auth.forgot_password")}
                  </a>
                </motion.div>

                {/* Submit Button */}
                <motion.div variants={itemVariants}>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] hover:shadow-xl hover:shadow-[#47b5ff]/50 focus:outline-none focus:ring-4 focus:ring-[#47b5ff]/50 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? t("auth.signing_in") : t("auth.sign_in")}
                  </motion.button>
                </motion.div>

                {/* Sign Up Link */}
                <motion.div
                  variants={itemVariants}
                  className="text-center pt-4 border-t border-gray-200"
                >
                  <p className="text-sm text-gray-600">
                    {t("auth.no_account")}{" "}
                    <Link
                      to="/register"
                      className="font-semibold text-[#47b5ff] hover:text-[#3a9de6] transition-colors"
                    >
                      {t("auth.sign_up")}
                    </Link>
                  </p>
                </motion.div>
              </Form>
            )}
          </Formik>
        </motion.div>

        {/* Footer */}
        <motion.div variants={itemVariants} className="mt-8 text-center">
          <p className="text-sm text-gray-200">
            © 2024 {BRAND.name}. All rights reserved.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
