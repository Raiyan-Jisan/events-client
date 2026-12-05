import Link from "next/link";
import EventCard from "../components/EventCard";
import { EVENT_TYPES } from "@/lib/eventTypes";

const getEvents = async (type, search) => {
  const params = new URLSearchParams();
  if (type && type !== "All") params.set("type", type);
  if (search) params.set("search", search);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/events?${params.toString()}`,
    { cache: "no-store" },
  );
  if (!res.ok) throw new Error("Failed to load events");
  return res.json();
};

const EventsPage = async ({ searchParams }) => {
  const { type = "All", search = "" } = await searchParams;
  const events = await getEvents(type, search);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-primary md:text-4xl">
          Upcoming Events
        </h1>
        <p className="mt-2 opacity-70">
          Find a cause near you and join hands.
        </p>
      </div>

      <form className="mb-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <input
          name="search"
          defaultValue={search}
          placeholder="Search by event title"
          className="input w-full sm:max-w-xs"
        />
        <select
          name="type"
          defaultValue={type}
          className="select w-full sm:max-w-50"
        >
          <option value="All">All Types</option>
          {EVENT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </form>

      {events.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg opacity-70">
            No upcoming events found. Be the first to organize one!
          </p>
          <Link href="/create-event" className="btn btn-primary mt-4">
            Create Event
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
};

export default EventsPage;