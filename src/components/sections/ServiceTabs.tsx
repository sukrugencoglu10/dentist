"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/constants";
import ServiceDetail from "./ServiceDetail";
import { trackServiceView } from "@/components/seo/GTMEvents";

export default function ServiceTabs() {
  const [activeTab, setActiveTab] = useState(SERVICES[0].id);

  const activeService = SERVICES.find((s) => s.id === activeTab) ?? SERVICES[0];

  const handleTabClick = (serviceId: string, serviceName: string) => {
    setActiveTab(serviceId);
    trackServiceView(serviceName);
  };

  return (
    <section id="hizmetler" className="py-16 md:py-24 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary-700 font-semibold text-sm uppercase tracking-wider mb-2">
            Hizmetlerimiz
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-[family-name:var(--font-playfair)]">
            Uzman Tedavi Hizmetleri
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Modern diş hekimliğinin tüm branşlarında, deneyimli kadromuzla size
            en uygun tedavi planını sunuyoruz.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto gap-2 md:gap-3 pb-4 mb-8 scrollbar-hide justify-start md:justify-center">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              onClick={() => handleTabClick(service.id, service.name)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                activeTab === service.id
                  ? "bg-primary-700 text-white shadow-lg shadow-primary-700/25"
                  : "bg-cream text-gray-700 hover:bg-primary-50 hover:text-primary-700 border border-gray-200/60"
              }`}
            >
              <span className="text-lg">{service.icon}</span>
              {service.name}
            </button>
          ))}
        </div>

        {/* Active Service Detail */}
        <ServiceDetail service={activeService} />
      </div>
    </section>
  );
}
