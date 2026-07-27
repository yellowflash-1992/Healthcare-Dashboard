import Link from "next/link";
import { Activity, ArrowRight, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 p-6 transition-colors duration-300">
      
      <div className="max-w-md w-full flex flex-col items-center text-center space-y-8 animate-in fade-in zoom-in duration-700">
        
        {/* Logo / Icon Wrapper */}
        <div className="relative">
          <div className="absolute inset-0 bg-blue-200 dark:bg-blue-900 blur-2xl opacity-50 rounded-full animate-pulse"></div>
          <div className="relative flex items-center justify-center w-24 h-24 bg-white dark:bg-gray-900 rounded-full shadow-xl border border-gray-100 dark:border-gray-800">
            <Activity className="w-12 h-12 text-blue-600 dark:text-blue-500" />
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
            TechCare Portal
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
            Securely manage patient records, monitor vitals, and access lab results in one unified platform.
          </p>
        </div>

        {/* Call to Action */}
        <div className="w-full pt-4">
          <Link 
            href="/dashboard" 
            className="group flex items-center justify-center gap-3 w-full sm:w-auto mx-auto px-8 py-4 text-base font-semibold text-white bg-blue-600 dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            Access Dashboard
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Footer / Trust Badge */}
        <div className="pt-12 flex items-center justify-center gap-2 text-sm font-medium text-gray-400 dark:text-gray-500">
          <ShieldCheck className="w-4 h-4 text-green-500" />
          <span>Encrypted & HIPAA Compliant System</span>
        </div>

      </div>

    </main>
  );
}