"use client";

import { useState } from "react";
import { MoreHorizontal, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  phone: string;
  dob: string;
  emergencyContact: string;
  insuranceProvider: string;
  profilePicture: string;
}

interface PatientSidebarProps {
  patients: Patient[];
  selectedId: string;
  onSelect: (patient: Patient) => void;
}

export default function PatientSidebar({ patients, selectedId, onSelect }: PatientSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    // FIX: Changed to 'h-0 min-h-full'. 
    // This locks the sidebar exactly to the height of your middle container and prevents the long patient list from stretching the page!
    <aside className="bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-2xl flex flex-col shadow-sm overflow-hidden min-w-0 h-0 min-h-full transition-colors">
  
  <div className="p-4 pb-3 flex-shrink-0">
    <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Patients</h2>
  </div>

  <div className="px-4 pb-3 flex-shrink-0">
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
      <Input
        type="text"
        placeholder="Search patients..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="pl-9 h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:bg-white dark:focus:bg-gray-800"
      />
    </div>
  </div>

  <div className="flex-1 overflow-y-auto px-4 custom-scrollbar min-h-0">
    <ul className="space-y-1 pb-6">
      {filteredPatients.map((patient, index) => (
        <li
          key={`${patient.id}-${patient.name}-${index}`}
          className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
            selectedId === patient.id
              ? "bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300"
              : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
          }`}
          onClick={() => onSelect(patient)}
        >
              <div className="flex items-center gap-3 min-w-0">
                <img 
                  src={patient.profilePicture} 
                  alt={patient.name}
                  className="w-8 h-8 rounded-full object-cover bg-gray-200 flex-shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{patient.name}</p>
                  <p className="text-xs text-gray-500">
                    {patient.gender}, {patient.age}
                  </p>
                </div>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 flex-shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Edit Patient</DropdownMenuItem>
                  <DropdownMenuItem>View History</DropdownMenuItem>
                  <DropdownMenuItem>Schedule Appointment</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
          ))}
        </ul>

        {filteredPatients.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">No patients found</p>
          </div>
        )}
      </div>
    </aside>
  );
}