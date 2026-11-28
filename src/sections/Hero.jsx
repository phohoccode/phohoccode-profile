/* global __CV_FILE_PATH__ */
import { SOCIAL_LINKS, PROJECT_COUNT } from "@/config/data";
import { SiReact, SiTailwindcss, SiNextdotjs, SiNestjs, SiTypescript } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa6";
import { motion } from "framer-motion";
import Counter from "@/components/Counter";
import Typewriter from "typewriter-effect";
import toast from "react-hot-toast";
import { GrDownload } from "react-icons/gr";
import { FiArrowRight } from "react-icons/fi";


const Hero = () => {
  const cvPath = typeof __CV_FILE_PATH__ !== "undefined" ? __CV_FILE_PATH__ : null;
  const cvFileName = cvPath ? cvPath.split("/").pop() : "";

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-stone-950 py-8 lg:py-0 overflow-hidden">
      <div className="w-full mx-auto px-6 lg:px-10 flex flex-col lg:flex-row-reverse items-center justify-between gap-16 lg:gap-12">
        {/* RIGHT SIDE: Animated Image & Floating Icons */}
        <div className="relative flex justify-center items-center w-full lg:w-1/2">

          {/* Background Glow */}
          <div className="absolute w-64 h-64 md:w-96 md:h-96 bg-lime-400/10 rounded-full blur-[150px] animate-pulse"></div>

          {/* Floating UI Icons */}
          <SiReact
            title="React"
            className="z-10 absolute text-lime-400 size-8 sm:size-10 md:size-12 top-2 sm:top-0 right-2 sm:right-8 md:right-25 lg:right-10 2xl:right-40 animate-[bounce_3s_infinite] drop-shadow-[0_0_10px_#0aff47]"
          />
          <SiNextdotjs
            title="Next.js"
            className="z-10 absolute text-lime-400 size-7 sm:size-9 md:size-10 top-1/2 -translate-y-1/2 right-0 sm:right-2 md:right-10 lg:right-2 2xl:right-24 animate-pulse drop-shadow-[0_0_12px_#0aff47]"
          />
          <SiTypescript
            title="TypeScript"
            className="z-10 absolute text-lime-400 size-7 sm:size-8 md:size-9 top-1/2 -translate-y-1/2 left-0 sm:left-2 md:left-10 lg:left-2 2xl:left-24 animate-pulse drop-shadow-[0_0_12px_#0aff47]"
          />
          <FaNodeJs
            title="Node.js"
            className="z-10 absolute text-lime-400 size-7 sm:size-9 md:size-10 bottom-4 sm:bottom-8 left-2 sm:left-8 md:left-25 lg:left-10 xl:left-20 2xl:left-40 animate-pulse drop-shadow-[0_0_20px_#0aff47] cursor-pointer"
          />
          <SiNestjs
            title="NestJS"
            className="z-10 absolute text-lime-400 size-7 sm:size-9 md:size-10 -bottom-10 md:-bottom-12 left-1/2 -translate-x-1/2 animate-pulse drop-shadow-[0_0_12px_#0aff47]"
          />
          <SiTailwindcss
            title="Tailwind CSS"
            className="z-10 absolute text-lime-400 size-7 sm:size-9 md:size-10 bottom-4 sm:bottom-8 md:bottom-16 right-2 sm:right-8 md:right-20 lg:right-8 2xl:right-40 animate-[bounce_3s_infinite] drop-shadow-[0_0_10px_#0aff47]"
          />

          <motion.div
            drag
            dragConstraints={{ left: 0, right: 0, bottom: 0, top: 0 }}
            className="z-10 absolute top-0 left-1 sm:left-4 md:left-8 lg:left-5 2xl:left-30 -rotate-18 font-space text-lime-400 font-bold animate-[bounce_2s_infinite] border-y-2 border-lime-300 p-3 sm:p-4 md:p-6 rounded-full drop-shadow-[0_0_15px_#84ff65]"
          >
            <div className="text-2xl sm:text-3xl md:text-5xl font-bold text-center">
              <Counter value={PROJECT_COUNT} start={true} />
              {PROJECT_COUNT >= 10 ? "+" : ""}
            </div>
            <div className="text-[11px] sm:text-xs md:text-md mt-0.5 text-center">
              Dự án
            </div>
          </motion.div>

          {/* Hero Profile Image */}
          <div className="relative size-60 sm:size-72 md:size-[420px] xl:size-[500px] rounded-full overflow-hidden flex items-center justify-center">
            <motion.img
              initial={{ translateY: 0 }}
              animate={{ translateY: 15 }}
              transition={{
                repeat: Infinity,
                repeatType: "mirror",
                duration: 5,
                ease: "easeInOut",
              }}
              src="/images/profile.png"
              alt="Ảnh đại diện phohoccode"
              size={400}
              fetchPriority="high"
              className="w-full h-full scale-140 translate-y-7 object-contain"
            />
          </div>
        </div>

        {/* LEFT SIDE: Text & Social Content */}
        <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
          <h1 className="text-gray-300 text-5xl font-bold hidden xl:block font-space">LẬP TRÌNH VIÊN FULL STACK</h1>
          <h1 className=" text-sm text-lime-400 tracking-wide font-mono">
            <span
              className="inline-block w-2 h-2 bg-lime-400 rounded-full animate-pulse shadow-[0_0_8px_#84cc16] [animation-duration:0.7s] mr-2 "
            >
            </span>
            SẴN SÀNG LÀM VIỆC - LÀM VIỆC TỪ XA & TOÀN QUỐC
          </h1>

          <h2 className="text-gray-100 text-5xl font-bold tracking-widest font-inter">phohoccode</h2>

          <div className="min-h-10">
            <h2 className="flex items-center justify-center lg:justify-normal gap-2 text-xl  font-bold bg-linear-to-r from-lime-400 via-lime-200 to-green-500 bg-clip-text text-transparent font-mono">
              <FiArrowRight className="hidden lg:block text-gray-300 shrink-0" />
              <Typewriter
                options={{
                  strings: ["LẬP TRÌNH VIÊN MERN STACK", "LẬP TRÌNH VIÊN REACT", "LẬP TRÌNH VIÊN NODE.JS", "Lập trình viên Freelance"],
                  autoStart: true,
                  loop: true,
                  delay: 75,
                  deleteSpeed: 50,
                }}
              />
            </h2>
          </div>

          <motion.p
            className="text-gray-400 text-xs max-w-lg mx-auto lg:mx-0 leading-relaxed font-mono"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1, transition: { duration: 0.5 } }}
            viewport={{ once: true }}
          >
            BIẾN Ý TƯỞNG THÀNH SẢN PHẨM SỐ CÓ KHẢ NĂNG MỞ RỘNG
          </motion.p>

          <h2
            className="text-sm md:text-lg font-space font-bold bg-linear-to-r from-lime-200 via-lime-100 to-whie-400 bg-clip-text text-transparent"
          >
            <Typewriter
              options={{
                strings: [
                  "KỸ SƯ CÔNG NGHỆ THÔNG TIN",
                  "LẬP TRÌNH VIÊN MERN STACK FULL STACK",
                  "PHÁT TRIỂN ỨNG DỤNG WEB HIỆU NĂNG CAO"
                ],
                autoStart: true,
                loop: true,
                delay: 60,
                deleteSpeed: 60,
                cursor:''
              }}
            />
          </h2>

          {/* Social Links icons */}
          <div className="flex justify-center lg:justify-start gap-4 md:gap-8 pt-4">
            {SOCIAL_LINKS.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.name}
                  className="text-gray-400 hover:text-lime-400 hover:scale-125 transition-all duration-300 ease-out text-2xl"
                >
                  <Icon />
                </a>
              );
            })}
          </div>

          {/* Download CV button */}
          <div className="mb-10 flex justify-center lg:justify-start">
            {cvPath ? (
              <motion.a
                style={{ clipPath: "polygon(20px 0,100% 0, 100% 0,100% 100%, 0% 100%,0 20px)" }}
                initial={{ opacity: 0, filter: "blur(15px)" }}
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.2 }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(132,255,101,0.6)" }}
                whileTap={{ scale: 0.95 }}
                href={cvPath}
                download={cvFileName}
                onClick={() => toast.success("Đã tải xuống CV!")}
                className="whitespace-nowrap px-16 md:px-32 py-3 bg-lime-400 text-black font-mono font-bold hover:bg-lime-300 transition-all duration-300 shadow-lg shadow-lime-400/20 hover:scale-105 active:scale-95 tracking-wider"
              >
                <span className="flex gap-2 items-center"><GrDownload /> TẢI XUỐNG <FiArrowRight /> CV</span>
              </motion.a>
            ) : (
              <motion.button
                type="button"
                disabled
                aria-disabled="true"
                title="Chưa có file CV PDF trong thư mục public"
                style={{ clipPath: "polygon(20px 0,100% 0, 100% 0,100% 100%, 0% 100%,0 20px)" }}
                initial={{ opacity: 0, filter: "blur(15px)" }}
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.2 }}
                className="whitespace-nowrap px-12 md:px-24 py-3 bg-stone-800 text-gray-500 border border-gray-700 font-mono font-bold opacity-60 cursor-not-allowed tracking-wider"
              >
                <span className="flex gap-2 items-center"><GrDownload /> CHƯA CÓ FILE CV</span>
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
