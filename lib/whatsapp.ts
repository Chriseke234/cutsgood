import { BUSINESS_INFO } from './data';

export interface WhatsAppBookingParams {
  serviceName?: string;
  barberName?: string;
  date?: string;
  time?: string;
  customerName?: string;
}

export interface WhatsAppInquiryParams {
  topic?: 'service' | 'booking' | 'product' | 'general' | 'ai-handoff';
  serviceName?: string;
  productName?: string;
  customMessage?: string;
}

/**
 * Normalizes phone numbers for WhatsApp URL (removes +, spaces, dashes, parentheses)
 */
export function getCleanWhatsAppNumber(numberStr?: string): string {
  const raw = numberStr || BUSINESS_INFO.whatsappNumber || "15550192834";
  return raw.replace(/[^0-9]/g, '');
}

/**
 * Builds a direct WhatsApp chat link with an URL-encoded contextual message.
 */
export function generateWhatsAppBookingUrl(params: WhatsAppBookingParams): string {
  const number = getCleanWhatsAppNumber();
  let message = `Hi ${BUSINESS_INFO.name}, I would like to request an appointment.`;

  if (params.serviceName) {
    message += `\n- Service: ${params.serviceName}`;
  }
  if (params.barberName && params.barberName !== 'Any Master Barber') {
    message += `\n- Preferred Barber: ${params.barberName}`;
  }
  if (params.date) {
    message += `\n- Preferred Date: ${params.date}`;
  }
  if (params.time) {
    message += `\n- Preferred Time: ${params.time}`;
  }
  if (params.customerName) {
    message += `\n- Name: ${params.customerName}`;
  }

  message += `\n\nCould you please let me know your availability? Thank you!`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function generateWhatsAppInquiryUrl(params: WhatsAppInquiryParams): string {
  const number = getCleanWhatsAppNumber();
  let message = `Hi ${BUSINESS_INFO.name}, `;

  if (params.topic === 'ai-handoff') {
    message += `I was speaking with your AI grooming assistant on your website and would like to speak directly with a team member about: "${params.customMessage || 'booking and services'}".`;
  } else if (params.topic === 'service' && params.serviceName) {
    message += `I have a question regarding your "${params.serviceName}" service. Could you provide more details?`;
  } else if (params.topic === 'product' && params.productName) {
    message += `I would like to inquire about purchasing the "${params.productName}" grooming product.`;
  } else if (params.customMessage) {
    message += params.customMessage;
  } else {
    message += `I'm browsing your website and would like to inquire about appointments and grooming services.`;
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
