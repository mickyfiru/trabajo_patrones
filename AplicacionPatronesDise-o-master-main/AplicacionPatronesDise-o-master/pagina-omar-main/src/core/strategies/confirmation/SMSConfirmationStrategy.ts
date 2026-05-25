import type { Booking } from "../../types/booking";
import type { ConfirmationStrategy } from "./ConfirmationStrategy";

export class SMSConfirmationStrategy implements ConfirmationStrategy {
  async sendConfirmation(booking: Booking): Promise<void> {
    // Integracion real futura: enviar SMS mediante un proveedor externo.
    console.info("[SMSConfirmationStrategy:mock] Confirmacion por SMS preparada", {
      bookingId: booking.id,
      phone: booking.phone,
    });

    return Promise.resolve();
  }
}
