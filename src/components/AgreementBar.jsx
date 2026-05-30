import { motion } from "framer-motion";
import { Scale } from "lucide-react";

export default function AgreementBar({

  aiScore,
  lecturerScore

}) {

  if (
    lecturerScore === null
  ) return null;

  const diff =
    Math.abs(
      aiScore -
      lecturerScore
    );

  const agreement =
    Math.max(
      0,
      100 - diff
    );

  let color =
    "#3E7A60";

  if (agreement < 70)
    color = "#D97706";

  if (agreement < 50)
    color = "#DC2626";

  return (

    <motion.div

      initial={{
        opacity:0,
        y:20
      }}

      animate={{
        opacity:1,
        y:0
      }}

      className="
        glass-card
        p-6
      "
    >

      <div className="
        flex
        items-center
        gap-3
        mb-5
      ">

        <Scale
          size={20}
          className="
            text-mocha-primary
          "
        />

        <div>

          <div className="
            font-semibold
            text-mocha-primary
          ">
            Consistency Indicator
          </div>

          <div className="
            text-sm
            text-mocha-soft
          ">
            Human–AI agreement
          </div>

        </div>

      </div>

      <div className="
        flex
        justify-between
        text-sm
        mb-3
      ">

        <span>
          Agreement
        </span>

        <span>
          {agreement.toFixed(0)}%
        </span>

      </div>

      <div className="
        h-4
        rounded-full
        bg-[#E8DED3]
        overflow-hidden
      ">

        <motion.div

          initial={{
            width:0
          }}

          animate={{
            width:
              `${agreement}%`
          }}

          transition={{
            duration:0.7
          }}

          style={{
            background:
              color
          }}

          className="
            h-full
            rounded-full
          "
        />

      </div>

    </motion.div>

  );

}