import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 p-6 border-r border-gray-800">
      <h1 className="text-2xl font-bold text-cyan-400 mb-8">OrbitalGuard AI</h1>

      <nav className="flex flex-col space-y-4">
        <Link to="/" className="hover:text-cyan-400 transition">
          Dashboard
        </Link>

        <Link to="/visualization" className="hover:text-cyan-400 transition">
          3D Earth
        </Link>

        <Link to="/heatmap" className="hover:text-cyan-400 transition">
          Heatmap
        </Link>

        <Link to="/prediction" className="hover:text-cyan-400 transition">
          Prediction
        </Link>
      </nav>
    </div>
  );
}
