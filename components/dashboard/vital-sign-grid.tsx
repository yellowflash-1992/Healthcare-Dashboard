import { ArrowDown } from "lucide-react";

export default function VitalSignGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Respiratory Rate */}
      <div className="bg-cyan-50 rounded-xl p-4 border border-cyan-100">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center overflow-hidden">
            <img
              src="/icons/respiratory-rate.svg"
              alt="Respiratory"
              className="w-6 h-6 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="text-xs text-cyan-600 font-bold">RR</span>
          </div>
          <span className="text-sm font-medium text-gray-700">Respiratory Rate</span>
        </div>
        <p className="text-2xl font-bold text-gray-900 mb-1">20 bpm</p>
        <span className="text-xs text-gray-500">Normal</span>
      </div>

      {/* Temperature */}
      <div className="bg-rose-50 rounded-xl p-4 border border-rose-100">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center overflow-hidden">
            <img
              src="/icons/temperature.svg"
              alt="Temperature"
              className="w-6 h-6 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="text-xs text-rose-600 font-bold">°F</span>
          </div>
          <span className="text-sm font-medium text-gray-700">Temperature</span>
        </div>
        <p className="text-2xl font-bold text-gray-900 mb-1">98.6°F</p>
        <span className="text-xs text-gray-500">Normal</span>
      </div>

      {/* Heart Rate */}
      <div className="bg-red-50 rounded-xl p-4 border border-red-100">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center overflow-hidden">
            <img
              src="/icons/heart-rate.svg"
              alt="Heart Rate"
              className="w-6 h-6 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="text-xs text-red-600 font-bold">HR</span>
          </div>
          <span className="text-sm font-medium text-gray-700">Heart Rate</span>
        </div>
        <p className="text-2xl font-bold text-gray-900 mb-1">78 bpm</p>
        <div className="flex items-center gap-1">
          <ArrowDown className="h-3 w-3 text-emerald-500" />
          <span className="text-xs text-gray-400">Lower than avg</span>
        </div>
      </div>
    </div>
  );
}