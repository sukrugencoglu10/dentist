"use client";

import { sendGTMEvent } from "@next/third-parties/google";

export function trackFormSubmit(formType: string) {
  sendGTMEvent({
    event: "form_submit",
    form_type: formType,
  });
}

export function trackPhoneClick(phoneNumber: string) {
  sendGTMEvent({
    event: "click_phone",
    phone_number: phoneNumber,
  });
}

export function trackCTAClick(ctaText: string, ctaLocation: string) {
  sendGTMEvent({
    event: "click_cta",
    cta_text: ctaText,
    cta_location: ctaLocation,
  });
}

export function trackServiceView(serviceName: string) {
  sendGTMEvent({
    event: "service_view",
    service_name: serviceName,
  });
}

export function trackWhatsAppClick() {
  sendGTMEvent({
    event: "click_whatsapp",
    cta_text: "WhatsApp",
    cta_location: "floating_button",
  });
}
