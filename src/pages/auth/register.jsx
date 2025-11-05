import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff, User, Mail, Phone, Lock } from "lucide-react";
import { handleRegister } from "../../services/api";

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
    console.log("Form values:", values);
    const data = {
      email: values.email,
      name: values.name,
      phoneNumber: values.phoneNumber,
      userName: values.username,
      password: values.password,
    };

    const res = await handleRegister(data);
    console.log(res);
    // Add your registration logic here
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
            {t("auth.join_today")}
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] p-10 border border-gray-100"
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
                {/* Row 1: Name & Username */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name Field */}
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-[#09131a] mb-2"
                    >
                      {t("auth.full_name")}
                    </label>
                    <div className="relative group">
                      <User
                        className={`absolute ${
                          isRTL ? "right-3" : "left-3"
                        } top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[#47b5ff] transition-colors`}
                      />
                      <Field
                        type="text"
                        name="name"
                        id="name"
                        className={`w-full ${
                          isRTL ? "pr-11 pl-4" : "pl-11 pr-4"
                        } py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/20 focus:border-[#47b5ff] transition-all duration-200 bg-gray-50 hover:bg-white ${
                          errors.name && touched.name
                            ? "border-red-400 bg-red-50"
                            : "border-gray-200"
                        }`}
                        placeholder={t("auth.name_placeholder")}
                      />
                    </div>
                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-red-500 text-xs mt-1.5 font-medium"
                    />
                  </motion.div>

                  {/* Username Field */}
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="username"
                      className="block text-sm font-semibold text-[#09131a] mb-2"
                    >
                      {t("auth.username")}
                    </label>
                    <div className="relative group">
                      <User
                        className={`absolute ${
                          isRTL ? "right-3" : "left-3"
                        } top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[#47b5ff] transition-colors`}
                      />
                      <Field
                        type="text"
                        name="username"
                        id="username"
                        className={`w-full ${
                          isRTL ? "pr-11 pl-4" : "pl-11 pr-4"
                        } py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/20 focus:border-[#47b5ff] transition-all duration-200 bg-gray-50 hover:bg-white ${
                          errors.username && touched.username
                            ? "border-red-400 bg-red-50"
                            : "border-gray-200"
                        }`}
                        placeholder={t("auth.username_placeholder")}
                      />
                    </div>
                    <ErrorMessage
                      name="username"
                      component="div"
                      className="text-red-500 text-xs mt-1.5 font-medium"
                    />
                  </motion.div>
                </div>

                {/* Row 2: Email & Phone Number */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Email Field */}
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-[#09131a] mb-2"
                    >
                      {t("auth.email_address")}
                    </label>
                    <div className="relative group">
                      <Mail
                        className={`absolute ${
                          isRTL ? "right-3" : "left-3"
                        } top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[#47b5ff] transition-colors`}
                      />
                      <Field
                        type="email"
                        name="email"
                        id="email"
                        className={`w-full ${
                          isRTL ? "pr-11 pl-4" : "pl-11 pr-4"
                        } py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/20 focus:border-[#47b5ff] transition-all duration-200 bg-gray-50 hover:bg-white ${
                          errors.email && touched.email
                            ? "border-red-400 bg-red-50"
                            : "border-gray-200"
                        }`}
                        placeholder={t("auth.email_placeholder")}
                      />
                    </div>
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-500 text-xs mt-1.5 font-medium"
                    />
                  </motion.div>

                  {/* Phone Number Field */}
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-sm font-semibold text-[#09131a] mb-2"
                    >
                      {t("auth.phone_number")}
                    </label>
                    <div className="relative group">
                      <Phone
                        className={`absolute ${
                          isRTL ? "right-3" : "left-3"
                        } top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[#47b5ff] transition-colors`}
                      />
                      <Field
                        type="tel"
                        name="phoneNumber"
                        id="phoneNumber"
                        className={`w-full ${
                          isRTL ? "pr-11 pl-4" : "pl-11 pr-4"
                        } py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/20 focus:border-[#47b5ff] transition-all duration-200 bg-gray-50 hover:bg-white ${
                          errors.phoneNumber && touched.phoneNumber
                            ? "border-red-400 bg-red-50"
                            : "border-gray-200"
                        }`}
                        placeholder={t("auth.phone_placeholder")}
                      />
                    </div>
                    <ErrorMessage
                      name="phoneNumber"
                      component="div"
                      className="text-red-500 text-xs mt-1.5 font-medium"
                    />
                  </motion.div>
                </div>

                {/* Row 3: Password & Confirm Password */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Password Field */}
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="password"
                      className="block text-sm font-semibold text-[#09131a] mb-2"
                    >
                      {t("auth.password")}
                    </label>
                    <div className="relative group">
                      <Lock
                        className={`absolute ${
                          isRTL ? "right-3" : "left-3"
                        } top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[#47b5ff] transition-colors`}
                      />
                      <Field
                        type={showPassword ? "text" : "password"}
                        name="password"
                        id="password"
                        className={`w-full ${
                          isRTL ? "pr-11 pl-14" : "pl-11 pr-14"
                        } py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/20 focus:border-[#47b5ff] transition-all duration-200 bg-gray-50 hover:bg-white ${
                          errors.password && touched.password
                            ? "border-red-400 bg-red-50"
                            : "border-gray-200"
                        }`}
                        placeholder={t("auth.password_placeholder")}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className={`absolute ${
                          isRTL ? "left-3" : "right-3"
                        } top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#47b5ff] transition-colors focus:outline-none`}
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                    <ErrorMessage
                      name="password"
                      component="div"
                      className="text-red-500 text-xs mt-1.5 font-medium"
                    />
                  </motion.div>

                  {/* Confirm Password Field */}
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="confirmPassword"
                      className="block text-sm font-semibold text-[#09131a] mb-2"
                    >
                      {t("auth.confirm_password")}
                    </label>
                    <div className="relative group">
                      <Lock
                        className={`absolute ${
                          isRTL ? "right-3" : "left-3"
                        } top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[#47b5ff] transition-colors`}
                      />
                      <Field
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        id="confirmPassword"
                        className={`w-full ${
                          isRTL ? "pr-11 pl-14" : "pl-11 pr-14"
                        } py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/20 focus:border-[#47b5ff] transition-all duration-200 bg-gray-50 hover:bg-white ${
                          errors.confirmPassword && touched.confirmPassword
                            ? "border-red-400 bg-red-50"
                            : "border-gray-200"
                        }`}
                        placeholder={t("auth.password_placeholder")}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className={`absolute ${
                          isRTL ? "left-3" : "right-3"
                        } top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#47b5ff] transition-colors focus:outline-none`}
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                    <ErrorMessage
                      name="confirmPassword"
                      component="div"
                      className="text-red-500 text-xs mt-1.5 font-medium"
                    />
                  </motion.div>
                </div>

                {/* Submit Button */}
                <motion.div variants={itemVariants} className="pt-2">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                    className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg shadow-lg transition-all duration-300 ${
                      isSubmitting
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-[#47b5ff] to-[#3da5ef] hover:shadow-[0_10px_30px_-10px_rgba(71,181,255,0.6)] hover:from-[#3da5ef] hover:to-[#47b5ff]"
                    }`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="animate-spin h-5 w-5"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        {t("auth.creating_account")}
                      </span>
                    ) : (
                      t("auth.create_account")
                    )}
                  </motion.button>
                </motion.div>
              </Form>
            )}
          </Formik>

          <motion.div variants={itemVariants} className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              {t("auth.already_have_account")}{" "}
              <a
                href="/login"
                className="text-[#47b5ff] hover:text-[#3da5ef] font-bold transition-colors hover:underline"
              >
                {t("auth.sign_in")}
              </a>
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
