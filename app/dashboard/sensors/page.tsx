import React from "react";
import { Activity, Cpu, GitBranch } from "lucide-react";

const Sensorspage = () => {
  return (
    <div className="flex min-h-[calc(100vh-120px)] items-start justify-center bg-slate-100/50 px-4 pt-8 md:items-center md:pt-0">
      <div className="w-full max-w-[565px] rounded-[20px] border border-slate-300 bg-white px-6 py-12 shadow-sm md:px-10">
        <div className="flex flex-col items-center text-center">
          {/* Sensor Icon */}
          <div className="mb-5 flex h-[72px] w-[72px] items-center justify-center rounded-[18px] border border-blue-100 bg-blue-50 shadow-sm">
            <Cpu className="h-9 w-9 text-[#3568B8]" strokeWidth={2} />
          </div>

          {/* Development Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
            <Activity className="h-4 w-4 text-[#3568B8]" />
            <span>Module in Development</span>
          </div>

          {/* Title */}
          <h1 className="text-xl font-bold tracking-tight text-slate-800">
            Sensor Fleet Telemetry
          </h1>

          {/* Description */}
          <p className="mt-3 max-w-[470px] text-sm leading-6 text-slate-500">
            Real-time optical counter integration, gate hardware health
            monitors, battery telemetry, and automated turnstile diagnostics
            will be available in an upcoming update.
          </p>

          {/* Info Box */}
          <div className="mt-7 flex w-full max-w-[425px] items-start gap-3 rounded-2xl border border-slate-300 bg-slate-50 px-5 py-4 text-left">
            <GitBranch
              className="mt-0.5 h-5 w-5 shrink-0 text-[#E5961B]"
              strokeWidth={2}
            />

            <p className="text-sm leading-5 text-slate-500">
              Hardware API connectors and automated device health pings are
              currently being configured for venue partners.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sensorspage;
