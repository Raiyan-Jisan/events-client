"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { authClient } from "@/lib/auth-client";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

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
        const res = await fetch(`${SERVER_URL}/events/${eventId}/joined`, {
          headers: { Authorization: `Bearer ${token}` },
        });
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
      const res = await fetch(`${SERVER_URL}/events/${eventId}/join`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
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

  const handleLeave = async () => {
    const result = await Swal.fire({
      title: "Leave this event?",
      text: "You can join again any time before the event.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, leave",
    });
    if (!result.isConfirmed) return;

    setLoading(true);
    try {
      const token = await getTokenFromClient();
      const res = await fetch(`${SERVER_URL}/events/${eventId}/join`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Could not leave the event");
        return;
      }

      toast.success("You have left this event");
      setJoined(false);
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
      <button
        onClick={handleLeave}
        disabled={loading}
        className="btn btn-success w-full"
      >
        {loading ? (
          <span className="loading loading-spinner"></span>
        ) : (
          "Joined (Click to Leave)"
        )}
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