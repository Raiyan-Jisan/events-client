const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-10 text-center">
      <h2 className="text-3xl font-bold text-primary md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-2 opacity-70">{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;