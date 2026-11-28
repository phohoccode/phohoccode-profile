import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PROJECTS_DATA } from '@/config/data';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { FiArrowRight, FiArrowUpRight, FiChevronsRight } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';


gsap.registerPlugin(ScrollTrigger);

export default function Projects() {

  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useGSAP(() => {

    if (!containerRef.current || !sectionRef.current) return;

    // Disable GSAP horizontal scroll on mobile to prevent excessive spacing
    if (window.innerWidth < 768) return;

    const section = sectionRef?.current;
    const container = containerRef?.current;

    const totalWidth = container.scrollWidth;
    const scrollDistance = totalWidth - window.innerWidth;

    gsap.to(container, {
      x: -scrollDistance,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${scrollDistance}`,
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
      }
    });

  }, { scope: sectionRef });



  return (
    <section
      ref={sectionRef}
      id="projects" className="flex min-h-auto md:min-h-screen justify-between items-center pt-5 bg-stone-950 overflow-hidden">
      <div className="w-full py-10 flex flex-col items-center gap-2 ">

        <div className="project-headings w-full flex flex-col flex-wrap items-end gap-2 px-4 md:px-10 xl:px-15">
          <motion.h1
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1, transition: { duration: 0.6 } }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-mono font-semibold text-white "
          >
            DỰ <span className="text-lime-400">ÁN</span>
          </motion.h1>
          <motion.p
            className="text-gray-400  tracking-wide font-mono text-end"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1, transition: { duration: 0.6 } }}
            viewport={{ once: true }}
          >
            <span className="text-gray-400 text-xs hidden md:inline-block">
              CÁC DỰ ÁN TIÊU BIỂU ({PROJECTS_DATA?.length}) THỂ HIỆN NĂNG LỰC. XEM THÊM CÁC DỰ ÁN KHÁC TẠI
              <a href="https://github.com/phohoccode" className='text-lime-500 hover:underline ml-1'>GITHUB</a>.
            </span>
          </motion.p>
        </div>

        {/* Carousel */}
        <div className="flex w-full max-w-full items-center relative">
          <div
            ref={containerRef}
            className="flex gap-4 w-full py-1 px-4 md:px-10 xl:px-15 scroll-smooth carousel-scrollbar-hide overflow-x-auto md:overflow-x-visible "
          >
            {PROJECTS_DATA.map((project, index) => (
              <div
                key={index}
                className="group carousel-card flex flex-col w-full md:w-1/2 shrink-0 overflow-hidden bg-stone-950 outline outline-gray-800 hover:outline-lime-900 "
              >

                {/* Project Banner */}
                <div className="w-full relative h-48 bg-[#0b0b01] flex items-center justify-center px-2">
                  <div className="absolute top-5 left-5 text-5xl text-gray-300 font-space font-bold opacity-20">
                    {project?.no}
                  </div>
                  <div className="text-lime-300 text-2xl md:text-3xl font-popins font-bold text-center group-hover:scale-110 duration-1000 transition">
                    {project?.bannerName}
                  </div>
                  <div
                    className="absolute bottom-3 right-5 text-xs text-gray-500 font-mono border-x border-gray-700 px-3 py-1 group-hover:text-lime-300 transition-colors duration-700"
                  >
                    {project?.timeline}
                  </div>
                </div>


                {/* Project Info */}
                <div className="p-6 flex flex-col grow bg-[#0b0b01] border-t border-gray-900">
                  <h2 className="text-xs font-mono text-start font-semibold text-lime-300 mb-2 leading-snug uppercase">
                    <span
                      className="inline-block w-2 h-2 bg-lime-400 rounded-full animate-pulse shadow-[0_0_8px_#84cc16] [animation-duration:0.7s] mr-2"
                    ></span>
                    {project?.category}
                  </h2>

                  <h3 className="text-2xl font-bebas text-start font-semibold text-gray-100 mb-2 leading-snug uppercase">
                    {project?.name}
                  </h3>
                  {/* Descrription */}
                  <p
                    className="text-gray-500 text-xs font-mono leading-loose tracking-wide min-h-20 mb-4"
                  >
                    {project?.description}
                  </p>


                  {/* Skills icons */}
                  <div className="flex flex-wrap items-center gap-3 mt-auto py-5 border-t border-gray-800">
                    <div className="border border-gray-600 px-2 py-0 hidden md:block">
                      <span
                        className="inline-block w-2 h-2 bg-lime-400 rounded-full animate-pulse shadow-[0_0_8px_#84cc16] [animation-duration:0.7s]"
                      ></span>
                      <span className="text-gray-400 font-mono ml-2 inline-flex items-center gap-1">Công nghệ <FiArrowRight /></span>
                    </div>
                    {project?.skills.map((skill, idx) => {
                      const Icon = skill.icon;
                      return (
                        <Icon
                          key={idx}
                          color={skill?.color}
                          size={22}
                          title={skill?.name}
                          className="cursor-pointer hover:scale-110"
                        />
                      );
                    })}
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                    <a
                      href={project.github || undefined}
                      target={project.github ? "_blank" : undefined}
                      rel={project.github ? "noopener noreferrer" : undefined}
                      onClick={!project.github ? (e) => e.preventDefault() : undefined}
                      className={`text-sm border font-mono flex items-center justify-center gap-2 border-lime-400 text-white tracking-wide w-full transition-colors text-center py-2 ${project.github ? "hover:text-lime-300" : "opacity-50 cursor-not-allowed border-gray-700 text-gray-400"}`}
                    >
                      <FaGithub className="text-base" />
                      {project.github ? "MÃ NGUỒN" : "RIÊNG TƯ"}
                    </a>

                    <a
                      href={project.live || undefined}
                      target={project.live ? "_blank" : undefined}
                      rel={project.live ? "noopener noreferrer" : undefined}
                      onClick={!project.live ? (e) => e.preventDefault() : undefined}
                      className={`py-2 font-mono text-sm text-center w-full outline transition-all duration-300 flex items-center justify-center gap-1 ${project.live
                        ? 'outline-lime-400 bg-lime-600 hover:bg-lime-500 hover:shadow-[0_0_15px_#84ff00]'
                        : 'outline-gray-700 bg-stone-900 text-gray-400 opacity-50 cursor-not-allowed'
                        }`}
                    >
                      {project.live ? (
                        <>
                          TRUY CẬP <FiArrowUpRight className="text-base" />
                        </>
                      ) : (
                        'CHƯA CÓ DEMO'
                      )}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p aria-hidden='true' className="md:hidden text-white animate-pulse text-xs inline-flex items-center gap-1">Vuốt sang <span className='text-lime-400 font-mono'>phải</span> <FiChevronsRight className="text-lime-400 text-sm" /></p>      </div>
    </section>
  );
};
