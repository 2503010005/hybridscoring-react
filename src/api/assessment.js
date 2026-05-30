import api from "./client";

/* =========================
   HEALTH
========================= */

export async function checkHealth() {

  const res =
    await api.get(
      "/v1/health"
    );

  return res.data;

}

/* =========================
   COURSES
========================= */

export async function getCourses() {

  const res =
    await api.get(
      "/v1/courses"
    );

  return res.data;

}

/* =========================
   PREDICT
========================= */

export async function predictEssay(
  payload
) {

  const res =
    await api.post(

      "/v1/predict",

      payload

    );

  return res.data;

}