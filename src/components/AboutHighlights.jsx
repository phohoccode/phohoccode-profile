import { motion } from 'framer-motion'
import Counter from "@/components/Counter";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";



export default function AboutHighlights() {


    const [start, setStart] = useState(false);//used for counter

    return (

        <div className="faq-section relative">

            <span className="absolute top-1/12 right-15 transform -translate-y-1/2 text-gray-400 text-9xl font-bold opacity-20 pointer-events-none select-none hidden lg:block">
                CHẤT LƯỢNG <span className="block text-3xl leading-tight tracking-[1em] text-center">TRÊN HẾT</span>
            </span>

            <span className="absolute top-10/12 left-15   text-gray-400 text-9xl font-extrabold opacity-20 pointer-events-none select-none font-popins hidden xl:block">
                100 %  TỐC ĐỘ
                <span className="block text-3xl leading-tight tracking-[1em] text-center">NHANH NHƯ CHỚP</span>
            </span>

            {/* Happy Clients */}
            <motion.div
                onViewportEnter={() => setStart(true)}
                viewport={{ once: true, amount: 0.6 }}
                className="happy-clients text-start my-20 px-4 md:px-20 flex flex-wrap items-center justify-center md:justify-self-start gap-10">
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wide">
                    <motion.span
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1, transition: { duration: 0.6 } }}
                        viewport={{ once: true }}
                        className="text-white block">KHÁCH HÀNG</motion.span>
                    <motion.span
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1, transition: { duration: 0.6 } }}
                        viewport={{ once: true }}
                        className="text-lime-400 ">HÀI LÒNG</motion.span>
                </h1>
                <motion.span
                    initial={{ y: -80, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1, transition: { duration: 0.6 } }}
                    viewport={{ once: true }}
                    className="inline-block text-lime-300 text-9xl font-bold">
                    <Counter value={3} start={start} />
                </motion.span>
            </motion.div>

            {/* Contact Call to Action */}
            <motion.span
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1, transition: { duration: 0.6 } }}
                viewport={{ once: true }}
                className="text-gray-100 text-2xl md:text-4xl text-end block tracking-widest px-4 md:px-20 mt-20 mb-5"
            >
                <span className="text-5xl md:text-7xl">B</span>ẠN MUỐN
                <span className="text-lime-300"> LÀM WEBSITE?</span>
            </motion.span>

            <span className="group text-gray-100 text-2xl md:text-4xl text-end block tracking-widest px-4 md:px-20 mb-20">
                <span className="group-hover:text-lime-300 duration-500">HÃY</span>
                <Link to="#contact" className="text-lime-300 cursor-pointer group-hover:text-gray-100 duration-200 animate-pulse ml-2 group-hover:ml-3 group-hover:font-bold">LIÊN HỆ NGAY</Link>
            </span>

            {/* Query about main Stack */}
            <motion.span
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1, transition: { duration: 0.6 } }}
                viewport={{ once: true }}
                className="text-gray-100  text-2xl md:text-4xl text-start block tracking-widest px-4 md:px-20 mt-20 mb-5"
            >
                <span className="text-5xl md:text-7xl">C</span>ÔNG NGHỆ
                <span className="text-lime-300" > CHÍNH LÀ GÌ?</span>
            </motion.span>

            <span className="group text-gray-100 text-2xl md:text-4xl text-start block tracking-widest px-4 md:px-20 mb-20"
                title="MongoDB, Express.js, React.js, Node.js"
            >
                <span className="group-hover:text-lime-300 duration-500 animate-pulse mr-2 group-hover:mr-3 group-hover:font-bold">MERN</span>
                <Link className="text-lime-300  group-hover:text-gray-100 duration-200 text-lg">stack</Link>
            </span>


            {/* performance Query */}
            <motion.span
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1, transition: { duration: 0.6 } }}
                viewport={{ once: true }}
                className="text-gray-100 text-2xl md:text-4xl text-end block tracking-widest px-4 md:px-20 mt-20 mb-7"
            >
                <span className="text-5xl md:text-7xl">L</span>àm sao để đảm bảo
                <span className="text-lime-300"> TỐC ĐỘ WEBSITE?</span>
            </motion.span>

            <ul className="group text-gray-100 text-2xl md:text-4xl block tracking-widest px-4 md:px-20 mb-20 max-w-max ml-auto">
                <li className="text-xl mb-3 grid grid-cols-[auto_1fr] gap-3 items-center">
                    <FiArrowRight className="text-gray-400" />
                    <div>
                        <span className="text-sm">nén</span>
                        <span className="text-lime-300 font-bold"> HÌNH ẢNH</span>
                    </div>
                </li>
                <li className="text-xl mb-3 grid grid-cols-[auto_1fr] gap-3 items-center">
                    <FiArrowRight className="text-gray-400" />
                    <div>
                        <span className="text-sm">tải</span>
                        <span className="text-lime-300 font-bold"> LAZY LOADING</span>
                    </div>
                </li>
                <li className="text-xl mb-3 grid grid-cols-[auto_1fr] gap-3 items-center">
                    <FiArrowRight className="text-gray-400" />
                    <div>
                        <span className="text-sm">tối giản</span>
                        <span className="text-lime-300 font-bold"> MÃ NGUỒN</span>
                    </div>
                </li>
            </ul>

        </div>


    )
};