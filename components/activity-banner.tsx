export function ActivityBanner() {
  return (
    <div className="bg-gradient-to-r from-orange-500 to-orange-400 rounded-xl px-4 mb-6 py-12 text-white relative overflow-hidden">
      <div className="relative z-10 w-md">
        <h2 className="text-2xl font-bold mb-2">Track Your Daily Activities</h2>
        <p className="text-sm text-orange-50">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>
      <div className="absolute right-8 overflow-hidden top-0 w-54 h-full">
        <img
          src="/monimg.svg?height=200&width=286"
          alt="Woman exercising"
          className="object-cover w-full h-full"
        />
      </div>
    </div>
  );
}
