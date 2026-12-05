import Link from "next/link";
import { FiCalendar, FiMapPin } from "react-icons/fi";
import EventImage from "./EventImage";
import { formatDate } from "@/lib/formatDate";

const shortMonths = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const EventCard = ({ event }) => {
  const [, month, day] = event.eventDate.split("-");

  return (
    <div className="card h-full bg-base-100 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <figure className="relative">
        <EventImage
          src={event.thumbnail}
          alt={event.title}
          className="aspect-video w-full"
        />
        <div className="absolute left-3 top-3 rounded-xl bg-base-100 px-3 py-1 text-center shadow">
          <p className="text-xl font-bold leading-none text-primary">
            {Number(day)}
          </p>
          <p className="text-xs font-semibold uppercase">
            {shortMonths[Number(month) - 1]}
          </p>
        </div>
        <span className="badge badge-secondary absolute right-3 top-3">
          {event.eventType}
        </span>
      </figure>

      <div className="card-body">
        <h3 className="card-title line-clamp-1">{event.title}</h3>
        <p className="flex items-center gap-2 text-sm opacity-80">
          <FiMapPin className="shrink-0 text-primary" />
          <span className="line-clamp-1">{event.location}</span>
        </p>
        <p className="flex items-center gap-2 text-sm opacity-80">
          <FiCalendar className="shrink-0 text-primary" />
          {formatDate(event.eventDate)}
        </p>
        <div className="card-actions mt-auto pt-3">
          <Link
            href={`/events/${event._id}`}
            className="btn btn-primary btn-sm w-full"
          >
            View Event
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;