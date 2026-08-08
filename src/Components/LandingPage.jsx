import React, { useState, useEffect } from "react";
import {
  UserPlus,
  FileText,
  Truck,
  Search,
  BarChart3,
  Database,
  Monitor,
  Cpu,
} from "lucide-react";
const [currentTime, setCurrentTime] = useState(new Date());

useEffect(() => {
  const timer = setInterval(() => setCurrentTime(new Date()), 1000);
  return () => clearInterval(timer);
}, []);

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
      {/* HEADER SECTION */}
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
          <div className="text-slate-300">
            {currentTime.toLocaleTimeString()}
          </div>
        </div>
      </header>

      {/* MAIN SYSTEM OPERATIONS CONSOLE */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 space-y-8">
        {/* Quick Summary Bar */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white rounded-xl p-6 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold">
              Counter Operations Control Panel
            </h2>
            <p className="text-blue-100 text-sm mt-1">
              Select an operational module below to initialize database logging
              sequences.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-2 text-xs font-mono">
            Execution Latency:{" "}
            <span className="text-yellow-300 font-bold">&lt; 0.02s</span>
          </div>
        </div>

        {/* CORE CORE WORKFLOW CORE MODULES (Grid Layout) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Module 1: Customer Registration */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all group flex flex-col justify-between overflow-hidden">
            <div className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <UserPlus className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                1. Customer Management
              </h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                Register new clients or update profiles within the relational
                data engine. Assigns a persistent tracking ID string
                automatically.
              </p>
            </div>
            <button className="w-full bg-slate-50 border-t border-slate-200 py-3.5 px-6 font-semibold text-blue-600 text-sm text-left hover:bg-blue-50 transition-colors flex justify-between items-center">
              Open Registration Form
              <span className="text-lg font-mono">&rarr;</span>
            </button>
          </div>

          {/* Module 2: Document Processing Log */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all group flex flex-col justify-between overflow-hidden">
            <div className="p-6">
              <div className="w-12 h-12 bg-amber-100 rounded-lg text-amber-600 flex items-center justify-center mb-4 group-hover:bg-amber-500 group-hover:text-white transition-all">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                2. Document Workflows
              </h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                Log internal high-volume desk operations including custom
                typesetting, documentation formatting, digital scanning, and
                physical printing metrics.
              </p>
            </div>
            <button className="w-full bg-slate-50 border-t border-slate-200 py-3.5 px-6 font-semibold text-amber-600 text-sm text-left hover:bg-amber-50 transition-colors flex justify-between items-center">
              Open Document Logger
              <span className="text-lg font-mono">&rarr;</span>
            </button>
          </div>

          {/* Module 3: Courier Services Dispatch */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all group flex flex-col justify-between overflow-hidden">
            <div className="p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg text-purple-600 flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-all">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                3. Courier & Logistics
              </h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                Record sender configurations, receiver dispatch properties, and
                compile unique alphanumeric validation keys for localized
                package handoffs.
              </p>
            </div>
            <button className="w-full bg-slate-50 border-t border-slate-200 py-3.5 px-6 font-semibold text-purple-600 text-sm text-left hover:bg-purple-50 transition-colors flex justify-between items-center">
              Open Courier Dispatcher
              <span className="text-lg font-mono">&rarr;</span>
            </button>
          </div>
        </section>

        {/* ADMINISTRATIVE UTILITIES (Search and Reporting Row) */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Indexed Query Form Panel */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold mb-3">
                <Search className="w-5 h-5 text-blue-600" />
                <h4>High-Speed Index Search Pipeline</h4>
              </div>
              <p className="text-slate-600 text-sm mb-4">
                Execute pattern-matching routines directly across compiled
                tables. Instantly returns tracking metrics or customer histories
                from the MySQL layer without document folder browsing.
              </p>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter Transaction ID, Alphanumeric Courier Key, or Customer Phone Number..."
                  className="w-full pl-4 pr-32 py-3 bg-slate-100 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
                <button className="absolute right-2 top-2 bg-blue-600 text-white font-semibold text-xs px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                  Run Query
                </button>
              </div>
            </div>
            <div className="mt-4 text-xs font-mono text-slate-400 flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5" /> Database Index Optimization
              Activated: B-Tree Mode
            </div>
          </div>

          {/* Quick Real-Time Audit Tool */}
          <div className="bg-slate-900 text-white border border-slate-800 rounded-xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-bold mb-3">
                <BarChart3 className="w-5 h-5 text-emerald-400" />
                <h4>Real-Time Audit Aggregates</h4>
              </div>
              <p className="text-slate-400 text-xs mb-4">
                Instantly generates financial cross-tabs and business metrics
                for the current session without manual receipt tallies.
              </p>

              <div className="space-y-2.5 font-mono text-xs">
                <div className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">
                    Total Customer Profiles:
                  </span>
                  <span className="text-white font-bold">142</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">
                    Document Jobs Captured:
                  </span>
                  <span className="text-amber-400 font-bold">89 entries</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">
                    Active Logistics Enroute:
                  </span>
                  <span className="text-purple-400 font-bold">34 entries</span>
                </div>
              </div>
            </div>

            <button className="w-full mt-5 bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 text-emerald-400 text-xs font-bold font-mono py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
              Compile Full Shift Summary
            </button>
          </div>
        </section>
      </main>

      {/* SYSTEM ARCHITECTURE FOOTER */}
      <footer className="bg-slate-100 border-t border-slate-200 mt-auto px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
          <div className="flex items-center gap-2">
            <Monitor className="w-4 h-4 text-slate-400" />
            <span>
              Operational Environment Architecture:{" "}
              <strong>React 18 + TailwindCSS Engine</strong>
            </span>
          </div>
          <div>
            <span>B.Sc. Final Year Project Thesis &copy; 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
