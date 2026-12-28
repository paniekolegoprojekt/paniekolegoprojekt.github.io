import { NavLink } from "react-router-dom";
import { LangSwitch } from "../LangSwitch/LangSwitch";
import { Text } from "@/ui/atoms";

export const Navbar = () => {
  const navlinkCx = "text-black title-m font-bold uppercase";
  return (
    <>
      <div className="grid fixed top-0 left-0 ml-8 mt-8 gap-8">
        <img
          src="shared/logo.svg"
          fetchPriority="high"
          alt="logo"
          width={200}
          height={200}
          className="w-32"
        />
        <div className="grid gap-4">
          <NavLink to="/">
            <Text className={navlinkCx} text="Home" />
          </NavLink>
          <NavLink to="/blog">
            <Text className={navlinkCx} text="Blog" />
          </NavLink>
          <NavLink to="/portfolio">
            <Text className={navlinkCx} text="Projekty" />
          </NavLink>
        </div>
        <LangSwitch />
      </div>
      <div className="xl:w-[1280px] w-full grid ml-auto mr-auto hidden">
        <div className="sticky h-36 xl:h-fit xl:top-4 xl:mb-0 mb-6 top-8 flex w-full justify-between px-6 xl:py-4 py-0">
          <img
            src="shared/logo.svg"
            fetchPriority="high"
            alt="logo"
            width={200}
            height={200}
            className="-ml-8 xl:-ml-6 w-24"
          />
          <div className="flex gap-4 h-8 justify-items-center align-middle items-center">
            <NavLink to="/">
              <Text className={navlinkCx} text="Home" />
            </NavLink>
            <NavLink to="/blog">
              <Text className={navlinkCx} text="Blog" />
            </NavLink>
            <NavLink to="/portfolio">
              <Text className={navlinkCx} text="Projekty" />
            </NavLink>
          </div>
          <LangSwitch />
        </div>
      </div>
    </>
  );
};
