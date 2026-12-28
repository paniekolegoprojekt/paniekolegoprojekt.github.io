import { Footer } from "@/ui/molecules";
import { Navbar } from "@/ui/molecules/Navbar/Navbar";

export const Page = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="bg-ui-polar lg:gap-4 gap-0 transition-all animate-fadeIn">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
};
