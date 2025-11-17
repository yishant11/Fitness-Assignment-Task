export function FoodTable() {
  const foods = [
    { food: '🌯', meal: 'Burrito', calories: 'Pizza Burger', priorities: 'Receiving', carbs: '01:00 AM', proteins: '20 gm' },
    { food: '🍔', meal: 'Burger', calories: 'Pizza Burger', priorities: 'Receiving', carbs: '01:00 AM', proteins: '20 gm' },
  ]

  return (
    <div className="bg-white rounded-lg p-6 shadow-md">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Food</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left text-sm font-semibold text-gray-600 pb-3">Food</th>
              <th className="text-left text-sm font-semibold text-gray-600 pb-3">Meal</th>
              <th className="text-left text-sm font-semibold text-gray-600 pb-3">Calories</th>
              <th className="text-left text-sm font-semibold text-gray-600 pb-3">Priorities</th>
              <th className="text-left text-sm font-semibold text-gray-600 pb-3">Carbs</th>
            </tr>
          </thead>
          <tbody>
            {foods.map((item, idx) => (
              <tr key={idx} className="border-b border-gray-100 bg-white shadow-md">
                <td className="text-2xl py-4">{item.food}</td>
                <td className="text-sm text-gray-600 py-4">{item.meal}</td>
                <td className="text-sm text-gray-600 py-4">{item.calories}</td>
                <td className="text-sm text-gray-600 py-4">{item.priorities}</td>
                <td className="text-sm text-gray-600 py-4">{item.carbs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
