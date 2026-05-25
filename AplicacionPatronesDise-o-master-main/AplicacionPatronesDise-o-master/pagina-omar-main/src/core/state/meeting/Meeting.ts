import type { BookingStatus } from "../../types/booking";
import { CancelledState } from "./CancelledState";
import { CompletedState } from "./CompletedState";
import { ConfirmedState } from "./ConfirmedState";
import { InProgressState } from "./InProgressState";
import type { MeetingState } from "./MeetingState";
import { PendingState } from "./PendingState";

const stateByStatus: Record<BookingStatus, () => MeetingState> = {
  cancelled: () => new CancelledState(),
  completed: () => new CompletedState(),
  confirmed: () => new ConfirmedState(),
  in_progress: () => new InProgressState(),
  pending: () => new PendingState(),
};

export class Meeting {
  private state: MeetingState;

  constructor(initialStatus: BookingStatus = "pending") {
    this.state = stateByStatus[initialStatus]();
  }

  get status(): BookingStatus {
    return this.state.status;
  }

  setState(state: MeetingState): void {
    this.state = state;
  }

  confirm(): void {
    this.state.confirm(this);
  }

  start(): void {
    this.state.start(this);
  }

  complete(): void {
    this.state.complete(this);
  }

  cancel(): void {
    this.state.cancel(this);
  }
}
