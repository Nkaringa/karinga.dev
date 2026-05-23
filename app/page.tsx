import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Toolchain } from "@/components/sections/Toolchain";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <Toolchain />
      <About />
      <Contact />
    </>
  );
}
