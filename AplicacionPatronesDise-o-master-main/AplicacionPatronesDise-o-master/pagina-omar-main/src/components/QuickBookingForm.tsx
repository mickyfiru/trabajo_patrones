import { FormEvent, useState } from "react";
import { CalendarCheck, Send } from "lucide-react";
import { createBookingFacade } from "../core/facades/BookingFacade";
import type { BookingContactMethod, CreateBookingDTO, ServiceType } from "../core/types/booking";

const bookingFacade = createBookingFacade();

const initialForm: CreateBookingDTO = {
  customerName: "",
  phone: "",
  serviceType: "battery",
  location: "",
  notes: "",
  preferredContactMethod: "whatsapp",
};

const serviceOptions: Array<{ value: ServiceType; label: string }> = [
  { value: "battery", label: "Bateria" },
  { value: "tire", label: "Neumatico" },
  { value: "fuel", label: "Combustible" },
  { value: "other", label: "Otro" },
];

const contactOptions: Array<{ value: BookingContactMethod; label: string }> = [
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "sms", label: "SMS" },
];

export function QuickBookingForm() {
  const [form, setForm] = useState<CreateBookingDTO>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const updateField = <K extends keyof CreateBookingDTO>(field: K, value: CreateBookingDTO[K]) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const result = await bookingFacade.crearReserva(form);
      setFeedback(`${result.message} Codigo mock: ${result.booking.id}`);
      setForm(initialForm);
    } catch (error) {
      const message = error instanceof Error ? error.message : "No pudimos registrar la solicitud.";
      setFeedback(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto mt-8 max-w-5xl rounded-2xl border border-bronze/25 bg-card/75 p-6 text-left shadow-black/30 sm:p-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-phoenix">Solicitud rapida</p>
          <h3 className="mt-2 text-xl font-extrabold uppercase tracking-[0.14em] text-ivory">
            Reserva mock para futuras asistencias
          </h3>
        </div>
        <CalendarCheck className="h-8 w-8 text-phoenix" aria-hidden="true" />
      </div>

      <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-xs font-extrabold uppercase tracking-[0.18em] text-ash">Nombre</span>
          <input
            className="w-full rounded-xl border border-bronze/30 bg-obsidian/80 px-4 py-3 text-sm text-ivory outline-none transition placeholder:text-ash/60 focus:border-phoenix focus:ring-2 focus:ring-phoenix/20"
            required
            value={form.customerName}
            onChange={(event) => updateField("customerName", event.target.value)}
            placeholder="Nombre del cliente"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-extrabold uppercase tracking-[0.18em] text-ash">Telefono</span>
          <input
            className="w-full rounded-xl border border-bronze/30 bg-obsidian/80 px-4 py-3 text-sm text-ivory outline-none transition placeholder:text-ash/60 focus:border-phoenix focus:ring-2 focus:ring-phoenix/20"
            required
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="+56 9 1234 5678"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-extrabold uppercase tracking-[0.18em] text-ash">Tipo de servicio</span>
          <select
            className="w-full rounded-xl border border-bronze/30 bg-obsidian/80 px-4 py-3 text-sm text-ivory outline-none transition focus:border-phoenix focus:ring-2 focus:ring-phoenix/20"
            value={form.serviceType}
            onChange={(event) => updateField("serviceType", event.target.value as ServiceType)}
          >
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-extrabold uppercase tracking-[0.18em] text-ash">Metodo</span>
          <select
            className="w-full rounded-xl border border-bronze/30 bg-obsidian/80 px-4 py-3 text-sm text-ivory outline-none transition focus:border-phoenix focus:ring-2 focus:ring-phoenix/20"
            value={form.preferredContactMethod}
            onChange={(event) => updateField("preferredContactMethod", event.target.value as BookingContactMethod)}
          >
            {contactOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        {form.preferredContactMethod === "email" ? (
          <label className="block md:col-span-2">
            <span className="mb-2 block text-xs font-extrabold uppercase tracking-[0.18em] text-ash">Email opcional</span>
            <input
              className="w-full rounded-xl border border-bronze/30 bg-obsidian/80 px-4 py-3 text-sm text-ivory outline-none transition placeholder:text-ash/60 focus:border-phoenix focus:ring-2 focus:ring-phoenix/20"
              type="email"
              value={form.email ?? ""}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="cliente@correo.cl"
            />
          </label>
        ) : null}

        <label className="block md:col-span-2">
          <span className="mb-2 block text-xs font-extrabold uppercase tracking-[0.18em] text-ash">Ubicacion</span>
          <input
            className="w-full rounded-xl border border-bronze/30 bg-obsidian/80 px-4 py-3 text-sm text-ivory outline-none transition placeholder:text-ash/60 focus:border-phoenix focus:ring-2 focus:ring-phoenix/20"
            required
            value={form.location}
            onChange={(event) => updateField("location", event.target.value)}
            placeholder="Ruta, comuna o referencia"
          />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-xs font-extrabold uppercase tracking-[0.18em] text-ash">Notas opcionales</span>
          <textarea
            className="min-h-28 w-full resize-y rounded-xl border border-bronze/30 bg-obsidian/80 px-4 py-3 text-sm text-ivory outline-none transition placeholder:text-ash/60 focus:border-phoenix focus:ring-2 focus:ring-phoenix/20"
            value={form.notes ?? ""}
            onChange={(event) => updateField("notes", event.target.value)}
            placeholder="Describe brevemente la situacion"
          />
        </label>

        <div className="flex flex-col gap-3 md:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-ash">
            Esta solicitud usa mocks seguros. WhatsApp sigue siendo el canal principal para emergencias reales.
          </p>
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-phoenix/40 bg-phoenix/10 px-6 py-3 text-sm font-extrabold uppercase tracking-[0.16em] text-phoenix transition hover:bg-phoenix hover:text-obsidian focus:outline-none focus:ring-2 focus:ring-phoenix focus:ring-offset-2 focus:ring-offset-obsidian disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
          >
            <Send className="h-4 w-4" />
            {isSubmitting ? "Enviando..." : "Enviar solicitud"}
          </button>
        </div>
      </form>

      {feedback ? (
        <p className="mt-5 rounded-xl border border-phoenix/30 bg-phoenix/10 px-4 py-3 text-sm font-semibold text-ivory">
          {feedback}
        </p>
      ) : null}
    </div>
  );
}
