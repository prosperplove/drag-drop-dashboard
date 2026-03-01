import {LayoutDashboard,Building2,BarChart3,CreditCard,Settings,Database,Users,HelpCircle,Menu,} from "lucide-react";
import { useSidebar } from "./SidebarContext";

const items = [
  { name: "Dashboard", icon: LayoutDashboard, active: true },
  { name: "Organization & Reg.", icon: Building2 },
  { name: "Reporting", icon: BarChart3 },
  { name: "Billing", icon: CreditCard },
  { name: "Account", icon: Users },
  { name: "Storage", icon: Database },
  { name: "Settings", icon: Settings },
  { name: "Support", icon: HelpCircle },
];

export default function Sidebar() {

  const {
    collapsed,
    setCollapsed,
    mobileOpen,
    setMobileOpen,
  } = useSidebar();

  return (

    <>

      {mobileOpen && (

        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />

      )}

      <aside
        className={`
          fixed
          top-0
          left-0
          h-full
          bg-white
          border-r
          z-50
          transition-all
          duration-300
          flex
          flex-col

          ${collapsed ? "w-20" : "w-65"}

          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
       lg:translate-x-0
        `}
      >

        <div className="flex items-center justify-between p-5">

          {!collapsed && (
            <h1 className="font-bold text-lg">
              Snapr
            </h1>
          )}

          <Menu
            className="cursor-pointer"
            onClick={() =>
              setCollapsed(!collapsed)
            }
          />

        </div>

        <nav className="flex-1 space-y-4 px-3">

          {items.map((item, i) => {

            const Icon = item.icon;

            return (

              <div
                key={i}
                className={`
                  flex
                  items-center
                  gap-3
                  p-3
                  rounded-xl
                  cursor-pointer
                  transition-all

                  ${
                    item.active
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-100"
                  }
                `}
              >

                <Icon size={20} />

                {!collapsed && (
                  <span className="text-sm font-medium">
                    {item.name}
                  </span>
                )}

              </div>

            );

          })}

        </nav>

      </aside>

    </>

  );

}