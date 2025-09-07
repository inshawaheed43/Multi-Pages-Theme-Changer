export default function Home() {
  return (
    <div className="p-8">
      {/* Hero Section */}
      <section className="text-center py-20 bg-gray-100 dark:bg-gray-900 rounded-2xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
          Welcome to <span className="text-blue-600">MyBusiness</span>
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          We help businesses grow by building modern, user-focused digital solutions.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
          Get Started
        </button>
      </section>

      {/* Services Preview */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-8 dark:text-white">
          Our Services
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Web Design", "Development", "Marketing"].map((service, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 shadow p-6 rounded-xl text-center"
            >
              <h3 className="text-xl font-semibold mb-2 dark:text-white">{service}</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
