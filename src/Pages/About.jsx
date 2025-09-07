export default function About() {
  return (
    <div className="p-8">
      <section className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4 dark:text-white">About Us</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          We are a passionate team dedicated to helping companies succeed online.
          Our mission is to deliver beautiful, functional, and scalable web
          solutions tailored to your business needs.
        </p>
        <img
          src="https://via.placeholder.com/800x400"
          alt="Team"
          className="rounded-xl shadow mx-auto"
        />
      </section>
    </div>
  );
}
