import type { BookingStatus } from "../../types/booking";
import type { Meeting } from "./Meeting";

// State Pattern: mueve las reglas de transicion a objetos de estado para evitar
// condicionales dispersos cuando la asistencia crezca.
export interface MeetingState {
  readonly status: BookingStatus;
  confirm(meeting: Meeting): void;
  start(meeting: Meeting): void;
  complete(meeting: Meeting): void;
  cancel(meeting: Meeting): void;
}
