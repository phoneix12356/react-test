import SectionOne from "./SectionOne";
import SectionTwo from "./SectionTwo";
import SectionThree from "./SectionThree";
import SectionFour from "./Temp";
import Sidebar from "./SideBar";

const Main = () => {
  return (
    <main className="rounded-lg bg-[#0a1628]  w-full h-full flex">
      <Sidebar />
      <SectionOne />
      <SectionTwo />
      <SectionThree />
      <SectionFour />
    </main>
  );
};

export default Main;
