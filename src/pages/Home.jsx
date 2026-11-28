import { lazy, Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import Testimonials from '@/sections/Testimonials';
import { TESTIMONIALS_DATA } from '@/config/data';


const BackToTop = lazy(() => import("@/components/BackToTop"));
const Hero = lazy(() => import("@/sections/Hero"));
const CodingProfiles = lazy(() => import("@/sections/CodingProfiles"));
const About = lazy(() => import("@/sections/About"));
const Skills = lazy(() => import("@/sections/Skills"));
const Projects = lazy(() => import("@/sections/Projects"));
const Contact = lazy(() => import("@/sections/Contact"));
const FAQ = lazy(() => import("@/sections/FAQ"));



const loader = (
  <div className="animate-pulse text-lime-200 w-full min-h-screen flex flex-col justify-center items-center">
    <img src="/images/header-logo.png" alt="Loading logo" className="h-40 w-40 rounded-2xl object-contain animate-pulse transition" />
    <p className="mt-4 font-mono text-sm tracking-[0.3em] text-lime-400">
      ĐANG TẢI HỒ SƠ LẬP TRÌNH VIÊN...
    </p>
  </div>
);

export default function Home() {
  return (
    <>

      <Toaster position="bottom-right" toastOptions={{ style: { width: "250px" } }} />
      <Suspense fallback={loader}>
        <Hero />
        <BackToTop />
        <CodingProfiles/>
        <About />
        <Skills />
        <Projects />
        <Testimonials testimonials={TESTIMONIALS_DATA} />
        <FAQ/>
        <Contact />
      </Suspense>
    </>
  );
}
