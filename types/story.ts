/**
 * The Story Experience is a sequence of typed "beats." A component
 * that renders this array never knows or cares how many beats there
 * are, what order they're in, or what any of them say — it just
 * switches on `type` and renders the matching primitive (Scene,
 * ActMarker, Silence, BeliefPin, PhilosophyTriplet). Editing the
 * narrative — adding a beat, removing one, reordering the whole
 * thing — is entirely a `content/story.ts` change.
 */
export type StoryBeatType = "act" | "line" | "pin" | "silence" | "philosophyTriplet";

interface BaseBeat {
  type: StoryBeatType;
}

export interface ActBeat extends BaseBeat {
  type: "act";
  number: string;
  title: string;
}

export interface LineBeat extends BaseBeat {
  type: "line";
  text: string;
  size: "sm" | "md" | "lg";
  align?: "left" | "center";
  muted?: boolean;
  /** ms — most lines use the site default; a few emphasis lines
   *  (see the Story design doc) run slower on purpose. */
  durationMs?: number;
}

export interface SilenceBeat extends BaseBeat {
  type: "silence";
  height: number;
}

export interface PinBeat extends BaseBeat {
  type: "pin";
  text: string;
}

export interface PhilosophyTripletBeat extends BaseBeat {
  type: "philosophyTriplet";
  lines: string[];
  /** Index of the line rendered in Ink instead of Graphite. */
  emphasisIndex: number;
}

export type StoryBeat = ActBeat | LineBeat | SilenceBeat | PinBeat | PhilosophyTripletBeat;
