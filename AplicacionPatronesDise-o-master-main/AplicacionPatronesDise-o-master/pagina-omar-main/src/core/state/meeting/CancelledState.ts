import type { Meeting } from "./Meeting";
import type { MeetingState } from "./MeetingState";

export class CancelledState implements MeetingState {
  readonly status = "cancelled";

  confirm(): void {
    throw new Error("Una cita cancelada no puede confirmarse.");
  }

  start(): void {
    throw new Error("Una cita cancelada no puede iniciarse.");
  }

  complete(): void {
    throw new Error("Una cita cancelada no puede finalizarse.");
  }

  cancel(): void {
    throw new Error("La cita ya esta cancelada.");
  }
}
