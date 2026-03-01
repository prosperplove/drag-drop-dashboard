import {Monitor,Smartphone,Tablet,MoreVertical} from "lucide-react";

const users = [
  {
    id: 1,
    name: "Olivia Rhye",
    email: "olivia@untitledui.com",
    location: "San Francisco, US",
    organization: "Untitled UI",
    devices: ["desktop", "mobile"],
    activity: "Editing files",
    timeUsage: "2h 14m",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: 2,
    name: "Phoenix Baker",
    email: "phoenix@untitledui.com",
    location: "Berlin, Germany",
    organization: "Catalog",
    devices: ["desktop"],
    activity: "Viewing dashboard",
    timeUsage: "1h 02m",
    avatar: "https://i.pravatar.cc/150?img=2",
  },
  {
    id: 3,
    name: "Lana Steiner",
    email: "lana@untitledui.com",
    location: "London, UK",
    organization: "Sisyphus",
    devices: ["mobile", "tablet"],
    activity: "Uploading files",
    timeUsage: "3h 45m",
    avatar: "https://i.pravatar.cc/150?img=3",
  },
  {
    id: 4,
    name: "Demi Wilkinson",
    email: "demi@untitledui.com",
    location: "Lagos, Nigeria",
    organization: "StackedLab",
    devices: ["desktop", "mobile", "tablet"],
    activity: "Managing users",
    timeUsage: "4h 10m",
    avatar: "https://i.pravatar.cc/150?img=4",
  },
];

function DeviceIcons({ devices }) {
  return (
    <div className="flex gap-2">
      {devices.includes("desktop") && (
        <Monitor size={16} className="text-gray-500" />
      )}
      {devices.includes("mobile") && (
        <Smartphone size={16} className="text-gray-500" />
      )}
      {devices.includes("tablet") && (
        <Tablet size={16} className="text-gray-500" />
      )}
    </div>
  );
}

export default function UsersTable() {

  return (

    <div className="bg-white rounded-xl shadow-sm w-full">
      <div className="p-4 sm:p-6 border-b">

        <h2 className="font-semibold text-gray-800 text-base sm:text-lg">
          Users
        </h2>

        <p className="text-sm text-gray-400">
          Monitor user activity and device usage
        </p>

      </div>
      <div className="hidden lg:block overflow-x-auto">

        <table className="w-full">

          <thead>
            <tr className="text-left text-gray-400 text-sm border-b">

              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">Location</th>
              <th className="p-4 font-medium">Organization</th>
              <th className="p-4 font-medium">Devices</th>
              <th className="p-4 font-medium">Current Activity</th>
              <th className="p-4 font-medium">Time Usage</th>
              <th className="p-4"></th>

            </tr>
          </thead>

          <tbody>

            {users.map(user => (

              <tr
                key={user.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-4">

                  <div className="flex items-center gap-3">

                    <img
                      src={user.avatar}
                      className="w-10 h-10 rounded-full"
                    />

                    <div>

                      <p className="font-medium text-gray-800">
                        {user.name}
                      </p>

                      <p className="text-sm text-gray-400">
                        {user.email}
                      </p>

                    </div>

                  </div>

                </td>
                <td className="p-4 text-gray-600 text-sm">
                  {user.location}
                </td>

                <td className="p-4">

                  <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                    {user.organization}
                  </span>

                </td>
                <td className="p-4">
                  <DeviceIcons devices={user.devices} />
                </td>
                <td className="p-4 text-gray-600 text-sm">
                  {user.activity}
                </td>
                <td className="p-4 text-gray-800 font-medium text-sm">
                  {user.timeUsage}
                </td>
                <td className="p-4">
                  <MoreVertical size={18} className="text-gray-400 cursor-pointer"/>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
      <div className="lg:hidden">

        {users.map(user => (

          <div
            key={user.id}
            className="p-4 border-b"
          >

            <div className="flex justify-between">

              <div className="flex gap-3">

                <img
                  src={user.avatar}
                  className="w-10 h-10 rounded-full"
                />

                <div>

                  <p className="font-medium text-gray-800">
                    {user.name}
                  </p>

                  <p className="text-sm text-gray-400">
                    {user.email}
                  </p>

                </div>

              </div>

              <MoreVertical size={18} className="text-gray-400"/>

            </div>

            <div className="grid grid-cols-2 gap-2 mt-3 text-sm">

              <div>
                <p className="text-gray-400">Location</p>
                <p className="text-gray-700">{user.location}</p>
              </div>

              <div>
                <p className="text-gray-400">Organization</p>
                <p className="text-blue-600">{user.organization}</p>
              </div>

              <div>
                <p className="text-gray-400">Devices</p>
                <DeviceIcons devices={user.devices}/>
              </div>

              <div>
                <p className="text-gray-400">Time Usage</p>
                <p className="text-gray-700">{user.timeUsage}</p>
              </div>

            </div>

            <div className="mt-2">

              <p className="text-gray-400 text-sm">
                Current Activity
              </p>

              <p className="text-gray-700 text-sm">
                {user.activity}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}