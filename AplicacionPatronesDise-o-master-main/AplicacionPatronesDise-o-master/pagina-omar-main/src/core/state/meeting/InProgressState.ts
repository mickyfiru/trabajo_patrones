import { CompletedState } from "./CompletedState";
import type { Meeting } from "./Meeting";
import type { MeetingState } from "./MeetingState";

export class InProgressState implements MeetingState {
  readonly status = "in_progress";

  confirm(): void {
    throw new Error("Una cita en progreso ya fue confirmada.");
  }

  start(): void {
    throw new Error("La cita ya esta en progreso.");
  }

  complete(meeting: Meeting): void {
    meeting.setState(new CompletedState());
  }

  cancel(): void {
    throw new Error("Una cita en progreso no puede cancelarse desde este flujo.");
  }
}
