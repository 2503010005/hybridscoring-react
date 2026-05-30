import { useState } from "react";

import Sidebar
from "../components/Sidebar";

import TopHeader
from "../components/TopHeader";

import AssessmentWorkspace
from "../components/AssessmentWorkspace";

import EvaluationPanel
from "../components/EvaluationPanel";

export default function Dashboard() {

  const [

    activeMenu

  ] = useState(
    "assessment"
  );

  return (

    <div className="
      flex
      min-h-screen
      bg-[#f1f5f9]
      text-gray-900
    ">

      <Sidebar
        activeMenu={
          activeMenu
        }
      />

      <div className="
        flex-1
        flex
        flex-col
      ">

        <TopHeader />

        <main className="
          flex-1
          overflow-auto
          p-8
          ml-64
        ">

          <div className="
            max-w-[1400px]
            mx-auto
            flex
            gap-8
          ">

            <AssessmentWorkspace />

            <EvaluationPanel />

          </div>

        </main>

      </div>

    </div>

  );

}