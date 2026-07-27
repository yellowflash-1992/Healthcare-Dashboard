"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import PatientSidebar from "@/components/dashboard/patient-sidebar";
import BloodPressureChart from "@/components/dashboard/blood-pressure-chart";
import PatientProfile from "@/components/dashboard/patient-profile";
import VitalSignGrid from "@/components/dashboard/vital-sign-grid";

interface DashboardClientProps {
  initialPatients: any[];
}

// RESTORED: Complete 21-Patient Mock Dataset for Offline Development
const offlineFallbackPatients = [
  { id: "1", name: "Jessica Taylor", age: 28, gender: "Female", bloodType: "O-", phone: "(415) 555-1234", dob: "1998-08-23", emergencyContact: "(415) 555-5678", insuranceProvider: "Blue Cross", profilePicture: "/images/placeholder.svg" },
  { id: "2", name: "John Doe", age: 45, gender: "Male", bloodType: "A+", phone: "(415) 555-2345", dob: "1981-03-12", emergencyContact: "(415) 555-6789", insuranceProvider: "Aetna", profilePicture: "/images/placeholder.svg" },
  { id: "3", name: "Jane Smith", age: 34, gender: "Female", bloodType: "B-", phone: "(415) 555-3456", dob: "1992-11-05", emergencyContact: "(415) 555-7890", insuranceProvider: "Cigna", profilePicture: "/images/placeholder.svg" },
  { id: "4", name: "Michael Johnson", age: 60, gender: "Male", bloodType: "O+", phone: "(415) 555-4567", dob: "1966-07-19", emergencyContact: "(415) 555-8901", insuranceProvider: "UnitedHealth", profilePicture: "/images/placeholder.svg" },
  { id: "5", name: "Emily Davis", age: 22, gender: "Female", bloodType: "AB+", phone: "(415) 555-5678", dob: "2004-01-30", emergencyContact: "(415) 555-9012", insuranceProvider: "Humana", profilePicture: "/images/placeholder.svg" },
  { id: "6", name: "David Wilson", age: 51, gender: "Male", bloodType: "A-", phone: "(415) 555-6789", dob: "1975-05-14", emergencyContact: "(415) 555-0123", insuranceProvider: "Blue Cross", profilePicture: "/images/placeholder.svg" },
  { id: "7", name: "Sarah Martinez", age: 39, gender: "Female", bloodType: "O-", phone: "(415) 555-7890", dob: "1987-09-25", emergencyContact: "(415) 555-1234", insuranceProvider: "Kaiser", profilePicture: "/images/placeholder.svg" },
  { id: "8", name: "James Anderson", age: 72, gender: "Male", bloodType: "B+", phone: "(415) 555-8901", dob: "1954-12-02", emergencyContact: "(415) 555-2345", insuranceProvider: "Medicare", profilePicture: "/images/placeholder.svg" },
  { id: "9", name: "Amanda Thomas", age: 31, gender: "Female", bloodType: "A+", phone: "(415) 555-9012", dob: "1995-04-11", emergencyContact: "(415) 555-3456", insuranceProvider: "Aetna", profilePicture: "/images/placeholder.svg" },
  { id: "10", name: "Robert Taylor", age: 48, gender: "Male", bloodType: "AB-", phone: "(415) 555-0123", dob: "1978-02-27", emergencyContact: "(415) 555-4567", insuranceProvider: "Cigna", profilePicture: "/images/placeholder.svg" },
  { id: "11", name: "Megan White", age: 26, gender: "Female", bloodType: "O+", phone: "(415) 555-1111", dob: "2000-06-15", emergencyContact: "(415) 555-2222", insuranceProvider: "UnitedHealth", profilePicture: "/images/placeholder.svg" },
  { id: "12", name: "William Harris", age: 65, gender: "Male", bloodType: "A+", phone: "(415) 555-2222", dob: "1961-10-10", emergencyContact: "(415) 555-3333", insuranceProvider: "Blue Cross", profilePicture: "/images/placeholder.svg" },
  { id: "13", name: "Ashley Martin", age: 29, gender: "Female", bloodType: "B-", phone: "(415) 555-3333", dob: "1997-03-22", emergencyContact: "(415) 555-4444", insuranceProvider: "Humana", profilePicture: "/images/placeholder.svg" },
  { id: "14", name: "Joseph Clark", age: 43, gender: "Male", bloodType: "O-", phone: "(415) 555-4444", dob: "1983-08-05", emergencyContact: "(415) 555-5555", insuranceProvider: "Aetna", profilePicture: "/images/placeholder.svg" },
  { id: "15", name: "Stephanie Lewis", age: 37, gender: "Female", bloodType: "A-", phone: "(415) 555-5555", dob: "1889-01-12", emergencyContact: "(415) 555-6666", insuranceProvider: "Kaiser", profilePicture: "/images/placeholder.svg" },
  { id: "16", name: "Charles Robinson", age: 58, gender: "Male", bloodType: "AB+", phone: "(415) 555-6666", dob: "1968-05-24", emergencyContact: "(415) 555-7777", insuranceProvider: "Cigna", profilePicture: "/images/placeholder.svg" },
  { id: "17", name: "Rachel Walker", age: 33, gender: "Female", bloodType: "O+", phone: "(415) 555-7777", dob: "1993-09-17", emergencyContact: "(415) 555-8888", insuranceProvider: "UnitedHealth", profilePicture: "/images/placeholder.svg" },
  { id: "18", name: "Christopher Hall", age: 50, gender: "Male", bloodType: "B+", phone: "(415) 555-8888", dob: "1976-11-30", emergencyContact: "(415) 555-9999", insuranceProvider: "Blue Cross", profilePicture: "/images/placeholder.svg" },
  { id: "19", name: "Melissa Allen", age: 41, gender: "Female", bloodType: "A+", phone: "(415) 555-9999", dob: "1985-07-14", emergencyContact: "(415) 555-0000", insuranceProvider: "Humana", profilePicture: "/images/placeholder.svg" },
  { id: "20", name: "Daniel Young", age: 67, gender: "Male", bloodType: "O-", phone: "(415) 555-0000", dob: "1959-04-03", emergencyContact: "(415) 555-1111", insuranceProvider: "Medicare", profilePicture: "/images/placeholder.svg" },
  { id: "21", name: "Elizabeth King", age: 55, gender: "Female", bloodType: "B-", phone: "(415) 555-1212", dob: "1971-12-25", emergencyContact: "(415) 555-2323", insuranceProvider: "Aetna", profilePicture: "/images/placeholder.svg" }
];

const mockDiagnostics = [
  { disease: "Hypertension", description: "Chronic high blood pressure requiring daily monitoring", status: "Under Observation", statusColor: "bg-blue-50 text-blue-700" },
  { disease: "Type 2 Diabetes", description: "Insulin resistance managed with metformin and dietary restrictions", status: "Controlled", statusColor: "bg-green-50 text-green-700" },
  { disease: "Asthma", description: "Chronic inflammation of airways with occasional acute flare-ups", status: "Active", statusColor: "bg-red-50 text-red-700" },
  { disease: "Hyperlipidemia", description: "Elevated cholesterol levels managed through lifestyle modifications", status: "Controlled", statusColor: "bg-green-50 text-green-700" },
  { disease: "Migraine", description: "Recurrent severe headaches with visual aura triggers", status: "Active", statusColor: "bg-red-50 text-red-700" },
  { disease: "Osteoarthritis", description: "Degenerative joint wear primarily affecting the left knee", status: "Under Observation", statusColor: "bg-blue-50 text-blue-700" },
  { disease: "Allergic Rhinitis", description: "Seasonal pollen allergies treated with antihistamines", status: "Controlled", statusColor: "bg-green-50 text-green-700" },
  { disease: "GERD", description: "Gastroesophageal reflux disease requiring antacid management", status: "Controlled", statusColor: "bg-green-50 text-green-700" },
];

const mockLabResults = [
  { testName: "Blood Test (CBC)", date: "May 14, 2026" },
  { testName: "CT Scan - Abdomen", date: "May 10, 2026" },
  { testName: "X-Ray Chest PA", date: "Apr 28, 2026" },
  { testName: "MRI Brain W/O Contrast", date: "Apr 15, 2026" },
  { testName: "Urinalysis Complete", date: "Apr 02, 2026" },
  { testName: "Lipid Panel Profile", date: "Mar 19, 2026" },
  { testName: "Thyroid TSH Test", date: "Mar 05, 2026" },
  { testName: "Liver Function Panel", date: "Feb 22, 2026" },
];

export default function DashboardClient({ initialPatients }: DashboardClientProps) {
  // Safety check: if API array is empty or undefined (offline), switch seamlessly to our 21 mock patients
  const hasData = Array.isArray(initialPatients) && initialPatients.length > 0;
  const safePatients = hasData ? initialPatients : offlineFallbackPatients;

  // Always initialized safely with a patient, preventing any loading hangs or white-screen layout breaks
  const [selectedPatient, setSelectedPatient] = useState(safePatients[0]);

  return (
    <div className="flex flex-1">
      {/* Responsive grid: stack on small screens, use 3-column layout on md+ */}
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr_320px] gap-6 p-4 md:p-6 flex-1 min-w-0">
        
        {/* Left Column - hidden on small screens (mobile uses selector) */}
        <div className="hidden md:block">
          <PatientSidebar
            patients={safePatients}
            selectedId={selectedPatient.id}
            onSelect={setSelectedPatient}
          />
        </div>

        {/* Center Column */}
        <div className="flex flex-col gap-6 min-w-0">
          {/* Mobile patient selector: compact way to pick a patient on small screens */}
          <div className="md:hidden">
            <label className="sr-only">Select patient</label>
            <select
              value={selectedPatient.id}
              onChange={(e) => {
                const p = safePatients.find((x) => x.id === e.target.value);
                if (p) setSelectedPatient(p);
              }}
              className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm"
            >
              {safePatients.map((p, index) => (
                <option key={`${p.id}-${p.name}-${index}`} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-transparent dark:border-gray-800 rounded-xl shadow p-6 flex flex-col gap-6">
            <BloodPressureChart patientId={selectedPatient.id} />
            <VitalSignGrid />
          </div>
          
          <div className="bg-white dark:bg-gray-900 border border-transparent dark:border-gray-800 rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">Diagnostic List</h2>
            <div className="overflow-y-auto max-h-[240px] rounded-lg border border-gray-100 dark:border-gray-800 custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 text-xs uppercase sticky top-0 font-semibold z-10">
                  <tr>
                    <th className="p-3 bg-gray-50 dark:bg-gray-800">Problem / Diagnosis</th>
                    <th className="p-3 bg-gray-50 dark:bg-gray-800">Description</th>
                    <th className="p-3 bg-gray-50 dark:bg-gray-800">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-gray-700 dark:text-gray-300 divide-y divide-gray-100 dark:divide-gray-800">
                  {mockDiagnostics.map((item) => (
                    <tr key={item.disease} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="p-3 font-medium text-gray-900 dark:text-gray-100 whitespace-nowrap">{item.disease}</td>
                      <td className="p-3 text-gray-500 dark:text-gray-400 max-w-[300px] truncate md:max-w-none md:whitespace-normal">{item.description}</td>
                      <td className="p-3 whitespace-nowrap">
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${item.statusColor}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col justify-between h-full">
          <div>
            <PatientProfile patient={selectedPatient} />
          </div>
          
          <div className="bg-white dark:bg-gray-900 border border-transparent dark:border-gray-800 rounded-xl shadow p-4 max-h-70 flex flex-col mt-4">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">Lab Results</h2>
            
            <div className="overflow-y-auto flex-1 pr-1 custom-scrollbar">
              {mockLabResults.map((result, index) => (
                <div 
                  key={`${result.testName}-${index}`} 
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 border border-transparent hover:border-gray-100 dark:hover:border-gray-700 transition-all"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">{result.testName}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{result.date}</p>
                  </div>
                  <button 
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-400 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex-shrink-0 ml-3"
                    title="Download Report"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}