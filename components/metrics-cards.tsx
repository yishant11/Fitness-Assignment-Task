import { Zap, Flame, Footprints } from 'lucide-react'

export function MetricsCards() {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-gradient-to-br from-teal-400 to-teal-500 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl">⏱️</span>
        </div>
        <h3 className="text-sm font-medium mb-1">Workout</h3>
        <p className="text-2xl font-bold">46 min</p>
      </div>
      
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl">🔥</span>
        </div>
        <h3 className="text-sm font-medium mb-1">Calories</h3>
        <p className="text-2xl font-bold">1200 kcal</p>
      </div>
      
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl">👟</span>
        </div>
        <h3 className="text-sm font-medium mb-1">Steps</h3>
        <p className="text-2xl font-bold">2250 steps</p>
      </div>
    </div>
  )
}
