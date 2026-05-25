import type { CalendarAdapter } from "../adapters/GoogleCalendarAdapter";
import { GoogleCalendarAdapter } from "../adapters/GoogleCalendarAdapter";
import { EventBus } from "../events/EventBus";
import { scheduleConfirmationListener } from "../listeners/scheduleConfirmationListener";
import { sendWelcomeMessageListener } from "../listeners/sendWelcomeMessageListener";
import { updateMetricsListener } from "../listeners/updateMetricsListener";
import type { BookingRepository } from "../repositories/BookingRepository";
import { InMemoryBookingRepository } from "../repositories/BookingRepository";
import type { Booking, BookingEvents, CreateBookingDTO } from "../types/booking";

export type CreateBookingResult = {
  success: true;
  booking: Booking;
  message: string;
};

// Facade Pattern: centraliza el caso de uso de reserva para que React no conozca
// detalles de repositorio, calendario, eventos ni confirmaciones.
export class BookingFacade {
  constructor(
    private readonly repository: BookingRepository,
    private readonly calendarAdapter: CalendarAdapter,
    private readonly eventBus: EventBus<BookingEvents>,
  ) {}

  async crearReserva(datos: CreateBookingDTO): Promise<CreateBookingResult> {
    const booking: Booking = {
      id: this.createBookingId(),
      customerName: datos.customerName.trim(),
      phone: datos.phone.trim(),
      email: datos.email?.trim() || undefined,
      serviceType: datos.serviceType,
      location: datos.location.trim(),
      notes: datos.notes?.trim() || undefined,
      preferredContactMethod: datos.preferredContactMethod,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    const savedBooking = await this.repository.save(booking);
    const calendarEvent = await this.calendarAdapter.createEvent({
      title: "Asistencia vial",
      date: savedBooking.createdAt,
      location: savedBooking.location,
      description: this.createCalendarDescription(savedBooking),
    });

    const bookingWithCalendarEvent: Booking = {
      ...savedBooking,
      calendarEventId: calendarEvent.eventId,
    };

    const persistedBooking = await this.repository.save(bookingWithCalendarEvent);
    await this.eventBus.publish("CitaCreada", persistedBooking);

    return {
      success: true,
      booking: persistedBooking,
      message: "Solicitud recibida. Prepararemos la confirmacion por el canal seleccionado.",
    };
  }

  private createBookingId(): string {
    return `booking-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  private createCalendarDescription(booking: Booking): string {
    return [
      `Cliente: ${booking.customerName}`,
      `Telefono: ${booking.phone}`,
      `Servicio: ${booking.serviceType}`,
      booking.notes ? `Notas: ${booking.notes}` : "Notas: sin notas adicionales",
    ].join("\n");
  }
}

export function createBookingFacade(): BookingFacade {
  const eventBus = new EventBus<BookingEvents>();

  eventBus.subscribe("CitaCreada", sendWelcomeMessageListener);
  eventBus.subscribe("CitaCreada", updateMetricsListener);
  eventBus.subscribe("CitaCreada", scheduleConfirmationListener);

  return new BookingFacade(
    new InMemoryBookingRepository(),
    new GoogleCalendarAdapter(),
    eventBus,
  );
}
