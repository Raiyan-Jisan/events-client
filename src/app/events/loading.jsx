const Loading = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="skeleton mx-auto mb-10 h-10 w-64"></div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="card bg-base-100 shadow-md">
            <div className="skeleton aspect-video w-full rounded-b-none"></div>
            <div className="card-body gap-3">
              <div className="skeleton h-6 w-3/4"></div>
              <div className="skeleton h-4 w-1/2"></div>
              <div className="skeleton h-4 w-2/3"></div>
              <div className="skeleton h-8 w-full"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Loading;