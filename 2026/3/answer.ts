import { AnswerFunction } from "../../answer.ts";
import { Coordinate } from "../../common/coordinate.ts";
import { Direction } from "../../common/direction.ts";
import { Map } from "../../common/map.ts";

const DIAGONAL = Coordinate.fromDirection(Direction.SOUTH_EAST);

class ForestCell {
  readonly hasTree: boolean;
  readonly coord: Coordinate;

  private constructor(hasTree: boolean, coord: Coordinate) {
    this.hasTree = hasTree;
    this.coord = coord;
  }

  static fromString(str: string, coord: Coordinate) {
    switch (str) {
      case ".":
        return new ForestCell(false, coord);
      case "#":
        return new ForestCell(true, coord);
      default:
        throw new Error(`Unknown forest cell ${str}`);
    }
  }

  toString(): string {
    return this.hasTree ? "#" : ".";
  }
}

class Forest extends Map<ForestCell> {
  private constructor(map: ForestCell[][]) {
    super(map);
  }

  static fromInput(input: string): Forest {
    return new Forest(
      input
        .split("\n")
        .map((row, y) =>
          row
            .split("")
            .map((cell, x) => ForestCell.fromString(cell, new Coordinate(x, y)))
        )
    );
  }

  get trees(): ForestCell[] {
    return this.getAllCells().filter(({ hasTree }) => hasTree);
  }

  get artificialCount(): number {
    return this.trees
      .flatMap((start) => {
        const candidates: ForestCell[] = [];
        let next = start.coord.add(DIAGONAL);
        while (this.isMapCell(next)) {
          const cell = this.getMapCell(next)!;
          if (cell.hasTree) {
            candidates.push(cell);
          }
          next = next.add(DIAGONAL);
        }
        return candidates.map((end) => ({ start, end }));
      })
      .filter(
        ({ start, end }) =>
          this.getMapCell(new Coordinate(start.coord.x, end.coord.y))
            ?.hasTree &&
          this.getMapCell(new Coordinate(end.coord.x, start.coord.y))?.hasTree
      ).length;
  }
}

export const answer: AnswerFunction = ([input]) => {
  const forest = Forest.fromInput(input);
  return [forest.artificialCount];
};
