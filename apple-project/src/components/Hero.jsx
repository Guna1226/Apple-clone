// src/components/Hero.jsx
export default function Hero() {
  return (
    <section
      className="w-full bg-cover bg-center text-white text-center py-24 px-4"
      style={{
        backgroundImage: "url('https://www.apple.com/v/iphone-15-pro/a/images/meta/iphone-15-pro_overview__f8jz7aagka2q_og.png')",
      }}
    >
      <div className="bg-black bg-opacity-50 p-6 md:p-12 rounded-xl max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
          iPhone 15 Pro
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-6">
          Titanium. So strong. So light. So Pro.
        </p>
        <div className="flex justify-center gap-8 text-blue-400 text-lg font-semibold">
          <a href="#" className="hover:underline">Learn more</a>
          <a href="#" className="hover:underline">Buy</a>
        </div>
      </div>
    </section>
  );
}

