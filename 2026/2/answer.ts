import { AnswerFunction } from "../../answer.ts";

const WAYPOINTS = "oygbvr";

function nextWaypoints(current: string): string {
  const waypointIndex = WAYPOINTS.indexOf(current);
  return (
    WAYPOINTS.slice(waypointIndex + 1) + WAYPOINTS.slice(0, waypointIndex + 1)
  );
}

function process(steps: string): number {
  return steps.split("").reduce(
    ({ current, distance }, next) => {
      const waypoints = nextWaypoints(current);
      distance += waypoints.indexOf(next) + 1;
      return { current: next, distance };
    },
    { current: "r", distance: 0 }
  ).distance;
}

export const answer: AnswerFunction = ([input]) => {
  const maximalSteps = input
    .split("")
    .toSorted((a, b) => WAYPOINTS.indexOf(b) - WAYPOINTS.indexOf(a))
    .join("");

  const defaultDistance = process(input);
  const maximalDistance = process(maximalSteps);
  return [defaultDistance, maximalDistance];
};
