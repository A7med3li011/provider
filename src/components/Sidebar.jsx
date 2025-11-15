import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  MessageSquare,
  Shield,
  Send,
  Clock,
  Users,
  Code,
  Webhook,
  FileText,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND } from "../config/constants";

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const location = useLocation();

  const [expandedSections, setExpandedSections] = useState({
    messaging: true,
    senders: true,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    {
      id: "home",
      label: `${BRAND.name} Home`,
      icon: Home,
      path: "/",
    },
    {
      id: "messaging",
      label: "Messaging",
      icon: MessageSquare,
      path: "/messaging",
    },
    {
      id: "whatsappTemplates",
      label: "WhatsApp Templates",
      icon: FileText,
      path: "/whatsapp-templates",
    },
    {
      id: "otp",
      label: "OTP",
      icon: Shield,
      path: "/otp",
    },
    {
      id: "bulkSender",
      label: "Bulk Sender",
      icon: Send,
      path: "/bulk-sender",
    },
    {
      id: "scheduledMessaging",
      label: "Scheduled Messaging",
      icon: Clock,
      path: "/scheduled-messaging",
    },
    {
      id: "contacts",
      label: "Contacts List",
      icon: Users,
      path: "/contacts",
    },
    {
      id: "api",
      label: "API",
      icon: Code,
      path: "/api",
    },
    {
      id: "webhooks",
      label: "Webhooks",
      icon: Webhook,
      path: "/webhooks",
    },
  ];

  const renderMenuItem = (item, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedSections[item.id] || expandedSections[item.label?.toLowerCase()];
    const active = isActive(item.path);

    return (
      <div key={item.id || item.label}>
        {item.expandable ? (
          <button
            onClick={() => toggleSection(item.id || item.label?.toLowerCase())}
            className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-all rounded-lg mx-2 ${
              level > 0 ? "pl-8" : ""
            } ${
              active
                ? "bg-white/10 text-white backdrop-blur-sm"
                : "text-gray-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3">
              {item.icon && <item.icon className="w-4 h-4" />}
              {!isCollapsed && <span>{item.label}</span>}
            </div>
            {!isCollapsed && (
              <span>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </span>
            )}
          </button>
        ) : (
          <Link
            to={item.path}
            className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-all rounded-lg mx-2 my-1 ${
              level > 0 ? "pl-8" : ""
            } ${
              active
                ? "bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] text-white shadow-xl shadow-[#47b5ff]/30 backdrop-blur-sm"
                : "text-gray-300 hover:bg-white/5 hover:text-white hover:shadow-lg"
            }`}
          >
            {item.icon && <item.icon className="w-4 h-4" />}
            {!isCollapsed && <span className="font-medium">{item.label}</span>}
          </Link>
        )}

        {/* Render children */}
        <AnimatePresence>
          {hasChildren && isExpanded && !isCollapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              {item.children.map((child) => renderMenuItem(child, level + 1))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 64 : 256 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="relative h-screen sticky top-0 flex flex-col overflow-hidden"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#09131a] via-[#0d1f2d] to-[#47b5ff]/20 -z-10" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 -left-20 w-40 h-40 bg-[#47b5ff] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-40 h-40 bg-[#47b5ff] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000"></div>
      </div>

      {/* Glass effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#09131a]/50 to-[#09131a]/80 backdrop-blur-sm -z-10" />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col h-full border-r border-white/10 shadow-2xl">
        {/* Logo and toggle */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-white/10 bg-black/20 backdrop-blur-md">
          {!isCollapsed ? (
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src={BRAND.logo}
                alt={BRAND.name}
                className="w-9 h-9 object-contain drop-shadow-lg"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="w-9 h-9 bg-gradient-to-br from-[#47b5ff] to-[#3a9de6] rounded-xl hidden items-center justify-center shadow-xl shadow-[#47b5ff]/40">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg bg-gradient-to-r from-[#47b5ff] via-white to-[#47b5ff] bg-clip-text text-transparent drop-shadow-lg">
                  {BRAND.name}
                </span>
                <span className="text-[10px] text-gray-400 font-medium tracking-wider uppercase">
                  Dashboard
                </span>
              </div>
            </Link>
          ) : (
            <Link to="/" className="flex items-center justify-center w-full group">
              <img
                src={BRAND.logo}
                alt={BRAND.name}
                className="w-9 h-9 object-contain drop-shadow-lg group-hover:scale-110 transition-transform"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="w-9 h-9 bg-gradient-to-br from-[#47b5ff] to-[#3a9de6] rounded-xl hidden items-center justify-center shadow-xl shadow-[#47b5ff]/40 group-hover:scale-110 transition-transform">
                <Home className="w-5 h-5 text-white" />
              </div>
            </Link>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 hover:bg-white/10 rounded-lg transition-all hover:shadow-lg ml-auto backdrop-blur-sm"
          >
            <ChevronLeft
              className={`w-4 h-4 text-gray-300 transition-transform ${isCollapsed ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        {/* Menu items */}
        <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {menuItems.map((item) => renderMenuItem(item))}
        </nav>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
