import { Inquiry } from "../Contact/sections/Inquiry";
import { Appointment } from "./sections/Appointment";
import { Booking } from "./sections/Booking";
import { Faq } from "./sections/Faq";
import { useSEO } from "../../lib/seo";
import { PAGE_SEO } from "../../lib/seoMeta";

export function AppointmentBooking() {
  useSEO(PAGE_SEO["/appointment-booking"]);

  return (
    <>
      <Inquiry source="appointment" />
      <Booking />
      <Appointment />
      <Faq />
    </>
  );
}
