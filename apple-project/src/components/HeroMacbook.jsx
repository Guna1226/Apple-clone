// src/components/HeroMacbook.jsx
export default function HeroMacbook() {
  return (
    <section
      className="relative w-full bg-cover bg-center text-white text-center py-28 px-4 md:px-8"
      style={{
        backgroundImage:
          "url('https://www.apple.com/v/macbook-air-m2/b/images/meta/macbook-air-m2__b5f1z56vclm6_og.png')",
      }}
      aria-label="MacBook Air Hero Section"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent z-0" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-4">
          MacBook Air 15”
        </h1>
        <p className="text-lg md:text-2xl text-gray-200 mb-8">
          Impressively big. Impossibly thin.
        </p>

        <div className="flex justify-center flex-wrap gap-6 text-lg font-medium">
          <a
            href="#"
            className="bg-white text-black px-6 py-2 rounded-full transition duration-200 hover:bg-gray-200"
          >
            Learn more
          </a>
          <a
            href="#"
            className="bg-blue-600 text-white px-6 py-2 rounded-full transition duration-200 hover:bg-blue-700"
          >
            Buy
          </a>
        </div>
      </div>
    </section>
  );
}

