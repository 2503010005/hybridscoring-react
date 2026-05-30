import { useState } from "react";
import { MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function FeedbackPanel() {

  const [

    feedback,
    setFeedback

  ] = useState("");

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
        mb-4
      ">

        <MessageSquare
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
            Feedback Review
          </div>

          <div className="
            text-sm
            text-mocha-soft
          ">
            Editable evaluator feedback
          </div>

        </div>

      </div>

      <textarea
        rows={7}
        value={feedback}
        onChange={(e)=>
          setFeedback(
            e.target.value
          )
        }
        className="
          mocha-input
        "
        placeholder="
          Write or revise
          assessment feedback...
        "
      />

    </motion.div>

  );

}