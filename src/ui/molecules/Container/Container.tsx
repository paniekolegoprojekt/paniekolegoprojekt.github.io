import React from "react";

export const Container = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full my-6 xl:w-[1280px] grid ml-auto mr-auto xl:my-16 xl:px-0 px-4">
      {children}
    </div>
  );
};
