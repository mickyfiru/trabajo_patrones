import { CancelledState } from "./CancelledState";
import { InProgressState } from "./InProgressState";
import type { Meeting } from "./Meeting";
import type { MeetingState } from "./MeetingState";

export class ConfirmedState implements MeetingState {
  readonly status = "confirmed";

  confirm(): void {
    throw new Error("La cita ya esta confirmada.");
  }

  start(meeting: Meeting): void {
    meeting.setState(new InProgressState());
  }

  complete(): void {
    throw new Error("Una cita confirmada debe estar en progreso antes de finalizar.");
  }

  cancel(meeting: Meeting): void {
    meeting.setState(new CancelledState());
  }
}
