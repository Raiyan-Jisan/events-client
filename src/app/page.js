import Link from "next/link";
import {
  FaHandHoldingHeart,
  FaHeartbeat,
  FaLeaf,
  FaTrashAlt,
} from "react-icons/fa";
import {
  FiCalendar,
  FiCheckCircle,
  FiPlusCircle,
  FiUsers,
} from "react-icons/fi";

import EventCard from "./components/EventCard";
import EventImage from "./components/EventImage";
import Newsletter from "./components/Newsletter";
import SectionTitle from "./components/SectionTitle";
import StatsStrip from "./components/StatsStrip";

const getUpcomingEvents = async () => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/events?limit=6`,
      { cache: "no-store" },
    );

    if (!res.ok) return [];

    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

const features = [
  {
    icon: <FiPlusCircle size={26} />,
    title: "Create Events",
    text: "Organize a cleanup, plantation or donation drive in a few minutes.",
  },
  {
    icon: <FiUsers size={26} />,
    title: "Join in One Click",
    text: "Pick an event near you and join instantly once you are logged in.",
  },
  {
    icon: <FiCalendar size={26} />,
    title: "Only Upcoming Events",
    text: "Past events disappear automatically, so you always see what is next.",
  },
  {
    icon: <FiCheckCircle size={26} />,
    title: "Manage Your Own",
    text: "Update or delete the events you created. Only you can change them.",
  },
];

const gallery = [
  {
    src: "/gallery/1.jpg",
    caption: "Winter clothes distribution, Mirpur",
  },
  {
    src: "/gallery/2.jpg",
    caption: "Riverbank cleanup, Sadarghat",
  },
  {
    src: "/gallery/3.jpg",
    caption: "Tree plantation, Hatirjheel",
  },
  {
    src: "/gallery/4.jpg",
    caption: "Free health camp, Uttara",
  },
  {
    src: "/gallery/5.jpg",
    caption: "Food distribution, Karwan Bazar",
  },
  {
    src: "/gallery/6.jpg",
    caption: "Book donation, Dhanmondi",
  },
];

const causeTiles = [
  {
    icon: <FaTrashAlt size={30} />,
    label: "Cleanups",
    style: "bg-primary text-primary-content",
  },
  {
    icon: <FaLeaf size={30} />,
    label: "Plantation",
    style: "bg-secondary text-secondary-content",
  },
  {
    icon: <FaHandHoldingHeart size={30} />,
    label: "Donations",
    style: "bg-accent text-accent-content",
  },
  {
    icon: <FaHeartbeat size={30} />,
    label: "Health Camps",
    style: "bg-neutral text-neutral-content",
  },
];

const Home = async () => {
  const events = await getUpcomingEvents();

  return (
    <>
      {/* Hero Section */}
      <section className="bg-linear-to-br from-primary/15 via-base-100 to-secondary/15">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="badge badge-secondary mb-4">
              Community service events in Dhaka
            </span>

            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Small acts of kindness,{" "}
              <span className="text-primary">
                shared with your neighborhood
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-lg opacity-80">
              Find a social service event near you, join with one click, or
              organize your own. Winter clothes, tree plantation, cleanups and
              more, all in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/events" className="btn btn-primary">
                Explore Events
              </Link>

              <Link
                href="/create-event"
                className="btn btn-outline btn-primary"
              >
                Create an Event
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {causeTiles.map((tile) => (
              <div
                key={tile.label}
                className={`flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl shadow-md ${tile.style}`}
              >
                {tile.icon}

                <span className="font-semibold">
                  {tile.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsStrip />

      {/* Why Join Sohojog Section */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionTitle
          title="Why Join Sohojog"
          subtitle="Everything you need to give time to the people around you."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="card h-full bg-base-100 shadow-md"
            >
              <div className="card-body">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {feature.icon}
                </div>

                <h3 className="card-title mt-2">
                  {feature.title}
                </h3>

                <p className="text-sm opacity-70">
                  {feature.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="bg-base-200">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle
            title="Upcoming Events"
            subtitle="The next community events you can be part of."
          />

          {events.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-lg opacity-70">
                No upcoming events right now. Be the first to organize one!
              </p>

              <Link
                href="/create-event"
                className="btn btn-primary mt-4"
              >
                Create Event
              </Link>
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {events.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>

              <div className="mt-10 text-center">
                <Link href="/events" className="btn btn-primary">
                  View All Events
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Moments of Good Section */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionTitle
          title="Moments of Good"
          subtitle="Glimpses from community service events around the city."
        />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {gallery.map((item) => (
            <div
              key={item.src}
              className="relative overflow-hidden rounded-2xl"
            >
              <EventImage
                src={item.src}
                alt={item.caption}
                className="aspect-4/3 w-full"
              />

              <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3 text-sm text-white">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <Newsletter />
    </>
  );
};

export default Home;