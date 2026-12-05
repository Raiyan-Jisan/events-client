"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const JoinButton = ({ eventId, isPast }) => {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const email = session?.user?.email;

  const [joined, setJoined] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkJoined = async () => {
      if (!email) return;
      try {
        const token = await getTokenFromClient();
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/events/${eventId}/joined`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        const data = await res.json();
        setJoined(data.joined);
      } catch (error) {
        console.error(error);
      }
    };
    checkJoined();
  }, [email, eventId]);

  const handleJoin = async () => {
    if (!email) {
      toast.error("Please login to join this event");
      router.push("/login");
      return;
    }

    setLoading(true);
    try {
      const token = await getTokenFromClient();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/events/${eventId}/join`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      const data = await res.json();

      if (res.status === 409) {
        setJoined(true);
      }
      if (!res.ok) {
        toast.error(data.message || "Could not join the event");
        return;
      }

      toast.success("You have joined this event!");
      setJoined(true);
      router.refresh();
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (isPast) {
    return (
      <button disabled className="btn w-full">
        This event has ended
      </button>
    );
  }

  if (joined) {
    return (
      <button disabled className="btn btn-success w-full">
        You have joined
      </button>
    );
  }

  return (
    <button
      onClick={handleJoin}
      disabled={loading}
      className="btn btn-primary w-full"
    >
      {loading ? (
        <span className="loading loading-spinner"></span>
      ) : (
        "Join Event"
      )}
    </button>
  );
};

export default JoinButton;