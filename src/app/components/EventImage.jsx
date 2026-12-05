"use client";

import { useState } from "react";
import { FiImage } from "react-icons/fi";

const EventImage = ({ src, alt, className = "" }) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex items-center justify-center bg-base-300 text-base-content/40 ${className}`}
      >
        <FiImage size={40} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      referrerPolicy="no-referrer"
      className={`object-cover ${className}`}
    />
  );
};

export default EventImage;