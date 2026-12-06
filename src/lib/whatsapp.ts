export interface EnquiryFormPayload {
  name: string;
  phone: string;
  email: string;
  organization: string;
  serviceRequired: string;
  budgetRange: string;
  projectDescription: string;
}

export function formatWhatsAppEnquiryMessage(data: EnquiryFormPayload): string {
  return [
    'Hello VM Nexora Solutions Team,',
    '',
    'I would like to request a consultation / project quote:',
    `• Name: ${data.name}`,
    `• Phone: ${data.phone}`,
    `• Email: ${data.email}`,
    `• Business / College Name: ${data.organization}`,
    `• Service Required: ${data.serviceRequired}`,
    `• Budget Range: ${data.budgetRange}`,
    `• Project Description: ${data.projectDescription}`,
    '',
    'Please connect with me to discuss the next steps.',
  ].join('\n');
}

export function buildWhatsAppLink(phone: string, message?: string): string {
  const cleanDigits = phone.replace(/\D/g, '');
  const fullNumber = cleanDigits.startsWith('91') ? cleanDigits : `91${cleanDigits}`;
  const baseUrl = `https://wa.me/${fullNumber}`;
  if (!message) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}
