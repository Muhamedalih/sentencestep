/** The owner's WhatsApp, given to a learner whose payment did not go through. The one place it is written. */
export const WHATSAPP_PHONE = "+964 770 822 8706";
export const WHATSAPP_URL = "https://wa.me/9647708228706";

/**
 * The same number for plain text. Alone on a line of right-to-left text its groups are drawn in reverse
 * ("8706 822 770 964"); the invisible left-to-right mark in front keeps them in order. HTML uses dir="ltr".
 */
export const WHATSAPP_PHONE_TEXT = `\u200e${WHATSAPP_PHONE}`;
