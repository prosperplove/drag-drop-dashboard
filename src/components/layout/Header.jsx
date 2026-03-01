import {Menu,Search,Bell,} from "lucide-react";
import { useSidebar }from "./SidebarContext";

export default function Header() {

  const { setMobileOpen } =
    useSidebar();

  return (

    <header
      className="
        bg-white
        border-b
        px-6
        py-4
        flex
        items-center
        justify-between
      "
    >
      <Menu
        className="lg:hidden cursor-pointer"
        onClick={() =>
          setMobileOpen(true)
        }
      />
      <div className="hidden md:block w-100 relative">

        <Search
          size={18}
          className="
            absolute
            left-3
            top-1/2
            -translate-y-1/2
            text-gray-400
          "
        />

        <input
          placeholder="Search..."
          className="
            w-full
            pl-10
            py-2
            border
            rounded-lg
            focus:ring-2
            focus:ring-blue-500
          "
        />

      </div>

      <div className="flex items-center gap-4">

        <Bell />

        <div className="bg-gray-100 px-3 py-2 rounded-lg text-sm">
          Agent Code: 0366-2374
        </div>

      </div>

    </header>

  );

}