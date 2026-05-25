import type { Booking, BookingContactMethod } from "../types/booking";
import { ConfirmationContext } from "../strategies/confirmation/ConfirmationContext";
import type { ConfirmationStrategy } from "../strategies/confirmation/ConfirmationStrategy";
import { EmailConfirmationStrategy } from "../strategies/confirmation/EmailConfirmationStrategy";
import { SMSConfirmationStrategy } from "../strategies/confirmation/SMSConfirmationStrategy";
import { WhatsAppConfirmationStrategy } from "../strategies/confirmation/WhatsAppConfirmationStrategy";

const strategyByContactMethod = {
  email: new EmailConfirmationStrategy(),
  sms: new SMSConfirmationStrategy(),
  whatsapp: new WhatsAppConfirmationStrategy(),
} satisfies Record<BookingContactMethod, ConfirmationStrategy>;

export async function scheduleConfirmationListener(booking: Booking): Promise<void> {
  const strategy = strategyByContactMethod[booking.preferredContactMethod];
  const context = new ConfirmationContext(strategy);

  await context.send(booking);
}
