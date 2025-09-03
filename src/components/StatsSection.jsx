const StatsSection = () => {
  const stats = [
    { number: "5000+", label: "Students Graduated" },
    { number: "95%", label: "Job Placement Rate" },
    { number: "50+", label: "Expert Instructors" },
    { number: "4.9", label: "Average Rating" },
  ];

  return (
    <section className="py-20 px-6 bg-institute text-white relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Our <span className="text-sunshine">Impact</span> in Numbers
        </h2>

        <div className="grid md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white/10 backdrop-blur-md shadow-lg hover:scale-105 transition-transform"
            >
              <div className="text-sunshine text-5xl font-extrabold mb-2">{s.number}</div>
              <div className="text-white/80 text-lg">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
