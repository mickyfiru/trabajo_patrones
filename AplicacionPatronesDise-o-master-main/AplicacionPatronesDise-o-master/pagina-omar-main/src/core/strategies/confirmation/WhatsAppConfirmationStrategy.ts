import type { Booking } from "../../types/booking";
import type { ConfirmationStrategy } from "./ConfirmationStrategy";

export class WhatsAppConfirmationStrategy implements ConfirmationStrategy {
  async sendConfirmation(booking: Booking): Promise<void> {
    // Integracion real futura: enviar mensaje por WhatsApp Business API.
    console.info("[WhatsAppConfirmationStrategy:mock] Confirmacion por WhatsApp preparada", {
      bookingId: booking.id,
      phone: booking.phone,
    });

    return Promise.resolve();
  }
}
