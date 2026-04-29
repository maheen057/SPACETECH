export default function Dashboard() {
  return (
    <div className="min-h-full flex flex-col">
      {/* Title */}
      <h1 className="text-4xl font-bold text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]">
        Space Debris Monitoring Dashboard
      </h1>

      <p className="text-gray-400 mt-2">
        Real-time orbital debris tracking and AI-powered collision prediction
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
        {/* Card 1 */}
        <div className="bg-gray-900/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-gray-800 hover:scale-105 transition duration-300">
          <h2 className="text-lg text-gray-400">Total Debris Objects</h2>
          <p className="text-4xl font-bold text-red-400 mt-3">27,450</p>
        </div>

        {/* Card 2 */}
        <div className="bg-gray-900/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-gray-800 hover:scale-105 transition duration-300">
          <h2 className="text-lg text-gray-400">High Risk Objects</h2>
          <p className="text-4xl font-bold text-yellow-400 mt-3">312</p>
        </div>

        {/* Card 3 */}
        <div className="bg-gray-900/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-gray-800 hover:scale-105 transition duration-300">
          <h2 className="text-lg text-gray-400">Predicted Collisions</h2>
          <p className="text-4xl font-bold text-cyan-400 mt-3">4</p>
        </div>
      </div>
    </div>
  );
}
