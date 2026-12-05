const getStats = async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/stats`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

const StatsStrip = async () => {
  const stats = await getStats();
  if (!stats) return null;

  const items = [
    {
      value: stats.upcomingEvents,
      label: "Upcoming Events",
      color: "text-primary",
    },
    {
      value: stats.totalEvents,
      label: "Events Created",
      color: "text-secondary",
    },
    {
      value: stats.volunteers,
      label: "Active Volunteers",
      color: "text-accent",
    },
    {
      value: stats.totalJoins,
      label: "Total Joins",
      color: "text-primary",
    },
  ];

  return (
    <section className="relative z-10 mx-auto -mt-10 max-w-5xl px-4">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl bg-base-100 p-5 text-center shadow-lg"
          >
            <p className={`text-3xl font-extrabold ${item.color}`}>
              {item.value}
            </p>
            <p className="mt-1 text-sm opacity-70">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsStrip;