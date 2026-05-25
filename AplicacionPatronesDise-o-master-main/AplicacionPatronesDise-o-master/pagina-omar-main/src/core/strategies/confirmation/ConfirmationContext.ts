import type { Booking } from "../../types/booking";
import type { ConfirmationStrategy } from "./ConfirmationStrategy";

export class ConfirmationContext {
  constructor(private readonly strategy: ConfirmationStrategy) {}

  async send(booking: Booking): Promise<void> {
    return this.strategy.sendConfirmation(booking);
  }
}
