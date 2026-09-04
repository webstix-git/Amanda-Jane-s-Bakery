import { site } from "@/lib/site";

export const forms = {
  contact:
    "https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/form-submit/3327e01f-20bb-4cb7-aaff-01be8baa3ef2",
  catering:
    "https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/form-submit/8d4662aa-255e-48d6-ae87-a25f3bdecebd",
} as const;

export const thankYouPath = "/thank-you";
export const thankYouUrl = `${site.url}${thankYouPath}`;
