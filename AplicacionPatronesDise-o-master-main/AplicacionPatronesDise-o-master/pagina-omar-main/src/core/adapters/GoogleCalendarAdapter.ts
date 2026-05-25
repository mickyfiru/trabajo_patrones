import type { CalendarEventDTO } from "../types/booking";

export type CalendarEventResult = {
  eventId: string;
};

export interface CalendarAdapter {
  createEvent(data: CalendarEventDTO): Promise<CalendarEventResult>;
  updateEvent(eventId: string, data: CalendarEventDTO): Promise<CalendarEventResult>;
  deleteEvent(eventId: string): Promise<void>;
}

// Adapter Pattern: aisla a la app de Google Calendar para que el frontend y la fachada
// dependan de una interfaz estable, no del SDK o API externa concreta.
export class GoogleCalendarAdapter implements CalendarAdapter {
  async createEvent(data: CalendarEventDTO): Promise<CalendarEventResult> {
    // Integracion real futura: llamar aqui a Google Calendar API con OAuth/credenciales seguras.
    const eventId = `mock-google-event-${Date.now()}`;
    console.info("[GoogleCalendarAdapter:mock] Evento creado", { eventId, data });

    return Promise.resolve({ eventId });
  }

  async updateEvent(eventId: string, data: CalendarEventDTO): Promise<CalendarEventResult> {
    // Integracion real futura: actualizar el evento en Google Calendar por eventId.
    console.info("[GoogleCalendarAdapter:mock] Evento actualizado", { eventId, data });

    return Promise.resolve({ eventId });
  }

  async deleteEvent(eventId: string): Promise<void> {
    // Integracion real futura: eliminar o cancelar el evento en Google Calendar por eventId.
    console.info("[GoogleCalendarAdapter:mock] Evento eliminado", { eventId });

    return Promise.resolve();
  }
}
