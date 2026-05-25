import type { Meeting } from "./Meeting";
import type { MeetingState } from "./MeetingState";

export class CompletedState implements MeetingState {
  readonly status = "completed";

  confirm(): void {
    throw new Error("Una cita finalizada no puede confirmarse nuevamente.");
  }

  start(): void {
    throw new Error("Una cita finalizada no puede iniciarse nuevamente.");
  }

  complete(): void {
    throw new Error("La cita ya esta finalizada.");
  }

  cancel(): void {
    throw new Error("Una cita finalizada no puede cancelarse.");
  }
}
