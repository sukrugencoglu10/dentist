export interface Service {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  conditions: string[];
  treatments: Treatment[];
}

export interface Treatment {
  name: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  initials: string;
  treatment: string;
  quote: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  icon: string;
}

export interface ClinicInfo {
  name: string;
  doctorName: string;
  phone: string;
  email: string;
  address: string;
  district: string;
  city: string;
  postalCode: string;
  whatsapp: string;
  workingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
}
