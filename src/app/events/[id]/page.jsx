import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiCalendar, FiMapPin, FiUser, FiUsers } from "react-icons/fi";
import EventImage from "../../components/EventImage";
import JoinButton from "../../components/JoinButton";
import { formatDate } from "@/lib/formatDate";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const getEvent = async (id) => {
  const res = await fetch(`${SERVER_URL}/events/${id}`, { cache: "no-store" });
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error("Failed to load event");
  return res.json();
};

const getParticipants = async (id) => {
  const res = await fetch(`${SERVER_URL}/events/${id}/participants`, {
    cache: "no-store",
  });
  if (!res.ok) return 0;
  const data = await res.json();
  return data.count;
};

const EventDetailsPage = async ({ params }) => {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();

  const participants = await getParticipants(id);

  const today = new Date().toISOString().split("T")[0];
  const isPast = event.eventDate < today;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/events"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-secondary hover:underline"
      >
        <FiArrowLeft /> Back to events
      </Link>

      <EventImage
        src={event.thumbnail}
        alt={event.title}
        className="aspect-21/9 w-full rounded-2xl"
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <span className="badge badge-secondary">{event.eventType}</span>
          <h1 className="mt-3 text-3xl font-bold text-primary md:text-4xl">
            {event.title}
          </h1>
          <h2 className="mb-2 mt-8 text-xl font-semibold">About this event</h2>
          <p className="whitespace-pre-line leading-relaxed opacity-80">
            {event.description}
          </p>
        </div>

        <div className="card h-fit bg-base-100 shadow-lg">
          <div className="card-body gap-4">
            <p className="flex items-start gap-3">
              <FiCalendar className="mt-1 shrink-0 text-primary" />
              <span>
                <span className="block text-xs opacity-60">Date</span>
                {formatDate(event.eventDate)}
              </span>
            </p>
            <p className="flex items-start gap-3">
              <FiMapPin className="mt-1 shrink-0 text-primary" />
              <span>
                <span className="block text-xs opacity-60">Location</span>
                {event.location}
              </span>
            </p>
            <p className="flex items-start gap-3">
              <FiUser className="mt-1 shrink-0 text-primary" />
              <span>
                <span className="block text-xs opacity-60">Organized by</span>
                {event.creatorName || event.creatorEmail}
              </span>
            </p>
            <p className="flex items-start gap-3">
              <FiUsers className="mt-1 shrink-0 text-primary" />
              <span>
                <span className="block text-xs opacity-60">Joined so far</span>
                {participants} {participants === 1 ? "person" : "people"}
              </span>
            </p>
            <JoinButton eventId={event._id} isPast={isPast} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetailsPage;