import { AnswerFunction } from "../../answer.ts";
import { Maths } from "../../common/maths.ts";

class Display {
  readonly value: number;

  constructor(value: number) {
    this.value = value;
  }
}

interface Button {
  applyTo(display: Display): Display;
}

class AppendButton implements Button {
  private static APPEND_REGEX = /\[(\d)\]/;
  readonly #digit: number;

  constructor(digit: number) {
    this.#digit = digit;
  }

  static is(value: string): boolean {
    return !!value.match(AppendButton.APPEND_REGEX);
  }

  static fromString(value: string): AppendButton {
    const digit = value.match(AppendButton.APPEND_REGEX)?.[1];

    if (!digit) {
      throw new Error(`Unexpected append value "${value}"`);
    }

    return new AppendButton(Maths.parseInt(digit));
  }

  applyTo(display: Display): Display {
    return new Display(Maths.parseInt(`${display.value}${this.#digit}`));
  }
}

class MultiplyButton implements Button {
  private static MULTIPLY_REGEX = /\[\/(\d)\]/;
  readonly #digit: number;

  constructor(digit: number) {
    this.#digit = digit;
  }

  static is(value: string): boolean {
    return !!value.match(MultiplyButton.MULTIPLY_REGEX);
  }

  static fromString(value: string): AppendButton {
    const digit = value.match(MultiplyButton.MULTIPLY_REGEX)?.[1];

    if (!digit) {
      throw new Error(`Unexpected append value "${value}"`);
    }

    return new AppendButton(Maths.parseInt(digit));
  }

  applyTo(display: Display): Display {
    return new Display(display.value * this.#digit);
  }
}

class DivideButton implements Button {
  readonly #digit: number;

  constructor(digit: number) {
    this.#digit = digit;
  }

  applyTo(display: Display): Display {
    return new Display(Math.floor(display.value / this.#digit));
  }
}

class SwapButton implements Button {
  readonly #from: string;
  readonly #to: string;

  constructor(from: number, to: number) {
    this.#from = from.toString();
    this.#to = to.toString();
  }

  applyTo(display: Display): Display {
    return new Display(
      Maths.parseInt(`${display.value}`.replaceAll(this.#from, this.#to))
    );
  }
}

class OctalButton implements Button {
  applyTo(display: Display): Display {
    return new Display(Maths.parseInt(display.value.toString(8)));
  }
}

class BackspaceButton implements Button {
  applyTo(display: Display): Display {
    return new Display(Maths.parseInt(`${display.value}`.slice(0, -1) || "0"));
  }
}

class Buttons {
  readonly #buttons: Button;

  static fromString(input: string) {
    return new Buttons(input.split(" ").map((part) => {}));
  }
}

export const answer: AnswerFunction = ([input]) => {
  return [];
};
