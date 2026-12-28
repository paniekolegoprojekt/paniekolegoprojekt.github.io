import { Navbar } from "@/ui/molecules/Navbar/Navbar";

export const Hero = () => (
  <div className="h-[97vh] relative flex justify-center ease-in-out transition-all">
    <div className="bg-white absolute -bottom-2 w-full h-6 z-10" />
    <video
      className="absolute inset-0 w-full h-full object-cover block ease-in-out transition-all pointer-events-none"
      poster="/shared/poster.webp"
      src="shared/hero_old.webm"
      autoPlay
      controls={false}
      preload="auto"
      muted
      loop
    >
      <track kind="captions" srcLang="en" label="hero" />
    </video>
    <Navbar />
  </div>
);
