export function MySchedule() {
  const schedule = [
    {
      day: "Monday",
      exercise: "Stretches",
      time: "AT 08:00",
      duration: "30 Secs",
      img: "/monimg.svg",
    },
    {
      day: "Tuesday",
      exercise: "Back Stretch",
      time: "AT 08:00",
      duration: "10 Round",
      img: "/tueimg2.svg",
    },
    {
      day: "Wednesday",
      exercise: "Yoga",
      time: "AT 08:00",
      duration: "30 min",
      img: "/wedimg.svg",
    },
  ];

  return (
    <div className="bg-white rounded-lg p-4 shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">My Schedule</h3>
        <a
          href="#"
          className="text-orange-500 text-sm font-medium hover:underline"
        >
          View All ›
        </a>
      </div>

      <div className="space-y-3">
        {schedule.map((item, idx) => (
          <div key={idx} className="bg-white shadow-md rounded-lg p-3">
            <div className="flex items-center gap-3 mb-2">
              <img src={item.img} alt={item.exercise} className="w-10 h-10" />

              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {item.day}
                </p>
                <p className="text-xs text-gray-600">{item.exercise}</p>
              </div>
            </div>

            <div className="flex justify-between text-xs text-gray-600">
              <span>{item.time}</span>
              <span className="text-orange-500 font-medium">
                {item.duration}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
