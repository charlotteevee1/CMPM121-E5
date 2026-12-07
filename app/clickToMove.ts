import { type Controller } from "./controllers.ts";
import { type Direction, type Position } from "../core/puzzle.ts";
import { type Session } from "../core/session.ts";

function getDirection(playerPosition: Position, clickedTile: Position) {
  const directions: { [key: string]: Direction } = {
    "0, -1": "down",
    "0, 1": "up",
    "1, 0": "left",
    "-1, 0": "right",
  };

  const changeX = playerPosition.x - clickedTile.x;
  const changeY = playerPosition.y - clickedTile.y;
  if (changeX != changeY) {
    if (Math.abs(changeX) <= 1 && Math.abs(changeY) <= 1) {
      if (changeX === 0 || changeY === 0) {
        return (directions[`${changeX}, ${changeY}`]);
      }
    }
  }
  return undefined;
}

export const clickToMove: Controller = {
  label: "Click a neighboring tile",
  attach(session: Session, board) {
    const stop = board.onTileClick((at) => {
      const state = session.getState();
      const playerPosition = state.puzzle.player;
      const direction = getDirection(playerPosition, at);
      if (direction) session.dispatch({ kind: "move", direction: direction });
    });
    return stop;
  },
};
