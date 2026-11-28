import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";
import styles from "@/styles/Testimonials.module.css";

function Testimonials({ testimonials }) {

  return (
    <section className="py-2 md:py-10 px-4 overflow-x-hidden">

      <motion.h2
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1, transition: { duration: 0.6 } }}
        viewport={{ once: true }}
        className="font-bold mb-14 font-sans text-center text-4xl md:text-5xl  text-lime-300">
        ĐÁNH GIÁ TỪ <span className="text-white">KHÁCH HÀNG</span>
      </motion.h2>

      {!testimonials || testimonials.length === 0 ? (
        <div className="max-w-md mx-auto px-6 py-8 border border-dashed border-gray-800 rounded-lg text-center">
          <p className="text-gray-400 text-xs md:text-sm font-mono tracking-wider">
            Hiện chưa có đánh giá nào từ khách hàng.
          </p>
        </div>
      ) : (
        <div
          className="overflow-hidden relative"
        >


          {/* Testimonials */}
          <motion.div
            className={`flex gap-5 ${styles.marquee}`}
          >
            {[...testimonials, ...testimonials, ...testimonials].map((item, index) => (
              <div
                key={index}
                className="max-w-[300px] shrink-0 border-x border-lime-300 shadow rounded-lg"
              >
                <div className="flex flex-col justify-between h-full p-4">

                  <div className="text-center mb-3">
                    <FaQuoteLeft className="text-lime-300 mx-auto text-3xl" />
                  </div>

                  <p className="mb-4 text-xs leading-relaxed tracking-wide font-mono text-white">
                    <span className="text-lime-300">“</span> {item?.quote} <span className="text-lime-300">”</span>
                  </p>

                  <div className="pt-3 mt-auto border-t border-gray-700">
                    <h6 className="font-bold text-lime-300">{item?.name}</h6>
                    <span className="text-gray-500 text-sm font-mono">
                      {item?.title}
                    </span>
                  </div>

                </div>
              </div>
            ))}
          </motion.div>

        </div>
      )}

    </section>
  );
}

export default Testimonials;