import { CancelledState } from "./CancelledState";
import { ConfirmedState } from "./ConfirmedState";
import type { Meeting } from "./Meeting";
import type { MeetingState } from "./MeetingState";

export class PendingState implements MeetingState {
  readonly status = "pending";

  confirm(meeting: Meeting): void {
    meeting.setState(new ConfirmedState());
  }

  start(): void {
    throw new Error("Una cita pendiente debe confirmarse antes de iniciar.");
  }

  complete(): void {
    throw new Error("Una cita pendiente no puede finalizarse directamente.");
  }

  cancel(meeting: Meeting): void {
    meeting.setState(new CancelledState());
  }
}
