import { AnswerFunction } from "../../answer.ts";
import { Maths } from "../../common/maths.ts";

type Display = number;

interface Button {
  applyTo(display: Display): Display;
}

class AppendButton implements Button {
  private static APPEND_REGEX = /\[(\d)\]/;
  readonly #digit: number;

  constructor(digit: number) {
    this.#digit = digit;
  }

  static fromString(value: string): AppendButton | null {
    const digit = value.match(AppendButton.APPEND_REGEX)?.[1];
    return digit ? new AppendButton(Maths.parseInt(digit)) : null;
  }

  applyTo(display: Display): Display {
    return Maths.parseInt(`${display}${this.#digit}`);
  }

  toString() {
    return `[${this.#digit}]`;
  }
}

class MultiplyButton implements Button {
  private static MULTIPLY_REGEX = /\[\*(\d)\]/;
  readonly #digit: number;

  constructor(digit: number) {
    this.#digit = digit;
  }

  static fromString(value: string): MultiplyButton | null {
    const digit = value.match(MultiplyButton.MULTIPLY_REGEX)?.[1];
    return digit ? new MultiplyButton(Maths.parseInt(digit)) : null;
  }

  applyTo(display: Display): Display {
    return display * this.#digit;
  }

  toString() {
    return `[*${this.#digit}]`;
  }
}

class DivideButton implements Button {
  private static DIVIDE_REGEX = /\[\/(\d)\]/;
  readonly #digit: number;

  constructor(digit: number) {
    this.#digit = digit;
  }

  static fromString(value: string): DivideButton | null {
    const digit = value.match(DivideButton.DIVIDE_REGEX)?.[1];
    return digit ? new DivideButton(Maths.parseInt(digit)) : null;
  }

  applyTo(display: Display): Display {
    return Math.floor(display / this.#digit);
  }

  toString() {
    return `[/${this.#digit}]`;
  }
}

class SwapButton implements Button {
  private static SWAP_REGEX = /\[(\d)->(\d)\]/;
  readonly #from: string;
  readonly #to: string;

  constructor(from: number, to: number) {
    this.#from = from.toString();
    this.#to = to.toString();
  }

  static fromString(value: string): SwapButton | null {
    const [, from, to] = value.match(SwapButton.SWAP_REGEX) ?? [];
    return from && to
      ? new SwapButton(Maths.parseInt(from), Maths.parseInt(to))
      : null;
  }

  applyTo(display: Display): Display {
    return Maths.parseInt(`${display}`.replaceAll(this.#from, this.#to));
  }

  toString() {
    return `[${this.#from}->${this.#to}]`;
  }
}

class OctalButton implements Button {
  static fromString(value: string): OctalButton | null {
    return value === "[oct]" ? new OctalButton() : null;
  }

  applyTo(display: Display): Display {
    return Maths.parseInt(display.toString(8));
  }

  toString() {
    return `[oct]`;
  }
}

class BackspaceButton implements Button {
  static fromString(value: string): BackspaceButton | null {
    return value === "[bksp]" ? new BackspaceButton() : null;
  }

  applyTo(display: Display): Display {
    return Maths.parseInt(`${display}`.slice(0, -1) || "0");
  }

  toString() {
    return `[bksp]`;
  }
}

const BUTTON_BUILDERS = [
  AppendButton.fromString,
  MultiplyButton.fromString,
  DivideButton.fromString,
  SwapButton.fromString,
  OctalButton.fromString,
  BackspaceButton.fromString
];

class Buttons {
  readonly #buttons: Button[];

  constructor(buttons: Button[]) {
    this.#buttons = buttons;
  }

  static fromString(input: string) {
    return new Buttons(
      input.split(" ").map((part) => {
        const candidates = BUTTON_BUILDERS.map((builder) =>
          builder(part)
        ).filter(Boolean);

        if (candidates.length !== 1) {
          throw new Error(
            `Expected "${part}" to have 1 button candidate, found ${candidates.length}`
          );
        }

        return <Button>candidates[0];
      })
    );
  }

  toString() {
    return this.#buttons.join(" ");
  }

  applyAllTo(display: Display): Display[] {
    return [
      ...new Set(
        this.#buttons.map((button) => {
          const nextDisplay = button.applyTo(display);
          return nextDisplay < 10000 ? nextDisplay : display;
        })
      )
    ];
  }
}

export const answer: AnswerFunction = ([input]) => {
  const buttons = Buttons.fromString(input);

  const possible = new Set([0]);
  let nextDisplays = [...possible];

  for (let round = 0; round < 3; round++) {
    const currentDisplays = new Set(
      nextDisplays.flatMap((nextDiplay) => buttons.applyAllTo(nextDiplay))
    ).difference(possible);
    currentDisplays.forEach((currentDisplay) => possible.add(currentDisplay));
    nextDisplays = [...currentDisplays];
  }

  const maxThreePressesSum = Maths.sum(...possible);

  while (nextDisplays.length) {
    const currentDisplays = new Set(
      nextDisplays.flatMap((nextDiplay) => buttons.applyAllTo(nextDiplay))
    ).difference(possible);
    currentDisplays.forEach((currentDisplay) => possible.add(currentDisplay));
    nextDisplays = [...currentDisplays];
  }

  const maxAnyPressesSum = Maths.sum(...possible);

  return [maxThreePressesSum, maxAnyPressesSum];
};
