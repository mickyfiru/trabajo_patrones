export type ServiceType = "battery" | "tire" | "fuel" | "other";

export type BookingStatus = "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";

export type BookingContactMethod = "whatsapp" | "email" | "sms";

export type Booking = {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  serviceType: ServiceType;
  location: string;
  notes?: string;
  preferredContactMethod: BookingContactMethod;
  status: BookingStatus;
  createdAt: string;
  calendarEventId?: string;
};

export type CreateBookingDTO = {
  customerName: string;
  phone: string;
  email?: string;
  serviceType: ServiceType;
  location: string;
  notes?: string;
  preferredContactMethod: BookingContactMethod;
};

export type CalendarEventDTO = {
  title: string;
  date: string;
  location: string;
  description: string;
};

export type BookingEvents = {
  CitaCreada: Booking;
};
