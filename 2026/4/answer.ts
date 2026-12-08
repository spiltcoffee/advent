import { AnswerFunction } from "../../answer.ts";
import { Maths } from "../../common/maths.ts";

type BarcodeLetter = "r" | "o" | "y" | "g" | "b" | "v" | "?";
const BARCODE_LETTERS = "roygbv?";

class Barcode {
  readonly #barcode: BarcodeLetter[];

  private constructor(barcode: BarcodeLetter[]) {
    this.#barcode = barcode;
  }

  static fromLength(length: number): Barcode {
    return new Barcode(Maths.range(0, length).map(() => "?"));
  }

  static fromString(value: string): Barcode {
    return new Barcode(
      value.split("").map((letter) => {
        if (!BARCODE_LETTERS.includes(letter)) {
          throw new Error(`Unknown letter ${letter}`);
        }
        return <BarcodeLetter>letter;
      })
    );
  }

  get length(): number {
    return this.#barcode.length;
  }

  private slice(start: number, end: number): BarcodeLetter[] {
    return this.#barcode.slice(start, end);
  }

  applyTo(other: Barcode) {
    for (let start = 0; start < this.length; start += other.length) {
      const slice = this.slice(start, start + other.length);
      slice.forEach((letter, index) => {
        if (letter === "?") {
          return;
        }

        if (other.#barcode[index] === "?") {
          other.#barcode[index] = letter;
        }

        if (other.#barcode[index] !== letter) {
          throw new Error(
            `Mismatched barcode at ${index}, other.#barcode[index] !== ${letter}`
          );
        }
      });
    }
  }

  get optimal(): Barcode {
    for (let length = 1; length <= this.length; length++) {
      const optimal = Barcode.fromLength(length);
      try {
        this.applyTo(optimal);
        return optimal;
      } catch {
        continue;
      }
    }

    throw new Error(`Couldn't find a barcode at all for "${this}"?!`);
  }

  get [Symbol.toStringTag]() {
    return this.#barcode.join("");
  }
}

export const answer: AnswerFunction = ([input]) => {
  const barcodeLengths = Maths.sum(
    input
      .split("\n")
      .map(Barcode.fromString)
      .map((barcode) => barcode.optimal.length)
  );

  const combinedBarcodeLength = Barcode.fromString(input.split("\n").join(""))
    .optimal.length;

  return [barcodeLengths, combinedBarcodeLength];
};
