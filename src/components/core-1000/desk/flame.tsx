import { SPARK_BODY, SPARK_CORE, SPARK_CORE_PATH, SPARK_PINK } from "@/components/spark/geometry";
import { SparkEyes } from "@/components/spark/spark-shape";

/** «شرارة» as she stands on the road and beside a new learner's first step. */
export function Flame({ face }: { face: "idle" | "happy" }) {
  return (
    <svg viewBox="20 8 80 104" aria-hidden="true">
      <path d={SPARK_BODY.front} fill={SPARK_PINK} />
      <path d={SPARK_CORE_PATH} fill={SPARK_CORE} opacity={0.62} />
      <SparkEyes face={face} />
    </svg>
  );
}
