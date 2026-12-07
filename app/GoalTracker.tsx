import { hasCrate, type Puzzle } from "../core/mod.ts";

export function GoalTracker({ puzzle }: { puzzle: Puzzle }) {
  const goals = puzzle.layout.goals;
  // Check how many goals are left
  const fullGoals = goals.filter((goal) => hasCrate(puzzle, goal));

  const fullGoalsAmount = fullGoals.length;
  const totalGoalsAmount = goals.length;
  return <p>Goals filled: {fullGoalsAmount} of {totalGoalsAmount}</p>;
}
