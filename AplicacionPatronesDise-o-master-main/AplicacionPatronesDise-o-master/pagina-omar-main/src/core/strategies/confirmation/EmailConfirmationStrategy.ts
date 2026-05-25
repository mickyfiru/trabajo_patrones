import type { Booking } from "../../types/booking";
import type { ConfirmationStrategy } from "./ConfirmationStrategy";

export class EmailConfirmationStrategy implements ConfirmationStrategy {
  async sendConfirmation(booking: Booking): Promise<void> {
    // Integracion real futura: enviar email mediante proveedor transaccional seguro.
    console.info("[EmailConfirmationStrategy:mock] Confirmacion por email preparada", {
      bookingId: booking.id,
      email: booking.email ?? "email-no-informado",
    });

    return Promise.resolve();
  }
}
