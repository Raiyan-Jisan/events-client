"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import EventImage from "../components/EventImage";
import { getTokenFromClient } from "@/lib/getTokenFromClient";
import { EVENT_TYPES } from "@/lib/eventTypes";
import { formatDate, getTomorrow } from "@/lib/formatDate";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const ManageEventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadEvents = async () => {
    try {
      const token = await getTokenFromClient();
      const res = await fetch(`${SERVER_URL}/my-events`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setEvents(data);
    } catch (error) {
      toast.error("Could not load your events");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();

    const form = e.target;
    const updated = {
      title: form.title.value,
      description: form.description.value,
      eventType: form.eventType.value,
      thumbnail: form.thumbnail.value,
      location: form.location.value,
      eventDate: form.eventDate.value,
    };

    if (updated.title.trim().length < 5) {
      toast.error("Title must be at least 5 characters");
      return;
    }
    if (updated.description.trim().length < 20) {
      toast.error("Description must be at least 20 characters");
      return;
    }
    if (
      updated.eventDate !== editing.eventDate &&
      updated.eventDate < getTomorrow()
    ) {
      toast.error("Event date must be in the future");
      return;
    }

    setSaving(true);
    try {
      const token = await getTokenFromClient();
      const res = await fetch(`${SERVER_URL}/events/${editing._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updated),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Failed to update event");
        return;
      }

      toast.success("Event updated successfully");
      setEditing(null);
      loadEvents();
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete this event?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it",
    });
    if (!result.isConfirmed) return;

    try {
      const token = await getTokenFromClient();
      const res = await fetch(`${SERVER_URL}/events/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Failed to delete event");
        return;
      }

      toast.success("Event deleted successfully");
      setEvents((prev) => prev.filter((event) => event._id !== id));
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error(error);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-primary md:text-4xl">
          Manage Events
        </h1>
        <p className="mt-2 opacity-70">
          Update or remove the events you have created.
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="skeleton h-20 w-full"></div>
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg opacity-70">You have not created any events yet.</p>
          <Link href="/create-event" className="btn btn-primary mt-4">
            Create Event
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-base-100 shadow">
          <table className="table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Location</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <EventImage
                        src={event.thumbnail}
                        alt={event.title}
                        className="h-12 w-16 shrink-0 rounded-lg"
                      />
                      <div>
                        <p className="font-semibold">{event.title}</p>
                        <span className="badge badge-secondary badge-sm">
                          {event.eventType}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap">
                    {formatDate(event.eventDate)}
                  </td>
                  <td>{event.location}</td>
                  <td>
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/events/${event._id}`}
                        className="btn btn-ghost btn-sm"
                      >
                        View
                      </Link>
                      <button
                        onClick={() => setEditing(event)}
                        className="btn btn-outline btn-primary btn-sm"
                      >
                        <FiEdit /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(event._id)}
                        className="btn btn-outline btn-error btn-sm"
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <dialog className={`modal ${editing ? "modal-open" : ""}`}>
        <div className="modal-box max-w-2xl">
          <h3 className="text-xl font-bold text-primary">Update Event</h3>
          {editing && (
            <form
              key={editing._id}
              onSubmit={handleUpdate}
              className="mt-4 space-y-4"
            >
              <div>
                <label className="mb-1 block text-sm font-medium">Event Title</label>
                <input
                  name="title"
                  type="text"
                  required
                  defaultValue={editing.title}
                  className="input w-full"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Description</label>
                <textarea
                  name="description"
                  required
                  rows={4}
                  defaultValue={editing.description}
                  className="textarea w-full"
                ></textarea>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">Event Type</label>
                  <select
                    name="eventType"
                    required
                    defaultValue={editing.eventType}
                    className="select w-full"
                  >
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
                    defaultValue={editing.eventDate}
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
                  defaultValue={editing.thumbnail}
                  className="input w-full"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Location</label>
                <input
                  name="location"
                  type="text"
                  required
                  defaultValue={editing.location}
                  className="input w-full"
                />
              </div>
              <div className="modal-action">
                <button
                  type="button"
                  className="btn"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn btn-primary"
                >
                  {saving ? (
                    <span className="loading loading-spinner"></span>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </section>
  );
};

export default ManageEventsPage;