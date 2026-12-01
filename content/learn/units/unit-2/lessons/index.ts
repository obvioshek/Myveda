// Unit 2's guided lessons, one file per chapter, keyed by chapter slug. See
// content/learn/lesson-kit.ts for what a lesson is and the rules for writing one.

import organisationalBehaviour from "./organisational-behaviour";
import personalityPerceptionAndAttitude from "./personality-perception-and-attitude";
import valuesLearningAndMotivation from "./values-learning-and-motivation";
import groupBehaviourAndLeadership from "./group-behaviour-and-leadership";
import interpersonalBehaviour from "./interpersonal-behaviour";
import organisationalCultureAndClimate from "./organisational-culture-and-climate";
import workforceDiversity from "./workforce-diversity";
import emotionsAndStress from "./emotions-and-stress";
import organisationalJusticeAndWhistleblowing from "./organisational-justice-and-whistleblowing";
import type { Lesson } from "@/content/learn/lesson-kit";

const lessons: Record<string, Lesson[]> = {
  "organisational-behaviour": organisationalBehaviour,
  "personality-perception-and-attitude": personalityPerceptionAndAttitude,
  "values-learning-and-motivation": valuesLearningAndMotivation,
  "group-behaviour-and-leadership": groupBehaviourAndLeadership,
  "interpersonal-behaviour": interpersonalBehaviour,
  "organisational-culture-and-climate": organisationalCultureAndClimate,
  "workforce-diversity": workforceDiversity,
  "emotions-and-stress": emotionsAndStress,
  "organisational-justice-and-whistleblowing": organisationalJusticeAndWhistleblowing,
};

export default lessons;
