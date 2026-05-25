import type { Booking } from "../types/booking";

export async function updateMetricsListener(booking: Booking): Promise<void> {
  // Listener mock: aqui se podria actualizar analitica operacional o dashboards.
  console.info("[Observer:CitaCreada] Metricas actualizadas en mock", {
    bookingId: booking.id,
    serviceType: booking.serviceType,
  });

  return Promise.resolve();
}
