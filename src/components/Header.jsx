import { useState } from "react";
import { HelpCircle, Grid3x3, ChevronDown, User } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import NotificationDropdown from "./NotificationDropdown";
import { BRAND } from "../config/constants";

const Header = () => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-10 shadow-sm">
      {/* Left side - Account selector */}
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          <span className="font-medium text-gray-900">My first {BRAND.name} account</span>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </button>
        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#47b5ff]/10 to-[#3a9de6]/10 rounded-lg border border-[#47b5ff]/20">
          <span className="text-sm text-gray-600">Trial:</span>
          <span className="font-bold text-[#47b5ff] text-base">$15.50</span>
          <button className="ml-2 px-3 py-1 bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] text-white text-sm font-medium rounded-md hover:shadow-lg hover:shadow-[#47b5ff]/30 transition-all">
            Upgrade
          </button>
        </div>
      </div>

      {/* Right side - Actions */}
      <div className="flex items-center gap-3">
        {/* Language Switcher */}
        <LanguageSwitcher />

        {/* Admin dropdown */}
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          <span className="text-sm font-medium text-gray-700">Admin</span>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </button>

        {/* Notifications */}
        <NotificationDropdown />

        {/* Help */}
        <button className="p-2 rounded-lg hover:bg-gray-50 transition-colors">
          <HelpCircle className="w-5 h-5 text-gray-600" />
        </button>

        {/* Apps grid */}
        <button className="p-2 rounded-lg hover:bg-gray-50 transition-colors">
          <Grid3x3 className="w-5 h-5 text-gray-600" />
        </button>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#47b5ff] to-[#3a9de6] flex items-center justify-center text-white font-semibold text-sm">
              <User className="w-5 h-5" />
            </div>
          </button>

          {/* User dropdown menu */}
          {isUserMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 overflow-hidden">
              <button className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                Profile
              </button>
              <button className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                Settings
              </button>
              <hr className="my-1 border-gray-200" />
              <button className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
