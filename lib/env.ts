export const env = {
  accessKey: process.env.SITE_ACCESS_KEY || "",
  adminPassword: process.env.ADMIN_PASSWORD || "",
  authSecret: process.env.AUTH_SECRET || process.env.ADMIN_PASSWORD || "dev-secret",
  supabaseUrl: process.env.SUPABASE_URL || "",
  supabaseKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  photoBucket: process.env.SUPABASE_PHOTO_BUCKET || "photos",
  resendKey: process.env.RESEND_API_KEY || "",
  emailFrom: process.env.EMAIL_FROM || "Web to tinh <onboarding@resend.dev>",
  emailTo: process.env.EMAIL_TO || "",
};

export const hasDb = () => Boolean(env.supabaseUrl && env.supabaseKey);
export const hasEmail = () => Boolean(env.resendKey && env.emailTo);
