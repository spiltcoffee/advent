import { AnswerFunction } from "../../answer.ts";
import { Maths } from "../../common/maths.ts";

export const answer: AnswerFunction = ([input]) => {
  const ids = Object.entries(
    input
      .split("\n")
      .reduce((obj, id) => ({ ...obj, [id]: (obj[id] ?? 0) + 1 }), {})
  )
    .sort(([, a], [, b]) => b - a)
    .map(([id]) => Maths.parseInt(id));
  return [
    ids.slice(0, 3).reduce((a, b) => a * b),
    ids.slice(-3).reduce((a, b) => a * b)
  ];
};
