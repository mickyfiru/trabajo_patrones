export type EventListener<TPayload> = (payload: TPayload) => void | Promise<void>;

type EventMap = Record<string, unknown>;

// Observer Pattern: permite publicar eventos de dominio y conectar listeners sin acoplar
// la reserva con confirmaciones, metricas u otros efectos futuros.
export class EventBus<TEvents extends EventMap = EventMap> {
  private readonly listeners = new Map<keyof TEvents, Set<EventListener<TEvents[keyof TEvents]>>>();

  subscribe<K extends keyof TEvents>(eventName: K, listener: EventListener<TEvents[K]>): void {
    const eventListeners = this.listeners.get(eventName) ?? new Set<EventListener<TEvents[keyof TEvents]>>();
    eventListeners.add(listener as EventListener<TEvents[keyof TEvents]>);
    this.listeners.set(eventName, eventListeners);
  }

  unsubscribe<K extends keyof TEvents>(eventName: K, listener: EventListener<TEvents[K]>): void {
    const eventListeners = this.listeners.get(eventName);
    eventListeners?.delete(listener as EventListener<TEvents[keyof TEvents]>);
  }

  async publish<K extends keyof TEvents>(eventName: K, payload: TEvents[K]): Promise<void> {
    const eventListeners = this.listeners.get(eventName);

    if (!eventListeners) {
      return;
    }

    await Promise.all(
      Array.from(eventListeners).map((listener) => (listener as EventListener<TEvents[K]>)(payload)),
    );
  }
}
