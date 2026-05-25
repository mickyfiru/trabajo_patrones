import type { Booking } from "../types/booking";

export interface BookingRepository {
  save(booking: Booking): Promise<Booking>;
  findById(id: string): Promise<Booking | null>;
}

// Repository mock: conserva las reservas en memoria hasta que exista un backend real.
export class InMemoryBookingRepository implements BookingRepository {
  private readonly bookings = new Map<string, Booking>();

  async save(booking: Booking): Promise<Booking> {
    this.bookings.set(booking.id, booking);
    console.info("[BookingRepository:mock] Reserva guardada", booking);

    return Promise.resolve(booking);
  }

  async findById(id: string): Promise<Booking | null> {
    return Promise.resolve(this.bookings.get(id) ?? null);
  }
}
