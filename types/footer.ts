import { Orderable, Publishable } from "./common";

export interface SocialLink extends Orderable, Publishable {
  label: string;
  href: string;
}

export interface FooterContent {
  /** A short line under the V mark — who this is, in one breath. */
  brandStatement: string;
  socialLinks: SocialLink[];
  copyrightLine: string;
  /** The single closing sentence — see the Partnership design doc's
   *  "The Ending." Stored as one field precisely because it's meant
   *  to be one considered sentence, not a rich-text block. Rendered
   *  as two visual lines, but it's one sentence, not two. */
  finalSentence: string;
}
