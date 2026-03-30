import type { Question, Topic } from "./math-questions";

export interface CoachVisual {
  title: string;
  caption: string;
  lines: string[];
}

export interface CoachExplanation {
  statusTitle: string;
  celebrationLine: string;
  whyRight: string;
  whyWrong: string;
  coachTalk: string;
  nextTimeTip: string;
  stepByStep: string[];
  visual: CoachVisual;
}

const TOPIC_COACH_STYLE: Record<Topic, string> = {
  "number-theory": "Look for a rule, a pattern, or a neat shortcut hiding in the numbers.",
  fractions: "Keep track of the whole, the parts, and whether you should multiply, divide, or compare.",
  geometry: "Picture the shape carefully and match it to the right formula or angle fact.",
  patterns: "Watch how the numbers change from step to step before doing big calculations.",
  counting: "Count in an organized way so you do not miss cases or count the same case twice.",
  strategies: "Choose a smart attack plan before you calculate anything.",
};

function clean(text: string): string {
  return text.replace(/\s*✅/g, "").replace(/\s+/g, " ").trim();
}

function answerLabel(question: Question, index: number | null) {
  if (index === null || index === undefined) return "no answer";
  return `${["A", "B", "C", "D"][index]}. ${question.choices[index]}`;
}

function buildSteps(question: Question): string[] {
  const explanation = clean(question.explanation);
  const hint = clean(question.hint);

  return [
    "First, slow down and notice what the problem is really asking.",
    `Next, use this clue: ${hint}`,
    `Then finish the math carefully: ${explanation}`,
  ];
}

function buildFallbackVisual(question: Question): CoachVisual {
  if (question.topic === "counting") {
    return {
      title: "Make a list",
      caption: "Write cases in order so your brain can see them.",
      lines: ["1. Start with the first case", "2. Add the next case", "3. Check that none are repeated"],
    };
  }

  if (question.topic === "patterns") {
    return {
      title: "Pattern table",
      caption: "Small tables help you spot what changes each step.",
      lines: ["step | value", "1    | look", "2    | compare", "3    | predict"],
    };
  }

  if (question.topic === "geometry") {
    return {
      title: "Area model",
      caption: "Draw the shape, label what you know, then use the matching rule.",
      lines: ["shape -> label sides", "find rule -> plug in", "check units at the end"],
    };
  }

  return {
    title: "Think in steps",
    caption: "When the problem feels big, break it into one small move at a time.",
    lines: ["notice the clue", "pick the rule", "do the math", "check the answer"],
  };
}

function buildNumberTheoryVisual(question: Question): CoachVisual {
  switch (question.id) {
    case 1:
      return {
        title: "Factor list",
        caption: "List the factors of both numbers and circle the biggest shared one.",
        lines: ["12 -> 1, 2, 3, 4, 6, 12", "18 -> 1, 2, 3, 6, 9, 18", "shared -> 1, 2, 3, 6", "biggest -> 6"],
      };
    case 2:
      return {
        title: "Factor list",
        caption: "A factor is a number that divides evenly.",
        lines: ["16 -> 1, 2, 4, 8, 16", "count them -> 5"],
      };
    case 26:
    case 102:
      return {
        title: "Digit-sum rule",
        caption: "For divisibility by 3 or 9, add the digits first.",
        lines: ["2 + 7 + 8 + 1 = 18", "18 is a multiple of 9", "so 2781 is divisible by 9"],
      };
    case 100:
      return {
        title: "Prime check list",
        caption: "Try small divisors first.",
        lines: ["61 is not even", "6 + 1 = 7, so not divisible by 3", "does not end in 0 or 5", "7 does not divide it", "so 61 is prime"],
      };
    case 110:
      return {
        title: "Multiple list",
        caption: "The first shared multiple is the least common multiple.",
        lines: ["multiples of 6 -> 6, 12, 18, 24, 30", "multiples of 10 -> 10, 20, 30", "first match -> 30"],
      };
    default:
      return {
        title: "Rule chart",
        caption: "Number theory often starts with a quick rule or a short factor list.",
        lines: ["factors", "multiples", "digit sums", "prime check"],
      };
  }
}

function buildFractionsVisual(question: Question): CoachVisual {
  switch (question.id) {
    case 6:
      return {
        title: "Parts of a whole",
        caption: "Cut both fractions into twelfths so the pieces match.",
        lines: ["3/4 = 9/12", "1/6 = 2/12", "9/12 + 2/12 = 11/12"],
      };
    case 7:
      return {
        title: "Simplify both parts",
        caption: "Divide the top and bottom by the same number.",
        lines: ["48/72", "divide by 24", "2/3"],
      };
    case 32:
      return {
        title: "Area model",
        caption: "Think of a rectangle shaded in two directions.",
        lines: ["shade 2 of 3 columns", "shade 3 of 4 rows", "overlap = 6 of 12 small boxes", "6/12 = 1/2"],
      };
    case 175:
      return {
        title: "Parts of a set",
        caption: "Find one part first, then count five of those parts.",
        lines: ["96 split into 8 equal groups -> 12", "5 groups -> 12 + 12 + 12 + 12 + 12", "answer -> 60"],
      };
    case 176:
      return {
        title: "Decimal to fraction",
        caption: "Read the decimal as thousandths, then simplify.",
        lines: ["0.375 = 375/1000", "divide by 125", "3/8"],
      };
    case 181:
      return {
        title: "Number line",
        caption: "Turn each fraction into a decimal and place it left to right.",
        lines: ["3/5 = 0.60", "5/8 = 0.625", "2/3 is about 0.667", "0.60 < 0.625 < 0.667"],
      };
    default:
      return {
        title: "Fraction picture",
        caption: "Fractions get easier when the pieces all mean the same-size part.",
        lines: ["same whole", "same-size pieces", "compare or combine", "simplify at the end"],
      };
  }
}

function buildVisual(question: Question): CoachVisual {
  if (question.topic === "number-theory") return buildNumberTheoryVisual(question);
  if (question.topic === "fractions") return buildFractionsVisual(question);
  return buildFallbackVisual(question);
}

export function buildCoachExplanation(question: Question, userAnswer: number | null): CoachExplanation {
  const correctAnswer = answerLabel(question, question.correct);
  const pickedAnswer = answerLabel(question, userAnswer);
  const solvedText = clean(question.explanation);
  const hintText = clean(question.hint);
  const correct = userAnswer === question.correct;
  const timedOut = userAnswer === null;

  let statusTitle = "Let's solve it together";
  let celebrationLine = "This one is a puzzle, and puzzles get easier when you break them into steps.";

  if (correct) {
    statusTitle = "You got it right";
    celebrationLine = "Nice job. You picked the answer that matches the math.";
  } else if (timedOut) {
    statusTitle = "Time ran out, but we can still learn it";
    celebrationLine = "That is okay. The important part is understanding the path to the answer.";
  } else {
    statusTitle = "This one went wrong, so let's fix the thinking";
    celebrationLine = "Missing a question is useful when we can see exactly what trick or step got missed.";
  }

  return {
    statusTitle,
    celebrationLine,
    whyRight: `${correctAnswer} is the best answer because ${solvedText.charAt(0).toLowerCase()}${solvedText.slice(1)}`,
    whyWrong: timedOut
      ? "You did not lock in an answer, so the job now is to understand the clue that decides the problem."
      : correct
      ? `The other choices do not fit the math all the way through. Only ${correctAnswer} keeps working when you check every step.`
      : `You picked ${pickedAnswer}, but that choice does not match the full reasoning. A common mistake here is rushing before checking the key idea or rule.`,
    coachTalk: `Math Coach: ${TOPIC_COACH_STYLE[question.topic]} In this problem, the biggest clue is "${hintText}".`,
    nextTimeTip: `Next time, ask yourself, "What is the smartest first move?" Then use this hint: ${hintText}`,
    stepByStep: buildSteps(question),
    visual: buildVisual(question),
  };
}
