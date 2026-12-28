import { Text } from "atoms";
import { Footer, Section } from "molecules";
import { Hero } from "@/ui/organisms";
import { sections } from "../const/const";
import ChevronRightIcon from "@heroicons/react/16/solid/ChevronRightIcon";
import { AboutMeSection } from "@/ui/organisms/AboutMeSection/AboutMeSection";
import { Navbar } from "@/ui/molecules/Navbar/Navbar";

export const ProjectsPage = () => {
  return (
    <main className="bg-ui-polar lg:gap-4 gap-0 transition-all animate-fadeIn">
      <Navbar />

      {/* <Hero /> */}
      <div className="w-full my-6 xl:w-[1280px] grid ml-auto mr-auto xl:my-16 xl:px-0 px-4">
        {/* <div className="grid grid-cols-1 xl:grid-cols-2 w-full gap-8 xl:gap-16 h-fit mb-4">
          <div className="grid gap-2 xl:gap-6 h-fit order-first ">
            <div className="grid gap-2 xl:gap-4">
              {sections?.map(({ title, color }) => (
                <a
                  key={title}
                  className="rounded-md w-full text-white px-2 py-1 xl:px-4 xl:py-3 justify-between flex lg:hover:ml-4 ml-0 transition-all ease-in-out"
                  style={{ border: `2px solid ${color}`, color }}
                  href={`#${title}`}
                >
                  <Text
                    text={title}
                    className="uppercase title-s xl:title-s content-center"
                  />
                  <ChevronRightIcon className="h-8" />
                </a>
              ))}
            </div>
          </div>
          <AboutMeSection />
        </div> */}
        {sections?.map((section, index) => (
          <Section key={section.title} section={section} index={index} />
        ))}
        <Footer />
      </div>
    </main>
  );
};
