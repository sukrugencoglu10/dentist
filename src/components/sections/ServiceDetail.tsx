import { Service } from "@/types";
import { CLINIC_INFO } from "@/lib/constants";

export default function ServiceDetail({ service }: { service: Service }) {
  return (
    <div className="bg-cream rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden">
      <div className="grid lg:grid-cols-3 gap-0">
        {/* Left - Doctor Info & Description */}
        <div className="p-8 lg:border-r border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-3xl">{service.icon}</span>
            </div>
            <div>
              <p className="text-xs text-primary-600 font-semibold uppercase tracking-wider">
                {CLINIC_INFO.doctorName}
              </p>
              <h3 className="text-xl font-bold text-gray-900">
                {service.name}
              </h3>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed text-sm mb-6">
            {service.description}
          </p>
          <a
            href="#iletisim"
            className="inline-flex items-center text-primary-700 font-semibold text-sm hover:text-primary-800 transition-colors"
          >
            Randevu Al
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>

        {/* Middle - Conditions */}
        <div className="p-8 bg-gray-50/50 lg:border-r border-gray-100">
          <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Tedavi Edilen Durumlar
          </h4>
          <div className="flex flex-wrap gap-2">
            {service.conditions.map((condition, i) => (
              <span
                key={i}
                className="inline-flex items-center px-3 py-1.5 bg-white border border-gray-200 text-gray-700 text-sm rounded-full"
              >
                {condition}
              </span>
            ))}
          </div>
        </div>

        {/* Right - Treatment Pathways */}
        <div className="p-8">
          <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Tedavi Yöntemleri
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {service.treatments.map((treatment, i) => (
              <div
                key={i}
                className="group p-3 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors cursor-default"
              >
                <span className="text-2xl block mb-2">{treatment.icon}</span>
                <p className="font-semibold text-sm text-gray-900 group-hover:text-primary-800 mb-1">
                  {treatment.name}
                </p>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {treatment.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
