import { Search, Bell, Settings, User } from "lucide-react";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-3 sm:px-4 md:px-6 py-3 sm:py-4 flex items-center justify-between">
      <div>
        <p className="text-xs sm:text-sm text-gray-500">Good Morning</p>
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Welcome Back!</h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="relative">
          <div className="hidden sm:block">
            <input
              type="text"
              placeholder="Search"
              className="bg-gray-100 border border-gray-300 rounded-lg pl-10 pr-4 py-2 text-sm w-40 md:w-48 lg:w-64"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          </div>
          <button className="sm:hidden p-2 hover:bg-gray-100 rounded-lg">
            <Search size={20} className="text-gray-600" />
          </button>
        </div>

        <button className="p-2 hover:bg-gray-100 rounded-lg">
          <Bell size={20} className="text-gray-600" />
        </button>

        <button className="hidden sm:block p-2 hover:bg-gray-100 rounded-lg">
          <Settings size={20} className="text-gray-600" />
        </button>

        <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-600 flex items-center justify-center">
          <User size={16} className="text-white sm:w-5 sm:h-5" />
        </button>
      </div>
    </header>
  );
}
