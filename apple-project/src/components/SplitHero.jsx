// src/components/SplitHero.jsx
import { motion } from "framer-motion";

export default function SplitHero() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 w-full min-h-screen">
      {/* MacBook Air Section */}
      <div
        className="bg-cover bg-center relative text-white"
        style={{
          backgroundImage:
            "url('/assets/images/macbook1.avif')"
,
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col justify-center h-full items-center text-center px-6 py-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold mb-4"
          >
            MacBook Air 15”
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-gray-200 mb-6"
          >
            Impressively big. Impossibly thin.
          </motion.p>
          <motion.div
            className="flex gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <a
              href="#"
              className="bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-300 transition"
            >
              Learn more
            </a>
            <a
              href="#"
              className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition"
            >
              Buy
            </a>
          </motion.div>
        </div>
      </div>

      {/* iPhone Section */}
      <div
        className="bg-cover bg-center relative text-white"
        style={{
          backgroundImage:
            "url('https://www.apple.com/v/iphone-14-pro/a/images/meta/iphone-14-pro__e6khcva4hkeq_og.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col justify-center h-full items-center text-center px-6 py-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold mb-4"
          >
            iPhone 14 Pro
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-gray-200 mb-6"
          >
            Pro. Beyond.
          </motion.p>
          <motion.div
            className="flex gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <a
              href="#"
              className="bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-300 transition"
            >
              Learn more
            </a>
            <a
              href="#"
              className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition"
            >
              Buy
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
