import type { Range } from './context';
import type { LJStateMachine } from './fsm';
import type { VCSimplificationResult } from './vc-implications';

// Type definitions used for LiquidJava diagnostics

export type SourcePosition = Range & {
    file: string | null;
}

export type PlacementInCode = {
    text: string;
    position: SourcePosition | null;
    // what the value is, in words, when the panel can say it, such as the value of a variable at the start of an iteration
    description?: string;
}

export type TranslationTable = Record<string, PlacementInCode>;

export type LJDiagnostic = LJError | LJWarning;

export type LJError = CustomError | IllegalConstructorTransitionError | 
    InvalidRefinementError | NotFoundError | RefinementError | StateConflictError | 
    StateRefinementError | SyntaxError | ArgumentMismatchError;

export type LJWarning = CustomWarning | ExternalClassNotFoundWarning | ExternalMethodNotFoundWarning | UnsatisfiableRefinementWarning;

// what a hint is about, as the verifier names it, e.g. 'call-sequence' for calls that bring the object to a state that allows the failing call
export type LJHintKind = 'general' | 'deciding-argument' | 'call-sequence' | 'available-calls' | 'unreachable-state'
    | 'path-dependent-state' | 'final-state' | 'reaching-calls' | 'loop-invariant';

export type LJHint = {
    kind: LJHintKind;
    message: string;
};

// a place in the source that a line of a diagnostic, a message note or a hint, names, such as `line 134`
export type LJSourceReference = {
    message: string;
    text: string;
    // where text starts in message
    start: number;
    position: SourcePosition;
};

type BaseDiagnostic = {
    title: string;
    message: string;
    hints: LJHint[];
    file: string;
    position: SourcePosition | null;
    // lines under the message that explain it, such as where a value comes from
    messageNotes: string[];
    // the places the message notes and the hints name
    references: LJSourceReference[];
}

export type CustomError = BaseDiagnostic & {
    category: 'error';
    type: 'custom-error';
}

export type IllegalConstructorTransitionError = BaseDiagnostic & {
    category: 'error';
    type: 'illegal-constructor-transition-error';
}

export type InvalidRefinementError = BaseDiagnostic & {
    category: 'error';
    type: 'invalid-refinement-error';
    refinement: string;
}

export type NotFoundError = BaseDiagnostic & {
    category: 'error';
    type: 'not-found-error';
    translationTable: TranslationTable;
    name: string;
    kind: string;
}

export type RefinementError = BaseDiagnostic & {
    category: 'error';
    type: 'refinement-error';
    translationTable: TranslationTable;
    expected: string;
    found: VCSimplificationResult;
    customMessage: string;
    counterexample: Counterexample;
    declarationPosition: SourcePosition | null;
    // where each part of the refinement is declared, the first being declarationPosition
    declarationPositions: SourcePosition[];
    // lines that explain the declaration, shown under its locations
    declarationNotes: string[];
    // the facts of found that LiquidJava inferred from loops
    inferredFacts: InferredFacts[];
}

// where in a loop facts inferred for a value hold: at the start of every iteration, where the body's continues join at
// its end, or after the loop
export type LoopPoint = 'iteration-start' | 'iteration-end' | 'after-loop';

// facts that LiquidJava inferred from a loop for a value, each a conjunct of the value's refinement in the original
// step of found
export type InferredFacts = {
    // the value, named as in found, e.g. i@46#1
    variable: string;
    facts: string[];
    loop: SourcePosition | null;
    point: LoopPoint;
}

export type Counterexample = {
    assignments: CounterexampleAssignment[];
}

export type CounterexampleAssignment = {
    variable: string;
    value: string;
}

export type StateConflictError = BaseDiagnostic & {
    category: 'error';
    type: 'state-conflict-error';
    translationTable: TranslationTable;
    state: string;
}

export type StateRefinementError = BaseDiagnostic & {
    category: 'error';
    type: 'state-refinement-error';
    translationTable: TranslationTable;
    expected: string;
    found: VCSimplificationResult;
    customMessage: string;
    declarationPosition: SourcePosition | null;
    // where each entry state that makes up expected is declared, the first being declarationPosition
    declarationPositions: SourcePosition[];
    // lines that explain the declaration, shown under its locations
    declarationNotes: string[];
    // one state machine per state set of the receiver's class
    stateMachines: LJStateMachine[];
}

export type ArgumentMismatchError = BaseDiagnostic & {
    category: 'error';
    type: 'argument-mismatch-error';
    refinement: string;
}

export type SyntaxError = BaseDiagnostic & {
    category: 'error';
    type: 'syntax-error';
    refinement: string;
}

export type CustomWarning = BaseDiagnostic & {
    category: 'warning';
    type: 'custom-warning';
}

export type ExternalClassNotFoundWarning = BaseDiagnostic & {
    category: 'warning';
    type: 'external-class-not-found-warning';
    className: string;
}

export type ExternalMethodNotFoundWarning = BaseDiagnostic & {
    category: 'warning';
    type: 'external-method-not-found-warning';
    signature: string;
    className: string;
    overloads: string[];
}

export type UnsatisfiableRefinementWarning = BaseDiagnostic & {
    category: 'warning';
    type: 'unsatisfiable-refinement-warning';
    refinement: string;
}

export type RefinementMismatchError = RefinementError | StateRefinementError;

export type DiagnosticRevealTarget = {
    file: string;
    position: SourcePosition;
}
