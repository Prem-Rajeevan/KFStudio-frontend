import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const heroImg =
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1600";

export default function Home() {
  return (
    <section className="relative overflow-hidden">

      {/* ------------------ HERO SECTION ------------------ */}
      <div className="relative h-[85vh] w-full flex items-center justify-center text-center">
        <img
          src={heroImg}
          alt="KFStudio premium photography"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.45]"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-6"
        >
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white drop-shadow-md">
            KFStudio — Event Photography
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto font-light">
            “We don’t just click — we care.”
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/gallery"
              className="bg-white text-black px-6 py-3 rounded-md font-medium shadow-lg hover:shadow-xl transition"
            >
              View Our Work
            </Link>
          </div>
        </motion.div>
      </div>

      {/* ------------------ SERVICES ------------------ */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="px-6 py-16 max-w-5xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 text-center">
          {[
            "Wedding Photography",
            "Outdoor Shoots",
            "Birthday Events",
            "Corporate Events",
            "Newborn & Maternity",
            "Candid Photography",
          ].map((service) => (
            <div
              key={service}
              className="p-6 bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-gray-100 dark:border-neutral-700"
            >
              <h3 className="text-xl font-semibold mb-2">{service}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Capturing your moments with care and creativity.
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ------------------ USP ------------------ */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="px-6 py-16 max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold mb-6">Why People Love KFStudio?</h2>

        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
          At KFStudio, we don’t feel like photographers — we become a part of
          your family. We understand that events aren't just gatherings; they
          are unforgettable memories. Our team captures raw emotions, real
          smiles, and heartfelt moments with love, patience, and genuine care.
        </p>
      </motion.div>

      {/* ------------------ CONTACT ------------------ */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="px-6 py-16 max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          We’d love to be a part of your special moment.
        </p>

        <div className="space-y-2 text-lg">
          <p>
            <strong>Phone:</strong> +91 98765 43210
          </p>
          <p>
            <strong>Email:</strong> kfstudio@gmail.com
          </p>
          <p>
            <strong>Instagram:</strong> @kfstudio_photography
          </p>
        </div>
      </motion.div>
    </section>
  );
}
