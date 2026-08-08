import { Link } from "react-router-dom";
import {
  Database,
  FileText,
  Truck,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

const LandingPage = () => {
  const features = [
    {
      icon: FileText,
      title: "Document Services",
      description:
        "Track printing, scanning, typing and document-related transactions.",
    },
    {
      icon: Truck,
      title: "Courier Management",
      description:
        "Manage parcel deliveries, receiver details and shipment records.",
    },
    {
      icon: Database,
      title: "Centralized Records",
      description:
        "Store customer and transaction information in one secure database.",
    },
    {
      icon: BarChart3,
      title: "Reports & Analytics",
      description:
        "Generate summaries and monitor business performance easily.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm mb-6">
            <ShieldCheck size={16} />
            Secure Local Transaction Logging
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Multi-Service
            <span className="block text-blue-500">
              Transaction Logging System
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-slate-400 text-lg">
            A centralized platform for managing customers, document services,
            courier transactions, and operational reports.
          </p>

          <div className="flex justify-center gap-4 mt-10 flex-wrap">
            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition"
            >
              Login to System
            </Link>

            <button className="border border-slate-700 hover:border-blue-500 px-6 py-3 rounded-lg transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-center mb-12">Core Features</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/40 transition"
              >
                <div className="bg-blue-600 w-fit p-3 rounded-xl mb-4">
                  <Icon size={24} />
                </div>

                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>

                <p className="text-slate-400 text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* System Status */}
      <section className="bg-slate-900 border-y border-slate-800 py-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              "Apache Ready",
              "MySQL Connected",
              "Local Deployment",
              "Secure Records",
            ].map((item) => (
              <div
                key={item}
                className="bg-slate-950 border border-slate-800 rounded-xl py-4"
              >
                <div className="flex justify-center items-center gap-2 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  {item}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-slate-500 text-sm">
        Transaction Logging Application for Courier & Document Service Outlets
      </footer>
    </div>
  );
};

export default LandingPage;
