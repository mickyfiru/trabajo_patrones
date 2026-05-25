import type { Booking } from "../types/booking";

export async function sendWelcomeMessageListener(booking: Booking): Promise<void> {
  // Listener mock: aqui podria enviarse un mensaje de bienvenida sin acoplarlo a la fachada.
  console.info("[Observer:CitaCreada] Mensaje de bienvenida preparado", {
    bookingId: booking.id,
    customerName: booking.customerName,
  });

  return Promise.resolve();
}
