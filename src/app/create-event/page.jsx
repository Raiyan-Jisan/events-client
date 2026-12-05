"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { getTokenFromClient } from "@/lib/getTokenFromClient";
import { EVENT_TYPES } from "@/lib/eventTypes";

const CreateEventPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    setMinDate(`${d.getFullYear()}-${month}-${day}`);
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    const form = e.target;
    const title = form.title.value;
    const description = form.description.value;
    const eventType = form.eventType.value;
    const thumbnail = form.thumbnail.value;
    const location = form.location.value;
    const eventDate = form.eventDate.value;

    if (title.trim().length < 5) {
      toast.error("Title must be at least 5 characters");
      return;
    }
    if (description.trim().length < 20) {
      toast.error("Description must be at least 20 characters");
      return;
    }
    if (!eventType) {
      toast.error("Please select an event type");
      return;
    }
    if (!eventDate || eventDate < minDate) {
      toast.error("Event date must be in the future");
      return;
    }

    setLoading(true);
    try {
      const token = await getTokenFromClient();

      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          eventType,
          thumbnail,
          location,
          eventDate,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Failed to create event");
        return;
      }

      toast.success("Event created successfully!");
      router.push("/events");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-base-200 px-4 py-12">
      <div className="card mx-auto w-full max-w-2xl bg-base-100 shadow-xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold text-primary md:text-4xl">
            Create an Event
          </h1>
          <p className="text-sm opacity-70">
            Organize a social service event and invite your neighbors.
          </p>

          <form onSubmit={handleCreate} className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Event Title</label>
              <input
                name="title"
                type="text"
                required
                placeholder="Winter Clothes Distribution"
                className="input w-full"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Description</label>
              <textarea
                name="description"
                required
                rows={4}
                placeholder="What will happen, who can join, what to bring..."
                className="textarea w-full"
              ></textarea>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium">Event Type</label>
                <select
                  name="eventType"
                  defaultValue=""
                  required
                  className="select w-full"
                >
                  <option value="" disabled>
                    Select a type
                  </option>
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Event Date</label>
                <input
                  name="eventDate"
                  type="date"
                  required
                  min={minDate}
                  className="input w-full"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Thumbnail Image URL</label>
              <input
                name="thumbnail"
                type="url"
                required
                placeholder="https://example.com/event-photo.jpg"
                className="input w-full"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Location</label>
              <input
                name="location"
                type="text"
                required
                placeholder="Mirpur 10, Dhaka"
                className="input w-full"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? (
                <span className="loading loading-spinner"></span>
              ) : (
                "Create Event"
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CreateEventPage;