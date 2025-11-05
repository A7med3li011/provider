import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff, User, Mail, Phone, Lock, UserCircle } from "lucide-react";
import { handleRegister } from "../../services/api";
import { BRAND } from "../../config/constants";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Register() {
  const { t, i18n } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const isRTL = i18n.language === "ar";

  // Update document direction based on language
  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [isRTL, i18n.language]);

  // Dynamic validation schema with translations
  const RegisterSchema = Yup.object().shape({
    name: Yup.string()
      .min(2, t("errors.name_min"))
      .max(50, t("errors.name_max"))
      .required(t("errors.name_required")),
    username: Yup.string()
      .min(3, t("errors.username_min"))
      .max(20, t("errors.username_max"))
      .matches(/^[a-zA-Z0-9_]+$/, t("errors.username_pattern"))
      .required(t("errors.username_required")),
    email: Yup.string()
      .email(t("errors.email_invalid"))
      .required(t("errors.email_required")),
    phoneNumber: Yup.string()
      .matches(/^[0-9]{10,15}$/, t("errors.phone_pattern"))
      .required(t("errors.phone_required")),
    password: Yup.string()
      .min(8, t("errors.password_min"))
      .matches(/[a-z]/, t("errors.password_lowercase"))
      .matches(/[A-Z]/, t("errors.password_uppercase"))
      .matches(/[0-9]/, t("errors.password_number"))
      .required(t("errors.password_required")),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], t("errors.confirm_password_match"))
      .required(t("errors.confirm_password_required")),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const data = {
        email: values.email,
        name: values.name,
        phoneNumber: values.phoneNumber,
        userName: values.username,
        password: values.password,
      };

      const res = await handleRegister(data);
      console.log(res);
      toast.success(t("auth.registration_success"));
    } catch (error) {
      toast.error(error.message || t("errors.registration_failed"));
      console.error("Registration error:", error);
    } finally {
      setSubmitting(false);
    }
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
        className="sm:w-2/3 w-full relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-white mb-3 tracking-tight">
            {t("auth.create_account")}
          </h1>
          <p className="text-gray-200 text-lg font-light">
            {t("auth.join")} {BRAND.name} {t("auth.register_subtitle")}
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-gray-100"
        >
          <Formik
            initialValues={{
              name: "",
              username: "",
              email: "",
              phoneNumber: "",
              password: "",
              confirmPassword: "",
            }}
            validationSchema={RegisterSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, errors, touched }) => (
              <Form className="space-y-6">
                {/* Grid layout for name and username */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      {t("auth.name")}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <Field
                        id="name"
                        name="name"
                        type="text"
                        className={`block w-full pl-12 pr-4 py-3.5 border-2 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all ${
                          errors.name && touched.name
                            ? "border-red-400 bg-red-50/50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        placeholder={t("auth.name_placeholder")}
                      />
                    </div>
                    <ErrorMessage
                      name="name"
                      component="div"
                      className="mt-2 text-sm text-red-600"
                    />
                  </motion.div>

                  {/* Username Field */}
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="username"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      {t("auth.username")}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <UserCircle className="h-5 w-5 text-gray-400" />
                      </div>
                      <Field
                        id="username"
                        name="username"
                        type="text"
                        className={`block w-full pl-12 pr-4 py-3.5 border-2 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all ${
                          errors.username && touched.username
                            ? "border-red-400 bg-red-50/50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        placeholder={t("auth.username_placeholder")}
                      />
                    </div>
                    <ErrorMessage
                      name="username"
                      component="div"
                      className="mt-2 text-sm text-red-600"
                    />
                  </motion.div>
                </div>

                {/* Grid layout for email and phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

                  {/* Phone Field */}
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      {t("auth.phone")}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Phone className="h-5 w-5 text-gray-400" />
                      </div>
                      <Field
                        id="phoneNumber"
                        name="phoneNumber"
                        type="tel"
                        className={`block w-full pl-12 pr-4 py-3.5 border-2 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all ${
                          errors.phoneNumber && touched.phoneNumber
                            ? "border-red-400 bg-red-50/50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        placeholder={t("auth.phone_placeholder")}
                      />
                    </div>
                    <ErrorMessage
                      name="phoneNumber"
                      component="div"
                      className="mt-2 text-sm text-red-600"
                    />
                  </motion.div>
                </div>

                {/* Grid layout for passwords */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

                  {/* Confirm Password Field */}
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="confirmPassword"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      {t("auth.confirm_password")}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <Field
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        className={`block w-full pl-12 pr-12 py-3.5 border-2 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all ${
                          errors.confirmPassword && touched.confirmPassword
                            ? "border-red-400 bg-red-50/50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        placeholder={t("auth.confirm_password_placeholder")}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                    <ErrorMessage
                      name="confirmPassword"
                      component="div"
                      className="mt-2 text-sm text-red-600"
                    />
                  </motion.div>
                </div>

                {/* Submit Button */}
                <motion.div variants={itemVariants} className="pt-2">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] hover:shadow-xl hover:shadow-[#47b5ff]/50 focus:outline-none focus:ring-4 focus:ring-[#47b5ff]/50 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? t("auth.creating_account") : t("auth.create_account")}
                  </motion.button>
                </motion.div>

                {/* Sign In Link */}
                <motion.div
                  variants={itemVariants}
                  className="text-center pt-4 border-t border-gray-200"
                >
                  <p className="text-sm text-gray-600">
                    {t("auth.have_account")}{" "}
                    <Link
                      to="/login"
                      className="font-semibold text-[#47b5ff] hover:text-[#3a9de6] transition-colors"
                    >
                      {t("auth.sign_in")}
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
