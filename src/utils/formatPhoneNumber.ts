/**
 * Formats a phone number with spaces for better readability
 * @param phoneNumber - The phone number to format
 * @returns Formatted phone number string
 */
export const formatPhoneNumber = (phoneNumber: string | number): string => {
  // Remove any non-digit characters
  const cleaned = String(phoneNumber).replace(/\D/g, '');

  // Check if the input is of correct length
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{3,4})$/);

  if (match) {
    return `${match[1]} ${match[2]} ${match[3]}`;
  }

  return String(phoneNumber);
};
