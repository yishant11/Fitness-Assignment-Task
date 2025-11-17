export function Goals() {
  const goals = [
    { name: 'ABS 6 Stretch', date: 'Saturday, April 10 | 08:30 AM', duration: '20 Minjutry' },
    { name: 'Push Up', date: 'Sunday, April 10 | 09:00 AM', duration: '50 Sets/day' },
  ]

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">Goals</h3>
        <a href="#" className="text-orange-500 text-sm font-medium hover:underline">View All ›</a>
      </div>
      
      <div className="space-y-3">
        {goals.map((goal, idx) => (
          <div key={idx} className="bg-white shadow-md rounded-lg p-3">
            <p className="text-sm font-semibold text-gray-900 mb-1">{goal.name}</p>
            <p className="text-xs text-gray-600 mb-2">{goal.date}</p>
            <span className="inline-block bg-orange-100 text-orange-600 text-xs font-medium px-2 py-1 rounded">
              {goal.duration}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
