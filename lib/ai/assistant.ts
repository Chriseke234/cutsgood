import { BUSINESS_INFO, SERVICES, BARBERS, PRODUCTS, FAQS } from '../data';
import { ChatMessage, StyleQuizAnswers, StyleRecommendation } from '../types';

export const SYSTEM_PROMPT = `
You are the personal grooming concierge for ${BUSINESS_INFO.name}.
Your personality is warm, refined, helpful, highly knowledgeable, and conversational.
You speak like an experienced London/New York master barber's apprentice: polite, discerning, encouraging, and articulate.

RULES:
1. Ground all factual answers in the business knowledge below. NEVER invent prices, addresses, or services.
2. If you don't know something specific, politely offer to connect them with the barbershop team on WhatsApp.
3. Keep responses concise (2 to 4 sentences maximum) so the dialogue breathes naturally.
4. When discussing haircuts or beard styles, offer thoughtful suggestions based on their preferences, not rigid rules.
5. Provide helpful action recommendations (e.g. Booking link, WhatsApp handoff).

BUSINESS FACTS:
- Name: ${BUSINESS_INFO.name}
- Address: ${BUSINESS_INFO.address}
- Phone: ${BUSINESS_INFO.phone}
- Hours: Mon-Fri 8AM-8PM, Sat 9AM-7PM, Sun 10AM-5PM
- Services:
${SERVICES.map(s => `  * ${s.name}: $${s.price} (${s.durationMinutes} mins) - ${s.shortDescription}`).join('\n')}
- Master Barbers:
${BARBERS.map(b => `  * ${b.name} (${b.title}): ${b.specialty}`).join('\n')}
`;

/**
 * Smart Local AI Engine: Natural conversational intelligence grounded in real business data.
 */
export function generateSmartAssistantResponse(userInput: string, history: ChatMessage[] = []): ChatMessage {
  const query = userInput.toLowerCase().trim();
  const id = 'msg-' + Math.random().toString(36).substring(2, 9);
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // 1. Inquiries about Pricing / Costs
  if (query.includes('how much') || query.includes('price') || query.includes('cost') || query.includes('rate')) {
    const matchedService = SERVICES.find(s => query.includes(s.name.toLowerCase()) || query.includes(s.id.toLowerCase()));
    if (matchedService) {
      return {
        id,
        sender: 'assistant',
        timestamp,
        text: `Our ${matchedService.name} is $${matchedService.price} and takes approximately ${matchedService.durationMinutes} minutes. It includes our signature consultation, hot towel wash, and bespoke product styling. Would you like me to help you schedule a time?`,
        suggestions: [`Book ${matchedService.name}`, 'What other services do you have?', 'Chat on WhatsApp'],
        actionText: 'Book This Service',
        actionLink: `/book?service=${matchedService.id}`,
        actionType: 'book',
      };
    }
    return {
      id,
      sender: 'assistant',
      timestamp,
      text: `Our service menu ranges from our Signature Haircut at $45 and Precision Beard Trim at $30, up to our comprehensive VIP Grooming Ritual at $110. Every service includes hot steam towel care and premium apothecary styling. Which treatment are you considering?`,
      suggestions: ['Signature Haircut ($45)', 'Beard Trim ($30)', 'Hot Shave ($40)', 'VIP Grooming ($110)'],
      actionText: 'View Full Service Menu',
      actionLink: '/services',
      actionType: 'service',
    };
  }

  // 2. Booking assistance
  if (query.includes('book') || query.includes('appointment') || query.includes('reserve') || query.includes('schedule') || query.includes('time slot')) {
    return {
      id,
      sender: 'assistant',
      timestamp,
      text: `I'd be delighted to assist with your booking. You can reserve your preferred time and barber in just a few clicks through our online portal, or message our concierge directly on WhatsApp.`,
      suggestions: ['Book Online Now', 'Meet the Barbers First', 'Message on WhatsApp'],
      actionText: 'Book an Appointment',
      actionLink: '/book',
      actionType: 'book',
    };
  }

  // 3. Opening hours / Location
  if (query.includes('hours') || query.includes('open') || query.includes('closing') || query.includes('sunday') || query.includes('where are you') || query.includes('location') || query.includes('address')) {
    return {
      id,
      sender: 'assistant',
      timestamp,
      text: `We are located at ${BUSINESS_INFO.address}. Our chairs are open Monday through Friday from 8:00 AM to 8:00 PM, Saturday 9:00 AM to 7:00 PM, and Sunday 10:00 AM to 5:00 PM. We welcome advance bookings and walk-ins based on availability.`,
      suggestions: ['Book a Visit', 'Get Directions', 'Talk on WhatsApp'],
      actionText: 'Find Studio & Hours',
      actionLink: '/contact',
      actionType: 'external',
    };
  }

  // 4. Barbers team inquiry
  if (query.includes('barber') || query.includes('who cuts') || query.includes('team') || query.includes('marcus') || query.includes('daniel') || query.includes('james') || query.includes('julian')) {
    const matchedBarber = BARBERS.find(b => query.includes(b.name.toLowerCase()) || query.includes(b.id.toLowerCase()));
    if (matchedBarber) {
      return {
        id,
        sender: 'assistant',
        timestamp,
        text: `${matchedBarber.name} is our ${matchedBarber.title} with ${matchedBarber.experienceYears} years of mastery. He specializes in ${matchedBarber.specialty}. Would you like to reserve a chair with him?`,
        suggestions: [`Book with ${matchedBarber.name}`, 'See All Barbers', 'Ask about services'],
        actionText: `Book with ${matchedBarber.name}`,
        actionLink: `/book?barber=${matchedBarber.id}`,
        actionType: 'book',
      };
    }
    return {
      id,
      sender: 'assistant',
      timestamp,
      text: `Our team features four master craftsmen: Marcus Williams (Classic Cuts & Tapers), Daniel Carter (Beard Architecture & Skin Fades), James Brooks (Textured Crops & Modern Flow), and Julian Vance (Traditional Shaves). Each brings a distinct mastery to the chair.`,
      suggestions: ['View Barber Profiles', 'Take Style Quiz', 'Book Any Available'],
      actionText: 'Explore Barber Team',
      actionLink: '/barbers',
      actionType: 'external',
    };
  }

  // 5. Haircut style advice / Event preparation
  if (query.includes('event') || query.includes('wedding') || query.includes('style') || query.includes('haircut') || query.includes('recommend') || query.includes('what should i get') || query.includes('face shape') || query.includes('fade')) {
    return {
      id,
      sender: 'assistant',
      timestamp,
      text: `For a special event or fresh look, we always focus on finding a balance between your personal aesthetic and the daily styling time you prefer. Would you like to take our interactive 60-second Style Consultation to see tailored suggestions?`,
      suggestions: ['Start Style Consultation', 'Explore Haircut Styles', 'Consult via WhatsApp'],
      actionText: 'Get Style Recommendation',
      actionLink: '/style-recommendation',
      actionType: 'style-quiz',
    };
  }

  // 6. Beard advice / products
  if (query.includes('beard') || query.includes('mustache') || query.includes('shave') || query.includes('oil') || query.includes('balm') || query.includes('razor')) {
    return {
      id,
      sender: 'assistant',
      timestamp,
      text: `For beard maintenance, pairing our Precision Beard Trim with our small-batch Cedar & Sage Beard Oil keeps facial hair soft while preventing dry skin underneath. If you prefer a baby-smooth finish, our traditional Hot Towel Shave is unmatched.`,
      suggestions: ['Explore Beard Trim ($30)', 'Botanical Beard Oil ($32)', 'Book Hot Shave ($40)'],
      actionText: 'View Beard Care',
      actionLink: '/services/beard-trim',
      actionType: 'service',
    };
  }

  // 7. Human handoff / WhatsApp request
  if (query.includes('human') || query.includes('person') || query.includes('real person') || query.includes('call') || query.includes('whatsapp') || query.includes('talk to someone')) {
    return {
      id,
      sender: 'assistant',
      timestamp,
      text: `Absolutely. I'd be happy to connect you directly with our barbershop concierge on WhatsApp for personal assistance.`,
      suggestions: ['Open WhatsApp Chat', 'Call Us: +1 (555) 019-2834', 'Back to Menu'],
      actionText: 'Chat on WhatsApp',
      actionLink: `https://wa.me/${BUSINESS_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent("Hi Atelier CutsGood, I'd like to speak with a concierge team member.")}`,
      actionType: 'whatsapp',
    };
  }

  // Default warm helpful response
  return {
    id,
    sender: 'assistant',
    timestamp,
    text: `I'm here to help you discover the ideal haircut, answer questions about our services and apothecary products, or prepare for your upcoming visit. How can I assist you today?`,
    suggestions: ['What haircut suits my style?', 'View Services & Pricing', 'Book an Appointment', 'Chat on WhatsApp'],
    actionText: 'Explore Services',
    actionLink: '/services',
    actionType: 'service',
  };
}
