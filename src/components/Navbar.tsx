export default function Navbar() {
  const now = new Date().toLocaleString();

  return (
    <div className="w-full bg-gray-900 border-b border-gray-800 px-6 py-4 flex justify-between items-center">
      {/* Left Side */}
      <div>
        <h2 className="text-lg font-semibold text-cyan-400">
          Mission Control Panel
        </h2>
        <p className="text-sm text-gray-400">Last Updated: {now}</p>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">
        {/* AI Model Status */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-300">AI Model Active</span>
        </div>

        {/* System Health */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <span className="text-sm text-gray-300">System Stable</span>
        </div>
      </div>
    </div>
  );
}
