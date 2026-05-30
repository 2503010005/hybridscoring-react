import { useState } from "react";
import { Brain } from "lucide-react";
import { motion } from "framer-motion";

export default function ScoreCard({

  prediction,
  onLecturerScore

}) {

  const [

    lecturerScore,
    setLecturerScore

  ] = useState("");

  function handleChange(e) {

    const value =
      e.target.value;

    setLecturerScore(
      value
    );

    onLecturerScore(

      value === ""

        ? null
        : Number(value)

    );

  }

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
        p-7
      "
    >

      <div className="
        flex
        items-center
        gap-3
      ">

        <div className="
          w-12
          h-12
          rounded-2xl
          bg-[#F3E7DA]
          flex
          items-center
          justify-center
        ">

          <Brain
            size={22}
            className="
              text-mocha-primary
            "
          />

        </div>

        <div>

          <div className="
            text-sm
            text-mocha-soft
          ">
            AI Recommendation
          </div>

          <div className="
            font-semibold
            text-mocha-primary
          ">
            Predicted Score
          </div>

        </div>

      </div>

      <div className="
        mt-6
        text-6xl
        font-bold
        text-mocha-primary
      ">
        {prediction.score}
      </div>

      <div className="
        mt-6
      ">

        <label className="
          block
          mb-2
          font-medium
        ">
          Lecturer Validation
        </label>

        <input
          type="number"
          min="0"
          max="100"
          value={lecturerScore}
          onChange={handleChange}
          className="
            mocha-input
          "
          placeholder="
            Enter manual score
          "
        />

      </div>

    </motion.div>

  );

}