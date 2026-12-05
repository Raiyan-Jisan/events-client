"use client";

import toast from "react-hot-toast";
import { FiSend } from "react-icons/fi";

const Newsletter = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thanks for subscribing! We will keep you posted.");
    e.target.reset();
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="rounded-3xl bg-base-200 px-6 py-12 text-center md:px-16">
        <h2 className="text-3xl font-bold text-primary md:text-4xl">
          Never Miss a Good Cause
        </h2>
        <p className="mx-auto mt-3 max-w-xl opacity-70">
          Get a short note whenever a new community event is announced near
          you. No spam, unsubscribe anytime.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            placeholder="Your email address"
            className="input w-full"
          />
          <button type="submit" className="btn btn-primary">
            <FiSend /> Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;