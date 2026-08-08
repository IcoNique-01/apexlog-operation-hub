import React, { useState } from "react";
import {
  LogIn,
  LogOut,
  UserPlus,
  FileText,
  Search,
  CheckCircle,
  XCircle,
  Printer,
} from "lucide-react";

const LandingPage3 = () => {
  // --- STATE MANAGEMENT ---
  const [currentScreen, setCurrentScreen] = useState("LOGIN"); // LOGIN, DASHBOARD, CUSTOMER_REG, LOG_TRANS, SEARCH, POST_OP
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [authError, setAuthError] = useState("");

  // Form States
  const [customerName, setCustomerName] = useState("");
  const [transactionAmount, setTransactionAmount] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Feedback States
  const [operationResult, setOperationResult] = useState({
    success: true,
    message: "",
  });

  // --- ACTIONS & VALIDATIONS ---

  // 1. User Login & Verification
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginData.username === "admin" && loginData.password === "password") {
      setAuthError("");
      setCurrentScreen("DASHBOARD");
    } else {
      setAuthError("Access Denied: Invalid credentials");
    }
  };

  // 2. Customer Registration Workflow
  const handleCustomerRegister = (e) => {
    e.preventDefault();
    // Input Validation
    if (customerName.trim().length < 3) {
      setOperationResult({
        success: false,
        message: "Validation Failed: Name must be at least 3 characters long.",
      });
    } else {
      // Save to Database simulation
      setOperationResult({
        success: true,
        message: "Customer successfully saved to database!",
      });
    }
    setCurrentScreen("POST_OP");
  };

  // 3. Log Transaction Workflow
  const handleLogTransaction = (e) => {
    e.preventDefault();
    // Input Validation
    if (
      !transactionAmount ||
      isNaN(transactionAmount) ||
      Number(transactionAmount) <= 0
    ) {
      setOperationResult({
        success: false,
        message:
          "Validation Failed: Please enter a valid positive transaction amount.",
      });
    } else {
      // Save to Database & Generate Confirmation simulation
      setOperationResult({
        success: true,
        message: `Transaction of $${transactionAmount} logged. Confirmation ID: TXN-${Math.floor(Math.random() * 90000) + 10000}`,
      });
    }
    setCurrentScreen("POST_OP");
  };

  // 4. Search Records Workflow
  const handleSearchRecords = (e) => {
    e.preventDefault();
    // Database Query simulation (Looking for record "123" or "John")
    if (
      searchQuery.toLowerCase() === "123" ||
      searchQuery.toLowerCase().includes("john")
    ) {
      setOperationResult({
        success: true,
        message: "Record Found: John Doe | Account ID: 123 | Status: Active",
      });
    } else {
      setOperationResult({
        success: false,
        message: "Database Error: No records matching your query were found.",
      });
    }
    setCurrentScreen("POST_OP");
  };

  // 5. Keep Working ? Logic
  const handleKeepWorking = (keepWorking) => {
    // Reset forms
    setCustomerName("");
    setTransactionAmount("");
    setSearchQuery("");

    if (keepWorking) {
      setCurrentScreen("DASHBOARD");
    } else {
      // Logout
      setLoginData({ username: "", password: "" });
      setCurrentScreen("LOGIN");
    }
  };

  // --- RENDERING SCREENS ---

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans text-gray-800">
      {/* SCREEN: USER LOGIN */}
      {currentScreen === "LOGIN" && (
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md border border-gray-100">
          <div className="flex flex-col items-center mb-6">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-full mb-2">
              <LogIn size={28} />
            </div>
            <h2 className="text-2xl font-bold">System Login</h2>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Username</label>
              <input
                type="text"
                placeholder="Hint: admin"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={loginData.username}
                onChange={(e) =>
                  setLoginData({ ...loginData, username: e.target.value })
                }
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                placeholder="Hint: password"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
                required
              />
            </div>

            {authError && (
              <div className="p-3 text-sm bg-red-50 text-red-600 rounded-lg flex items-center gap-2">
                <XCircle size={16} /> {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Verify Credentials
            </button>
          </form>
        </div>
      )}

      {/* SCREEN: DASHBOARD / SELECT OPERATION */}
      {currentScreen === "DASHBOARD" && (
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-4xl border border-gray-100">
          <div className="flex justify-between items-center mb-8 pb-4 border-b">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Management Dashboard
              </h1>
              <p className="text-gray-500 text-sm">
                Select an operation process from below
              </p>
            </div>
            <button
              onClick={() => handleKeepWorking(false)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Column 1: Customer Registration */}
            <button
              onClick={() => setCurrentScreen("CUSTOMER_REG")}
              className="flex flex-col items-center p-6 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-xl transition text-center group"
            >
              <div className="p-4 bg-white text-blue-600 rounded-lg shadow-sm group-hover:bg-blue-600 group-hover:text-white transition mb-4">
                <UserPlus size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-1">
                Customer Registration
              </h3>
              <p className="text-xs text-gray-500">
                Register new clients into the primary database cluster.
              </p>
            </button>

            {/* Column 2: Log Transaction */}
            <button
              onClick={() => setCurrentScreen("LOG_TRANS")}
              className="flex flex-col items-center p-6 bg-gray-50 hover:bg-green-50 border border-gray-200 hover:border-green-300 rounded-xl transition text-center group"
            >
              <div className="p-4 bg-white text-green-600 rounded-lg shadow-sm group-hover:bg-green-600 group-hover:text-white transition mb-4">
                <FileText size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-1">Log Transaction</h3>
              <p className="text-xs text-gray-500">
                Record financial ledger movements and generate receipts.
              </p>
            </button>

            {/* Column 3: Search Records */}
            <button
              onClick={() => setCurrentScreen("SEARCH")}
              className="flex flex-col items-center p-6 bg-gray-50 hover:bg-purple-50 border border-gray-200 hover:border-purple-300 rounded-xl transition text-center group"
            >
              <div className="p-4 bg-white text-purple-600 rounded-lg shadow-sm group-hover:bg-purple-600 group-hover:text-white transition mb-4">
                <Search size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-1">Search Records</h3>
              <p className="text-xs text-gray-500">
                Query indexing tables for existing logs and print reports.
              </p>
            </button>
          </div>
        </div>
      )}

      {/* SCREEN: OPERATION - CUSTOMER REGISTRATION */}
      {currentScreen === "CUSTOMER_REG" && (
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md border border-gray-100">
          <h2 className="text-xl font-bold mb-4 text-blue-600 flex items-center gap-2">
            <UserPlus size={20} /> Customer Registration
          </h2>
          <form onSubmit={handleCustomerRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter client's legal name"
                required
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCurrentScreen("DASHBOARD")}
                className="w-1/2 border py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700"
              >
                Validate & Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SCREEN: OPERATION - LOG TRANSACTION */}
      {currentScreen === "LOG_TRANS" && (
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md border border-gray-100">
          <h2 className="text-xl font-bold mb-4 text-green-600 flex items-center gap-2">
            <FileText size={20} /> Log Transaction
          </h2>
          <form onSubmit={handleLogTransaction} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Transaction Amount ($)
              </label>
              <input
                type="number"
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                value={transactionAmount}
                onChange={(e) => setTransactionAmount(e.target.value)}
                placeholder="0.00"
                required
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCurrentScreen("DASHBOARD")}
                className="w-1/2 border py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700"
              >
                Validate & Process
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SCREEN: OPERATION - SEARCH RECORDS */}
      {currentScreen === "SEARCH" && (
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md border border-gray-100">
          <h2 className="text-xl font-bold mb-4 text-purple-600 flex items-center gap-2">
            <Search size={20} /> Search Records
          </h2>
          <form onSubmit={handleSearchRecords} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Query Parameter
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or ID (Try: 123)"
                required
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCurrentScreen("DASHBOARD")}
                className="w-1/2 border py-2 rounded-lg text-gray-600 hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 bg-purple-600 text-white py-2 rounded-lg font-medium hover:bg-purple-700"
              >
                Query DB
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SCREEN: OPERATION ROUTING RESULT & KEEP WORKING QUESTION */}
      {currentScreen === "POST_OP" && (
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md border border-gray-100 text-center">
          {operationResult.success ? (
            <div className="flex flex-col items-center mb-6">
              <div className="p-3 bg-green-50 text-green-600 rounded-full mb-3">
                <CheckCircle size={40} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                Success / Display Phase
              </h2>
              <p className="text-sm text-gray-600 mt-2 bg-gray-50 p-3 rounded-lg w-full border border-dashed">
                {operationResult.message}
              </p>

              {/* Contextual Action from Diagram: Option to Print Summary Report if record found */}
              {searchQuery && (
                <button
                  onClick={() =>
                    alert("Sending summary report to print spooler...")
                  }
                  className="mt-4 flex items-center gap-2 bg-gray-800 text-white text-xs font-semibold px-4 py-2 rounded-md hover:bg-gray-900 transition shadow-sm"
                >
                  <Printer size={14} /> Option to Print Summary Report
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center mb-6">
              <div className="p-3 bg-red-50 text-red-600 rounded-full mb-3">
                <XCircle size={40} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                Error Occurred
              </h2>
              <p className="text-sm text-red-600 mt-2 bg-red-50 p-3 rounded-lg w-full">
                {operationResult.message}
              </p>
            </div>
          )}

          <hr className="my-6 border-gray-100" />

          {/* Decision Node: Keep Working? */}
          <div>
            <p className="text-base font-semibold text-gray-700 mb-4">
              Keep Working?
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => handleKeepWorking(false)}
                className="w-1/2 py-2 border.5 border-gray-300 hover:bg-gray-100 rounded-lg text-sm font-medium transition text-gray-700 bg-gray-50"
              >
                No (Logout)
              </button>
              <button
                onClick={() => handleKeepWorking(true)}
                className="w-1/2 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition shadow-md shadow-blue-100"
              >
                Yes (Go to Dashboard)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage3;
