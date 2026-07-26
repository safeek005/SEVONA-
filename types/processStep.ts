import { Orderable, Publishable } from "./common";

export interface ProcessStep extends Orderable, Publishable {
  name: string;
  description: string;
  /** The fuller explanation shown on the dedicated /process page —
   *  `description` alone is what made that page feel thin. */
  detail: string;
  /** A concrete, specific example of the step in practice — kept
   *  honest and general (no invented client names or numbers). */
  inPractice: string;
}
