import { capabilities } from "@/data/capabilities";

export interface EnquiryPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  website?: string; // honeypot
}

export type EnquiryFieldErrors = Partial<
  Record<keyof Omit<EnquiryPayload, "website">, string>
>;

export const ALLOWED_SERVICES = [
  ...capabilities.map((c) => c.title),
  "Multidisciplinary / Custom Project",
];

export function validateEnquiryField(
  field: keyof Omit<EnquiryPayload, "website">,
  value: string
): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case "name": {
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      if (trimmed.length > 80) return "Name must be 80 characters or fewer.";
      if (!/^[A-Za-z][A-Za-z\s.'-]*$/.test(trimmed)) {
        return "Name should contain letters only (spaces, dots, hyphens allowed).";
      }
      return undefined;
    }

    case "company": {
      if (!trimmed) return "Please enter your company or organization name.";
      if (trimmed.length < 2) return "Company name must be at least 2 characters.";
      if (trimmed.length > 100) return "Company name must be 100 characters or fewer.";
      if (!/[A-Za-z0-9]/.test(trimmed)) {
        return "Please enter a valid company or organization name.";
      }
      return undefined;
    }

    case "email": {
      if (!trimmed) return "Please enter your email address.";
      if (trimmed.length > 120) return "Email address is too long.";
      if (
        trimmed.includes("..") ||
        !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(trimmed)
      ) {
        return "Please enter a valid email address (e.g. name@company.com).";
      }
      return undefined;
    }

    case "phone": {
      if (!trimmed) return undefined; // optional
      if (!/^\+?[0-9\s().-]{7,20}$/.test(trimmed)) {
        return "Phone number can only contain digits, spaces, +, -, and parentheses.";
      }
      const digitsOnly = trimmed.replace(/\D/g, "");
      if (digitsOnly.length < 7 || digitsOnly.length > 15) {
        return "Phone number must contain between 7 and 15 digits.";
      }
      return undefined;
    }

    case "service": {
      if (!trimmed) return "Please select a service you are interested in.";
      if (!ALLOWED_SERVICES.includes(trimmed)) {
        return "Please select a valid service from the list.";
      }
      return undefined;
    }

    case "description": {
      if (!trimmed) return "Please describe your project requirements.";
      if (trimmed.length < 15) {
        return "Project description must be at least 15 characters.";
      }
      if (trimmed.length > 2000) {
        return "Project description must be 2000 characters or fewer.";
      }
      const words = trimmed.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w));
      if (words.length < 3) {
        return "Please write at least 3 words describing your project.";
      }
      if (/^(.)\1{9,}$/i.test(trimmed.replace(/\s+/g, ""))) {
        return "Please enter a meaningful project description.";
      }
      return undefined;
    }
  }
}

export function validateEnquiryPayload(data: EnquiryPayload): EnquiryFieldErrors {
  const fields: (keyof Omit<EnquiryPayload, "website">)[] = [
    "name",
    "company",
    "email",
    "phone",
    "service",
    "description",
  ];
  const errors: EnquiryFieldErrors = {};
  for (const field of fields) {
    const err = validateEnquiryField(field, data[field] ?? "");
    if (err) errors[field] = err;
  }
  return errors;
}
