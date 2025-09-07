export default function Services() {
  const services = [
    {
      title: "Web Design",
      desc: "Modern and responsive designs tailored to your brand.",
    },
    {
      title: "Web Development",
      desc: "Fast, scalable, and secure websites built with latest tech.",
    },
    {
      title: "Digital Marketing",
      desc: "Grow your business with SEO and targeted campaigns.",
    },
    {
      title: "E-Commerce",
      desc: "Custom online stores with seamless user experiences.",
    },
  ];

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-center mb-10 dark:text-white">
        What We Offer
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 shadow p-6 rounded-xl"
          >
            <h3 className="text-xl font-semibold mb-2 dark:text-white">
              {s.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
