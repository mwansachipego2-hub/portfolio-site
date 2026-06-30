import products from "../data/products.json";

function Products() {
  return (
    <div>
      <div
        className="relative bg-cover bg-center h-64 flex items-center justify-center text-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1521334884684-d80222895322')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10">
          <h1 className="font-display text-4xl font-bold text-primary">My Projects</h1>
          <p className="mt-2 text-gray-200 font-body">Explore some of the work I’ve built and experimented with.</p>
        </div>
      </div>

      <div className="section">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((project, index) => (
            <div key={index} className="bg-white rounded-xl shadow-card p-6 flex flex-col items-center text-center hover:scale-105 transition-transform">
              <img src={project.image} alt={project.name} className="w-40 h-40 object-cover rounded-lg mb-4" />
              <h2 className="font-display text-lg font-semibold text-primary">{project.name}</h2>
              <p className="text-secondary font-body mt-2">{project.price}</p>
              <p className="text-muted-foreground text-sm mt-2">{project.description}</p>
              <button className="mt-4 bg-accent text-white font-body px-4 py-2 rounded-full shadow-card hover:bg-orange-500 transition-colors">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;
