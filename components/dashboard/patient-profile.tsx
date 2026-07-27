import { Phone, Calendar, Droplets, User2, Shield, HeartPulse, Cake } from "lucide-react";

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

interface PatientProfileProps {
  patient: Patient;
}

export default function PatientProfile({ patient }: PatientProfileProps) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-transparent dark:border-gray-800 rounded-xl shadow p-6 h-full transition-all duration-300 hover:scale-[1.02] hover:shadow-xl text-gray-900 dark:text-gray-100">
      {/* Header Section */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-32 h-32 bg-blue-100 dark:bg-blue-950 rounded-full flex items-center justify-center mb-6 border-4 border-blue-50 dark:border-blue-900/50 shadow-inner overflow-hidden">
          {patient.profilePicture ? (
            <img 
              src={patient.profilePicture} 
              alt={patient.name} 
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-5xl font-bold text-blue-600 dark:text-blue-400">{patient.name.charAt(0)}</span>
          )}
        </div>
        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{patient.name}</h3>
        <p className="text-md text-gray-500 dark:text-gray-400 font-medium">{patient.gender}, {patient.age} years</p>
      </div>
      
      {/* Details List */}
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
          <Cake className="h-5 w-5 text-gray-400 dark:text-gray-500" />
          <span>DOB: {patient.dob}</span>
        </div>

        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
          <User2 className="h-5 w-5 text-gray-400 dark:text-gray-500" />
          <span>{patient.gender}</span>
        </div>
        
        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
          <Calendar className="h-5 w-5 text-gray-400 dark:text-gray-500" />
          <span>Age: {patient.age}</span>
        </div>
        
        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
          <Droplets className="h-5 w-5 text-gray-400 dark:text-gray-500" />
          <span>Blood Type: {patient.bloodType}</span>
        </div>
        
        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
          <Phone className="h-5 w-5 text-gray-400 dark:text-gray-500" />
          <span>{patient.phone}</span>
        </div>

        <div className="border-t border-gray-100 dark:border-gray-800 my-2"></div>

        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
          <HeartPulse className="h-5 w-5 text-rose-400" />
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 dark:text-gray-500">Emergency Contact</span>
            <span className="text-sm">{patient.emergencyContact}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
          <Shield className="h-5 w-5 text-blue-400" />
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 dark:text-gray-500">Insurance Provider</span>
            <span className="text-sm">{patient.insuranceProvider}</span>
          </div>
        </div>
      </div>

      <button className="w-full mt-8 bg-blue-600 dark:bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-700 transition-colors">
        View Full Profile
      </button>
    </div>
  );
}