import Navbar from "@/components/dashboard/navbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    // FIX: Changed 'h-screen' to 'min-h-screen'
    <div className="flex flex-col min-h-screen pb-3 bg-gray-200">
      <Navbar />
      {children}
    </div>
  );
}