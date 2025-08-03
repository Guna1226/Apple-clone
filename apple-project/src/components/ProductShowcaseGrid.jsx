import { motion } from "framer-motion";

const products = [
  {
    name: "iPad Pro",
    image: "/assets/images/ipadpro.jpg",
    url: "https://www.apple.com/in/ipad-pro/",
  },
  {
    name: "MacBook Pro",
    image: "/assets/images/macbookpro.jpg",
    url: "https://www.apple.com/in/macbook-pro/",
  },
  {
    name: "AirPods Pro",
    image: "/assets/images/airpodspro.jpg",
    url: "https://www.apple.com/in/airpods-pro/",
  },
  {
    name: "Apple Watch",
    image: "/assets/images/watch.jpg",
    url: "https://www.apple.com/in/apple-watch/",
  },
  {
    name: "Back to School",
    image: "/assets/images/macbook-students.jpg",
    url: "https://www.apple.com/in/shop/back-to-school",
  },
  {
    name: "Trade In",
    image: "/assets/images/tradein.jpg",
    url: "https://www.apple.com/in/shop/trade-in",
  }
];

export default function ProductShowcaseGrid() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 w-full min-h-screen">
      {products.map((product, index) => (
        <div
          key={index}
          className="bg-cover bg-center relative text-white"
          style={{ backgroundImage: `url(${product.image})` }}
        >
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 flex flex-col justify-center h-full items-center text-center px-4 py-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-semibold mb-2"
            >
              {product.name}
            </motion.h1>
            <motion.div
              className="flex gap-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black px-4 py-1 rounded-full text-xs font-medium hover:bg-gray-300 transition"
              >
                Learn more
              </a>
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-medium hover:bg-blue-700 transition"
              >
                Buy
              </a>
            </motion.div>
          </div>
        </div>
      ))}
    </section>
  );
}

