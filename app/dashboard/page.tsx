import { getPatients } from "@/lib/api";
import DashboardClient from "@/components/dashboard/dashboard-client";

export default async function DashboardPage() {
  let patients: any[] = [];

  try {
    patients = await getPatients();
  } catch (error) {
    // If API fails, pass empty array and let DashboardClient use fallback data
    console.warn("API unavailable, loading mock dataset.");
    patients = [];
  }

  // Once data is fetched (or failed), render the client component with data
  return <DashboardClient initialPatients={patients} />;
}