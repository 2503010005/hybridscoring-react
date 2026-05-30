import { useState } from "react";
import { predictEssay } from "../api/assessment";
import { Send } from "lucide-react";

export default function AssessmentForm({

  courses,
  onPredict

}) {

  const [

    course,

    setCourse

  ] = useState("");

  const [

    referenceAnswer,

    setReferenceAnswer

  ] = useState("");

  const [

    studentAnswer,

    setStudentAnswer

  ] = useState("");

  const [

    loading,

    setLoading

  ] = useState(false);

  const [

    error,

    setError

  ] = useState("");

  async function handlePredict() {

    if (

      !course ||
      !referenceAnswer ||
      !studentAnswer

    ) {

      setError(
        "Please complete all fields."
      );

      return;
    }

    setError("");
    setLoading(true);

    try {

      const result =
        await predictEssay({

          course,

          reference_answer:
            referenceAnswer,

          student_answer:
            studentAnswer

        });

      onPredict({

        ...result,

        referenceAnswer,

        studentAnswer,

        course

      });

    } catch (err) {

      console.log(err);

      setError(
        "Prediction failed."
      );

    } finally {

      setLoading(false);

    }

  }

  return (

    <div className="
      glass-card
      p-8
    ">

      <h2 className="
        text-2xl
        font-semibold
        text-mocha-primary
      ">
        Assessment Workspace
      </h2>

      <p className="
        mt-2
        text-mocha-soft
      ">
        Instructor-oriented
        essay evaluation
      </p>

      {/* COURSE */}

      <div className="mt-6">

        <label className="
          block
          mb-2
          font-medium
        ">
          Course
        </label>

        <select
          value={course}
          onChange={(e)=>
            setCourse(
              e.target.value
            )
          }
          className="
            mocha-input
          "
        >

          <option value="">
            Select course
          </option>

          {courses.map(
            (c) => (

            <option
              key={c}
              value={c}
            >
              {c}
            </option>

          ))}

        </select>

      </div>

      {/* REFERENCE */}

      <div className="mt-5">

        <label className="
          block
          mb-2
          font-medium
        ">
          Reference Answer
        </label>

        <textarea
          rows={5}
          value={referenceAnswer}
          onChange={(e)=>
            setReferenceAnswer(
              e.target.value
            )
          }
          className="
            mocha-input
          "
        />

      </div>

      {/* STUDENT */}

      <div className="mt-5">

        <label className="
          block
          mb-2
          font-medium
        ">
          Student Answer
        </label>

        <textarea
          rows={6}
          value={studentAnswer}
          onChange={(e)=>
            setStudentAnswer(
              e.target.value
            )
          }
          className="
            mocha-input
          "
        />

      </div>

      {/* ERROR */}

      {error && (

        <div className="
          mt-4
          text-red-500
          text-sm
        ">
          {error}
        </div>

      )}

      {/* BUTTON */}

      <button
        onClick={handlePredict}
        disabled={loading}
        className="
          mocha-btn
          mt-6
          w-full
          flex
          items-center
          justify-center
          gap-2
        "
      >

        <Send size={18} />

        {

          loading

            ? "Running AI Assessment..."

            : "Run Assessment"

        }

      </button>

    </div>

  );

}