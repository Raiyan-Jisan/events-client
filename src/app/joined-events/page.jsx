"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import EventCard from "../components/EventCard";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const JoinedEventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJoinedEvents = async () => {
      try {
        const token = await getTokenFromClient();
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/my-joined-events`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);
        setEvents(data);
      } catch (error) {
        toast.error("Could not load joined events");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadJoinedEvents();
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-primary md:text-4xl">
          Joined Events
        </h1>
        <p className="mt-2 opacity-70">
          The events you have joined, ordered by date.
        </p>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="skeleton h-80 w-full"></div>
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg opacity-70">You have not joined any events yet.</p>
          <Link href="/events" className="btn btn-primary mt-4">
            Browse Events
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

export default JoinedEventsPage;