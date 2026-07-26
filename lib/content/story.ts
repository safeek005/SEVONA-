import { storyBeats } from "@/content/story";
import { StoryBeat } from "@/types";

export async function getStoryBeats(): Promise<StoryBeat[]> {
  return storyBeats;
}
