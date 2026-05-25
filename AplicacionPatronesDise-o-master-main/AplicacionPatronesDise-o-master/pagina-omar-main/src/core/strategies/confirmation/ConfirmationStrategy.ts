import type { Booking } from "../../types/booking";

// Strategy Pattern: encapsula cada canal de confirmacion para poder cambiar WhatsApp,
// Email o SMS sin modificar el flujo de reserva.
export interface ConfirmationStrategy {
  sendConfirmation(booking: Booking): Promise<void>;
}
