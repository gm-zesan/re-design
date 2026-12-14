import { type FormEvent, useRef, useState } from "react";
import { Calendar, Clock, Phone, Users } from "lucide-react";
import { wokingStreet } from "../data/wokingstreet";
import { useMotion } from "../motion/useMotion";

export default function ReservePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [guests, setGuests] = useState("2 Guests");
  const [seating, setSeating] = useState("Main Dining Room (8th Floor)");
  const [confirmed, setConfirmed] = useState(false);

  useMotion(rootRef);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#1a1816] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#0f2118] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-4 max-w-4xl">
          <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#e7b848]">
            Dhanmondi · 8th Floor Concord Mumtaz Karim Heritage
          </p>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.025em] font-semibold">
            Reserve a Table
          </h1>
          <p className="text-base text-white/80">
            Lunch, dinner, family gatherings, and group dining overlooking Satmasjid Road.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#f4f5f6]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 bg-white border border-[#e2e4e7] p-8 md:p-10 space-y-6">
            <h2 className="text-3xl font-semibold">Book Your Dining Table</h2>
            {confirmed ? (
              <div className="p-6 bg-[#f4f5f6] border border-[#163024] space-y-2 text-sm">
                <p className="font-semibold text-[#163024]">Reservation Request Received</p>
                <p className="text-[#5a554f]">
                  Thank you — our host desk at Concord Mumtaz Karim Heritage will confirm your
                  table for <strong>{guests}</strong> ({seating}) via phone at{" "}
                  {wokingStreet.location.phone}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs uppercase tracking-[0.12em] font-semibold mb-1.5"
                    >
                      Guest Name
                    </label>
                    <input
                      id="res-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Full Name"
                      className="w-full h-[46px] px-4 border border-[#e2e4e7] text-sm focus:outline-none focus:border-[#1a1816]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs uppercase tracking-[0.12em] font-semibold mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="res-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="01XXX-XXXXXX"
                      className="w-full h-[46px] px-4 border border-[#e2e4e7] text-sm focus:outline-none focus:border-[#1a1816]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs uppercase tracking-[0.12em] font-semibold mb-1.5"
                    >
                      Party Size
                    </label>
                    <select
                      id="res-guests"
                      name="guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full h-[46px] px-3 border border-[#e2e4e7] text-sm bg-white"
                    >
                      <option>2 Guests</option>
                      <option>4 Guests</option>
                      <option>6 Guests</option>
                      <option>8+ Group Dining</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs uppercase tracking-[0.12em] font-semibold mb-1.5"
                    >
                      Date
                    </label>
                    <input
                      id="res-date"
                      name="date"
                      type="date"
                      required
                      className="w-full h-[46px] px-3 border border-[#e2e4e7] text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs uppercase tracking-[0.12em] font-semibold mb-1.5"
                    >
                      Time Slot
                    </label>
                    <select
                      id="res-time"
                      name="time"
                      className="w-full h-[46px] px-3 border border-[#e2e4e7] text-sm bg-white"
                    >
                      <option>1:30 PM (Lunch)</option>
                      <option>3:00 PM (Afternoon)</option>
                      <option>7:00 PM (Dinner)</option>
                      <option>8:30 PM (Dinner)</option>
                      <option>10:00 PM (Late Dinner)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-seating"
                    className="block text-xs uppercase tracking-[0.12em] font-semibold mb-1.5"
                  >
                    Seating Preference
                  </label>
                  <select
                    id="res-seating"
                    name="seating"
                    value={seating}
                    onChange={(e) => setSeating(e.target.value)}
                    className="w-full h-[46px] px-3 border border-[#e2e4e7] text-sm bg-white"
                  >
                    <option>Main Dining Room (8th Floor)</option>
                    <option>Window Side (Satmasjid Road View)</option>
                    <option>Open Smoking Zone</option>
                  </select>
                </div>

                <textarea
                  id="res-notes"
                  name="notes"
                  rows={3}
                  placeholder="Special requests, birthday setup, or spice/allergy notes..."
                  className="w-full p-4 border border-[#e2e4e7] text-sm focus:outline-none focus:border-[#1a1816]"
                />

                <button
                  type="submit"
                  className="h-[48px] px-8 rounded-[99px] bg-[#b8441e] hover:bg-[#963414] text-white text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
                >
                  Request Table Reservation
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#e2e4e7] p-8 space-y-5">
              <p className="font-mono-spec text-xs uppercase tracking-[0.16em] text-[#b8441e]">
                Opening Hours
              </p>
              <div className="divide-y divide-[#e2e4e7] text-sm">
                {wokingStreet.hours.map((h) => (
                  <div key={h.days} className="py-2.5 flex justify-between gap-4">
                    <span className="text-[#5a554f] flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#b8441e]" />
                      {h.days}
                    </span>
                    <span className="font-mono-spec font-medium">{h.time}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 space-y-2 text-sm text-[#5a554f]">
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#b8441e]" />
                  <span>Direct Desk: {wokingStreet.location.phone}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#b8441e]" />
                  <span>Catering &amp; Group Bookings Welcome</span>
                </p>
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#b8441e]" />
                  <span>Free parking available at Concord Mumtaz Karim Heritage</span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
