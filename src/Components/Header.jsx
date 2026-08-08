import { Database } from "lucide-react";
import { useState, useEffect } from "react";

const Header = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-slate-900 text-white shadow-md border-b-4 border-blue-600 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg text-white">
          <Database className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Multi-Service LogEngine
          </h1>
          <p className="text-xs text-slate-400 font-mono">
            Local Host Deployment: Apache/XAMPP Node
          </p>
        </div>
      </div>

      {/* System Diagnostics Display */}
      <div className="flex items-center gap-6 text-sm font-mono bg-slate-800 px-4 py-2 rounded-md border border-slate-700">
        <div className="flex items-center gap-2 text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          MySQL Connected
        </div>
        <div className="text-slate-300">{currentTime.toLocaleTimeString()}</div>
      </div>
    </header>
  );
};

export default Header;
