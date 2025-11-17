export function PremiumBanner() {
  return (
    <div className="bg-gradient-to-br from-[#7C6DD7] to-[#C4BAFF] rounded-lg p-4 text-white relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="text-lg font-bold mb-2">
          50% off on Premium Membership
        </h3>
        <p className="text-sm text-purple-100 mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2 rounded-lg text-sm">
          Upgrade
        </button>
      </div>

      {/* Replace emoji with image */}
      <div className="absolute right-0 bottom-0 w-24 h-24 opacity-40">
        <img
          src="/premium.svg" // <-- change this to your actual image name
          alt="Premium Icon"
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
}
