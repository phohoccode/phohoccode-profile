import { motion } from "framer-motion";
import AboutHighlights from "@/components/AboutHighlights";
import AboutAI from "@/components/AboutAI";
import { FiArrowRight } from "react-icons/fi";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-stone-950 mt-10 pt-5 overflow-x-hidden"
    >
      <div className="container mx-auto flex flex-col lg:flex-row justify-between items-center gap-12 py-4">
        {/* Left side video */}
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <video
            poster="/hacker-preview.webp"
            autoPlay
            loop
            muted
            disablePictureInPicture
            playsInline
            preload="auto"
            className="object-contain p-3 w-full max-w-[540px] h-auto mix-blend-color-dodge scale-125"
          >
            <source
              src="https://res.cloudinary.com/dpc9p1npw/video/upload/f_auto,q_auto/hacker-intro_r7fdei.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        {/* Right side content */}
        <div className="w-full lg:w-1/2 text-center md:text-left px-4 py-3 lg:p-3 relative">
          <motion.h1
            className="h1 text-white py-3 text-center lg:text-left font-mono"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1, transition: { duration: 0.5 } }}
            viewport={{ once: true }}
          >
            VỀ <span className="text-lime-300">TÔI </span>
            <FiArrowRight className="hidden md:inline-block align-middle ml-1" />
          </motion.h1>

          <motion.h2
            className="text-sm font-semibold text-white py-3 font-sans text-center lg:text-left flex items-center lg:justify-normal justify-center gap-3"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1, transition: { duration: 0.5 } }}
            viewport={{ once: true }}
          >
            <span className="hidden md:block text-white rounded-full px-4 py-1 text-xs outline outline-lime-500 hover:bg-lime-400 hover:text-black cursor-pointer">
              LẬP TRÌNH REACT/NEXTJS{" "}
            </span>
            <span className="hidden md:block text-white rounded-full px-4 py-1 text-xs outline outline-lime-500 hover:bg-lime-400 hover:text-black cursor-pointer">
              LẬP TRÌNH NEST.JS{" "}
            </span>
            <span className="hidden md:block text-white rounded-full px-4 py-1 text-xs outline outline-lime-500 hover:bg-lime-400 hover:text-black cursor-pointer">
              FREELANCER{" "}
            </span>
          </motion.h2>

          <motion.p
            className="text-white text-left text-base leading-normal tracking-widest py-3 [word-spacing:0.25rem] md:[word-spacing:0.5rem] font-space lg:text-left"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, transition: { duration: 1 } }}
            viewport={{ once: true }}
          >
            XIN CHÀO, TÔI LÀ{" "}
            <span className="text-lime-300">phohoccode</span>, MỘT{" "}
            <span className="text-lime-300">LẬP TRÌNH VIÊN WEB</span> ĐANG
            KHÔNG NGỪNG HỌC HỎI VÀ RÈN LUYỆN QUA CÁC DỰ ÁN THỰC TẾ. THẾ MẠNH
            CHÍNH CỦA TÔI LÀ{" "}
            <span className="text-lime-300">
              NESTJS, NEXT.JS, REACT VÀ TYPESCRIPT
            </span>
            ; CÁC CÔNG NGHỆ KHÁC NHƯ TAILWIND CSS, POSTGRESQL, MYSQL (PRISMA),
            SUPABASE HAY DOCKER TÔI NẮM Ở MỨC CƠ BẢN VÀ ĐANG TÌM HIỂU SÂU THÊM.
            MỤC TIÊU CỦA TÔI LÀ TẠO RA NHỮNG SẢN PHẨM GỌN GÀNG, DỄ SỬ DỤNG VÀ
            HOÀN THIỆN HƠN MỖI NGÀY.
          </motion.p>
        </div>
      </div>

      <AboutAI />
      <AboutHighlights />
    </section>
  );
};

export default About;
