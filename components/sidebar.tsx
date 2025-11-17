import { LayoutGrid, Dumbbell, Apple, Target, Calendar, TrendingUp, HelpCircle, LogOut } from 'lucide-react'

export function Sidebar() {
  return (
    <aside className="w-48 bg-white border-r border-gray-200 p-4 flex flex-col h-screen">
      <div className="mb-6 ">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-2xl text-center font-bold text-orange-500">Fitness</span>
          <span className="text-2xl">💪</span>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        <nav className="space-y-2">
        <div className="mb-4">
          <button className="w-full flex items-center gap-2 bg-orange-500 text-white rounded-lg px-3 py-2 text-sm font-medium">
            <LayoutGrid size={18} />
            <span>Overview</span>
          </button>
        </div>
        
        <div className="space-y-3">
          <button className="w-full flex items-center gap-2 text-gray-600 hover:bg-gray-100 rounded-lg px-3 py-2 text-sm">
            <Dumbbell size={18} />
            <span className="hidden sm:inline">Workout</span>
          </button>
          
          <button className="w-full flex items-center gap-2 text-gray-600 hover:bg-gray-100 rounded-lg px-3 py-2 text-sm">
            <Apple size={18} />
            <span className="hidden sm:inline">Diet Plan</span>
          </button>
          
          <button className="w-full flex items-center gap-2 text-gray-600 hover:bg-gray-100 rounded-lg px-3 py-2 text-sm">
            <Target size={18} />
            <span className="hidden sm:inline">Goals</span>
          </button>
          
          <button className="w-full flex items-center gap-2 text-gray-600 hover:bg-gray-100 rounded-lg px-3 py-2 text-sm">
            <Calendar size={18} />
            <span className="hidden sm:inline">My Schedule</span>
          </button>
          
          <button className="w-full flex items-center gap-2 text-gray-600 hover:bg-gray-100 rounded-lg px-3 py-2 text-sm">
            <TrendingUp size={18} />
            <span className="hidden sm:inline">Progress</span>
          </button>
        </div>
        </nav>
      </div>
      
      <div className="mt-auto space-y-1 border-t border-gray-200 pt-4">
        <button className="w-full flex items-center gap-2 text-gray-600 hover:bg-gray-100 rounded-lg px-3 py-2 text-sm">
          <HelpCircle size={18} />
          <span className="hidden sm:inline">Help</span>
        </button>
        
        <button className="w-full flex items-center gap-2 text-gray-600 hover:bg-gray-100 rounded-lg px-3 py-2 text-sm">
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </aside>
  )
}
