"use client";

import { Toaster } from "react-hot-toast";

const ToasterProvider = () => {
  return <Toaster position="top-center" toastOptions={{ duration: 3500 }} />;
};

export default ToasterProvider;