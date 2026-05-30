import { BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

export default function SummaryPanel({

  prediction

}) {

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

        <BarChart3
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
            Model Summary
          </div>

          <div className="
            text-sm
            text-mocha-soft
          ">
            Assessment metrics
          </div>

        </div>

      </div>

      <div className="
        space-y-3
      ">

        <div>
          QWK:
          {" "}
          {prediction.model_metrics?.qwk}
        </div>

        <div>
          R²:
          {" "}
          {prediction.model_metrics?.r2}
        </div>

        <div>
          Course:
          {" "}
          {prediction.course}
        </div>

      </div>

    </motion.div>

  );

}