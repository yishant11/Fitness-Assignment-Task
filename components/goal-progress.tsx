'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Mon', Workout: 80, Calories: 60, Steps: 40 },
  { name: 'Tue', Workout: 70, Calories: 50, Steps: 30 },
  { name: 'Wed', Workout: 90, Calories: 75, Steps: 60 },
  { name: 'Thu', Workout: 85, Calories: 65, Steps: 45 },
  { name: 'Fri', Workout: 95, Calories: 85, Steps: 70 },
  { name: 'Sat', Workout: 70, Calories: 55, Steps: 35 },
  { name: 'Sun', Workout: 80, Calories: 65, Steps: 50 },
]

export function GoalProgress() {
  return (
    <div className="bg-white rounded-lg p-6 mb-6 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Goal Progress</h2>
        <button className="text-gray-600 border border-gray-300 rounded-lg px-3 py-1 text-sm ">
          Weekly ▼
        </button>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip />
          <Legend />
          <Bar dataKey="Workout" fill="#0099FF" />
          <Bar dataKey="Calories" fill="#FF9500" />
          <Bar dataKey="Steps" fill="#8B5CF6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
