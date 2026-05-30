import {

  Circle,
  Cpu,
  TrendingUp,
  ChevronDown

} from "lucide-react";

export default function TopHeader() {

  return (

    <header className="
      h-20
      bg-white
      border-b
      border-gray-200
      flex
      items-center
      justify-between
      px-8
      ml-64
      sticky
      top-0
      z-10
    ">

      <div>

        <h1 className="
          text-xl
          font-bold
          text-gray-900
        ">
          AI-Assisted
          Essay Assessment
        </h1>

        <p className="
          text-sm
          text-gray-500
          mt-1
        ">
          Decision Support
          System for Instructors
        </p>

      </div>

      <div className="
        flex
        items-center
        gap-8
      ">

        <div className="
          flex
          items-center
          gap-2
        ">

          <Circle
            size={10}
            className="
              fill-green-500
              text-green-500
            "
          />

          <span className="
            text-sm
            font-semibold
          ">
            API Connected
          </span>

        </div>

        <div className="
          h-8
          w-px
          bg-gray-200
        "/>

        <div className="
          flex
          items-center
          gap-3
        ">

          <Cpu
            size={18}
            className="
              text-gray-400
            "
          />

          <div>

            <div className="
              text-xs
              font-semibold
            ">
              Model Loaded
            </div>

            <div className="
              text-[11px]
              text-gray-500
            ">
              Hybrid CNN–BiLSTM
            </div>

          </div>

        </div>

        <div className="
          h-8
          w-px
          bg-gray-200
        "/>

        <div className="
          flex
          items-center
          gap-3
        ">

          <TrendingUp
            size={18}
            className="
              text-gray-400
            "
          />

          <div>

            <div className="
              text-xs
              font-semibold
            ">
              Performance
            </div>

            <div className="
              text-[11px]
              text-gray-500
            ">
              QWK 0.888
            </div>

          </div>

        </div>

        <div className="
          flex
          items-center
          gap-2
          cursor-pointer
        ">

          <div className="
            w-9
            h-9
            rounded-full
            bg-gray-100
            flex
            items-center
            justify-center
          ">
            L
          </div>

          <ChevronDown
            size={16}
            className="
              text-gray-400
            "
          />

        </div>

      </div>

    </header>

  );

}