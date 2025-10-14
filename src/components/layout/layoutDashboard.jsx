import Sidebar from "@/components/sidebar";

export default function LayoutDashboard({ children }) {
  return (
    <div className="flex min-h-screen w-full bg-gray-100 text-gray-800">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Navbar/Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm">
          <h1 className="text-xl font-semibold tracking-wide text-gray-700">
            Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold shadow-sm">
              IA
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-md p-6 min-h-[calc(100vh-8rem)] border border-gray-100">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
