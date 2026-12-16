import type { LoopPoint, RefinementError, TranslationTable } from "../types/diagnostics";
import { withoutLineTag } from "./highlighting";

// what a value of a variable taken at a point of a loop is, given the loop's line
const VALUE_AT: Record<LoopPoint, (variable: string, line: number) => string> = {
    "iteration-start": (variable, line) => `the value of ${variable} at the start of an iteration of the loop at line ${line}`,
    "iteration-end": (variable, line) => `the value of ${variable} at the end of an iteration of the loop at line ${line}`,
    "after-loop": (variable, line) => `the value of ${variable} after the loop at line ${line}`,
};

// where facts inferred at a point of a loop hold, as the Inferred step of Found says it
export const HOLDS_AT: Record<LoopPoint, string> = {
    "iteration-start": "holds on every iteration",
    "iteration-end": "holds at the end of every iteration",
    "after-loop": "holds after the loop",
};

/**
 * The error with each value that facts were inferred for described in its translation table, so the panel explains
 * its name, such as i@46#1, and links it to the loop
 */
export function withLoopValues(error: RefinementError): RefinementError {
    const translationTable: TranslationTable = { ...error.translationTable };
    for (const inferred of error.inferredFacts ?? []) {
        if (!inferred.loop) continue;
        const line = inferred.loop.lineStart + 1;
        const variable = withoutLineTag(inferred.variable);
        translationTable[inferred.variable] = {
            text: translationTable[inferred.variable]?.text ?? "",
            position: inferred.loop,
            description: VALUE_AT[inferred.point](variable, line),
        };
    }
    return { ...error, translationTable };
}
