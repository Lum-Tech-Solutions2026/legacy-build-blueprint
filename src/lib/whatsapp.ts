// Single source of truth for the business WhatsApp number and link.
export const WHATSAPP_NUMBER = "27634127228";
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Lum Tech Building Solutions, I'd like to discuss my building project and request a quote.";

export const whatsappUrl = (message: string = WHATSAPP_DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
