"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const ProfilePage = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const image = form.image.value;

    if (name.trim().length < 2) {
      toast.error("Name must be at least 2 characters");
      return;
    }

    setLoading(true);
    try {
      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: image.trim(),
      });

      if (error) {
        toast.error(error.message || "Failed to update profile");
        return;
      }

      toast.success("Profile updated successfully");
      router.refresh();
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (isPending || !user) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-12">
        <div className="skeleton h-40 w-full"></div>
        <div className="skeleton mt-6 h-72 w-full"></div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-8 text-center text-3xl font-bold text-primary md:text-4xl">
        My Profile
      </h1>

      <div className="card bg-base-100 shadow-lg">
        <div className="card-body items-center text-center">
          {user.image ? (
            <div className="avatar">
              <div className="w-24 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100">
                <img src={user.image} alt={user.name} referrerPolicy="no-referrer" />
              </div>
            </div>
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-content">
              {user.name?.[0]?.toUpperCase() || "U"}
            </div>
          )}
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="opacity-70">{user.email}</p>
        </div>
      </div>

      <div className="card mt-6 bg-base-100 shadow-lg">
        <div className="card-body">
          <h2 className="text-xl font-semibold">Update Profile</h2>
          <form key={user.id} onSubmit={handleUpdate} className="mt-2 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Name</label>
              <input
                name="name"
                type="text"
                required
                defaultValue={user.name}
                className="input w-full"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Photo URL</label>
              <input
                name="image"
                type="url"
                defaultValue={user.image || ""}
                placeholder="https://example.com/photo.jpg"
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
                "Save Changes"
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;