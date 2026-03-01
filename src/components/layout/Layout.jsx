import Sidebar from "./Sidebar";
import Header from "./Header";
import {
  SidebarProvider,
  useSidebar,
} from "./SidebarContext";

function LayoutContent({
  children,
}) {

  const { collapsed } =
    useSidebar();

  return (

    <div className="flex">

      <Sidebar />

      <div
        className={`flex-1 transition-all duration-300 ${collapsed
            ? "lg:ml-20"
            : "lg:ml-65"
          }
        `}
      >

        <Header />

        <main className="p-6 bg-[#F6F8FB] min-h-screen">

          {children}

        </main>

      </div>

    </div>

  );

}

export default function Layout({
  children,
}) {

  return (

    <SidebarProvider>

      <LayoutContent>

        {children}

      </LayoutContent>

    </SidebarProvider>

  );

}