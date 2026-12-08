// Todo lo que cambia de una edición a otra está aquí.
export const EDITION = "2026";
export const SITE_NAME = "Moro TW Awards";
export const SPACE_URL = process.env.NEXT_PUBLIC_SPACE_URL || "https://x.com";
export const DISCORD_URL = process.env.NEXT_PUBLIC_DISCORD_URL || "";
// Cuenta de X que recibe los códigos por MD (sin arroba) y su ID numérico (para abrir el chat directamente).
export const DM_ACCOUNT = (process.env.NEXT_PUBLIC_DM_ACCOUNT || "MoroTwAwards").replace(/^@/, "");
export const DM_ACCOUNT_ID = process.env.NEXT_PUBLIC_DM_ACCOUNT_ID || "2130397636498759680";
export const CONTACT_EMAIL = "anasscaro@gmail.com"; // ya era público en la política de 2025
