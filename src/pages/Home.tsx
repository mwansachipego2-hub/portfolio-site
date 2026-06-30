function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-cover bg-center h-[70vh] flex items-center justify-center text-center"
        style={{ backgroundImage: "url('your-banner.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-white">
          <h1 className="font-display text-5xl font-bold mb-4 text-primary">
            Welcome to My Portfolio
          </h1>
          <p className="font-body text-lg max-w-xl mx-auto mb-6 text-gray-200">
            Showcasing my web development projects, design skills, and creative work.
          </p>
          <a href="/products" className="bg-accent text-white font-body px-6 py-3 rounded-full shadow-card hover:bg-orange-500 transition-colors">
            View Projects
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="section text-center">
        <h2 className="font-display text-3xl font-bold text-primary mb-6">About Me</h2>
        <p className="font-body text-secondary max-w-2xl mx-auto">
          Hi, I’m Chipo — a self‑taught developer exploring frontend frameworks,
          AI‑powered tools, and creative web design.
        </p>
      </section>

      {/* Call to Action */}
      <section className="section text-center bg-muted">
        <h2 className="font-display text-3xl font-bold text-primary mb-6">Let’s Work Together</h2>
        <p className="font-body text-secondary max-w-2xl mx-auto mb-6">
          Interested in collaborating or hiring me for a project? Get in touch through the contact page.
        </p>
        <a href="/contact" className="bg-accent text-white font-body px-6 py-3 rounded-full shadow-card hover:bg-orange-500 transition-colors">
          Contact Me
        </a>
      </section>
    </div>
  );
}

export default Home;
