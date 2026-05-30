import {

  Home,
  BookOpen,
  History,
  BarChart2,
  ListChecks,
  Settings,
  LogOut,
  GraduationCap

} from "lucide-react";

export default function Sidebar({

  activeMenu

}) {

  const menu = [

    {

      id:"dashboard",
      icon:Home,
      label:"Dashboard"

    },

    {

      id:"assessment",
      icon:BookOpen,
      label:"Assessment"

    },

    {

      id:"history",
      icon:History,
      label:"History"

    },

    {

      id:"analytics",
      icon:BarChart2,
      label:"Analytics"

    },

    {

      id:"rubric",
      icon:ListChecks,
      label:"Rubric"

    },

    {

      id:"settings",
      icon:Settings,
      label:"Settings"

    }

  ];

  return (

    <aside className="
      w-64
      fixed
      left-0
      top-0
      h-screen
      bg-[#1a233a]
      text-gray-300
      flex
      flex-col
      z-20
    ">

      <div className="
        h-20
        flex
        items-center
        justify-center
      ">

        <div className="
          bg-blue-500
          text-white
          p-3
          rounded-xl
        ">

          <GraduationCap
            size={28}
          />

        </div>

      </div>

      <nav className="
        flex-1
        px-3
        space-y-2
      ">

        {

          menu.map((m)=>{

            const Icon =
              m.icon;

            const active =
              activeMenu===m.id;

            return (

              <button
                key={m.id}
                className={`
                  w-full
                  flex
                  flex-col
                  items-center
                  py-3
                  rounded-xl
                  transition

                  ${

                    active

                    ? "bg-[#2a375a] text-white"

                    : "hover:bg-[#202a45]"

                  }
                `}
              >

                <Icon
                  size={20}
                  className={
                    active

                    ? "text-blue-400"

                    : "text-gray-400"
                  }
                />

                <span className="
                  text-xs
                  mt-1
                ">
                  {m.label}
                </span>

              </button>

            );

          })

        }

      </nav>

      <div className="p-4">

        <button className="
          flex
          items-center
          gap-3
          text-gray-400
          hover:text-white
        ">

          <LogOut size={18}/>

          Logout

        </button>

      </div>

    </aside>

  );

}