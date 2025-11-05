import { useTranslation } from "react-i18next";
import { AlertTriangle, MessageSquare, Phone, BarChart3, Settings2 } from "lucide-react";
import { BRAND } from "../config/constants";
import { motion } from "framer-motion";

const Dashboard = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto"
    >
      {/* Warning Banner */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-orange-500 rounded-xl p-6 mb-6 flex items-start gap-4 shadow-sm"
      >
        <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Please upgrade your account to submit a WhatsApp Sender
          </h2>
          <p className="text-gray-700 mb-4">
            Looks like you are on a trial account. A paid account is required to submit a WhatsApp Sender.
          </p>
          <button className="bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] hover:shadow-lg hover:shadow-[#47b5ff]/30 text-white px-6 py-2.5 rounded-lg font-medium transition-all">
            Upgrade {BRAND.name} account →
          </button>
        </div>
      </motion.div>

      {/* Welcome Section */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6"
      >
        <h1 className="text-3xl font-bold bg-gradient-to-r from-[#09131a] to-[#47b5ff] bg-clip-text text-transparent mb-4">
          Welcome to Your Dashboard
        </h1>
        <p className="text-gray-600 mb-6">
          This is your main dashboard where you can manage all your messaging services, monitor usage, and configure settings.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-gradient-to-br from-[#47b5ff]/10 to-[#3a9de6]/10 p-6 rounded-xl border-2 border-[#47b5ff]/20 shadow-sm hover:shadow-lg hover:shadow-[#47b5ff]/20 transition-all cursor-pointer"
          >
            <h3 className="text-sm font-medium text-gray-700 mb-2">Total Messages</h3>
            <p className="text-4xl font-bold bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] bg-clip-text text-transparent">
              1,234
            </p>
            <p className="text-sm text-[#47b5ff] mt-2 font-medium">+12% from last month</p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border-2 border-emerald-200 shadow-sm hover:shadow-lg hover:shadow-emerald-200 transition-all cursor-pointer"
          >
            <h3 className="text-sm font-medium text-gray-700 mb-2">Active Numbers</h3>
            <p className="text-4xl font-bold text-emerald-600">5</p>
            <p className="text-sm text-emerald-600 mt-2 font-medium">2 SMS, 3 WhatsApp</p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-gradient-to-br from-[#0d1f2d]/5 to-[#09131a]/10 p-6 rounded-xl border-2 border-gray-300 shadow-sm hover:shadow-lg hover:shadow-gray-300 transition-all cursor-pointer"
          >
            <h3 className="text-sm font-medium text-gray-700 mb-2">Account Balance</h3>
            <p className="text-4xl font-bold text-[#47b5ff]">$15.50</p>
            <p className="text-sm text-gray-600 mt-2 font-medium">Trial account</p>
          </motion.div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-8"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="p-6 border-2 border-gray-200 rounded-xl hover:border-[#47b5ff] hover:bg-gradient-to-br hover:from-[#47b5ff]/5 hover:to-[#3a9de6]/5 transition-all text-left group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#47b5ff]/0 to-[#3a9de6]/0 group-hover:from-[#47b5ff]/10 group-hover:to-[#3a9de6]/10 transition-all" />
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-[#47b5ff] to-[#3a9de6] rounded-lg flex items-center justify-center mb-3 shadow-lg">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-[#47b5ff] transition-colors">
                Send SMS
              </h3>
              <p className="text-sm text-gray-600">Send a text message quickly</p>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="p-6 border-2 border-gray-200 rounded-xl hover:border-[#47b5ff] hover:bg-gradient-to-br hover:from-[#47b5ff]/5 hover:to-[#3a9de6]/5 transition-all text-left group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#47b5ff]/0 to-[#3a9de6]/0 group-hover:from-[#47b5ff]/10 group-hover:to-[#3a9de6]/10 transition-all" />
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mb-3 shadow-lg">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-[#47b5ff] transition-colors">
                WhatsApp Message
              </h3>
              <p className="text-sm text-gray-600">Send a WhatsApp message</p>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="p-6 border-2 border-gray-200 rounded-xl hover:border-[#47b5ff] hover:bg-gradient-to-br hover:from-[#47b5ff]/5 hover:to-[#3a9de6]/5 transition-all text-left group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#47b5ff]/0 to-[#3a9de6]/0 group-hover:from-[#47b5ff]/10 group-hover:to-[#3a9de6]/10 transition-all" />
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-500 rounded-lg flex items-center justify-center mb-3 shadow-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-[#47b5ff] transition-colors">
                View Analytics
              </h3>
              <p className="text-sm text-gray-600">Check your message stats</p>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="p-6 border-2 border-gray-200 rounded-xl hover:border-[#47b5ff] hover:bg-gradient-to-br hover:from-[#47b5ff]/5 hover:to-[#3a9de6]/5 transition-all text-left group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#47b5ff]/0 to-[#3a9de6]/0 group-hover:from-[#47b5ff]/10 group-hover:to-[#3a9de6]/10 transition-all" />
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-700 rounded-lg flex items-center justify-center mb-3 shadow-lg">
                <Settings2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-[#47b5ff] transition-colors">
                Settings
              </h3>
              <p className="text-sm text-gray-600">Configure your account</p>
            </div>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
