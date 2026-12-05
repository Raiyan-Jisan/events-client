const Loading = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="skeleton aspect-21/9 w-full"></div>
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="skeleton h-6 w-24"></div>
          <div className="skeleton h-10 w-3/4"></div>
          <div className="skeleton h-32 w-full"></div>
        </div>
        <div className="skeleton h-72 w-full"></div>
      </div>
    </section>
  );
};

export default Loading;