package utils;

import static org.junit.jupiter.api.Assertions.*;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import java.util.function.UnaryOperator;
import java.util.stream.Stream;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import dtos.diagnostics.CounterexampleDTO.AssignmentDTO;
import dtos.diagnostics.HintDTO;
import dtos.diagnostics.InferredFactsDTO;
import dtos.diagnostics.LJDiagnosticDTO;
import dtos.diagnostics.SourcePositionDTO;
import dtos.diagnostics.SourceReferenceDTO;
import dtos.diagnostics.VCImplicationDTO;
import dtos.errors.*;
import dtos.warnings.*;
import liquidjava.api.CommandLineLauncher;
import liquidjava.diagnostics.Diagnostics;
import liquidjava.diagnostics.SourceReference;
import liquidjava.diagnostics.TranslationTable;
import liquidjava.diagnostics.errors.*;
import liquidjava.diagnostics.hints.Hint;
import liquidjava.diagnostics.warnings.*;
import liquidjava.processor.VCImplication;
import liquidjava.processor.context.PlacementInCode;
import liquidjava.rj_language.Predicate;
import liquidjava.rj_language.ast.LiteralBoolean;
import liquidjava.rj_language.opt.VCSimplificationResult;
import spoon.Launcher;
import spoon.reflect.cu.SourcePosition;
import spoon.reflect.declaration.CtField;

class DiagnosticConverterTest {
    @TempDir
    Path workspace;

    private CtField<?> field;
    private SourcePosition position;

    @BeforeEach
    void createSourcePosition() throws Exception {
        Path file = workspace.resolve("Example.java");
        Files.writeString(file, "class Example {\n    int value = 0;\n}\n");
        Launcher launcher = new Launcher();
        launcher.getEnvironment().setNoClasspath(true);
        launcher.addInputResource(file.toString());
        launcher.buildModel();
        field = launcher.getFactory().Class().get("Example").getField("value");
        position = field.getPosition();
    }

    @Test
    void preservesCommonDiagnosticFields() throws Exception {
        CustomError error = new CustomError("verification failed", position);
        error.addHint(Hint.general("check the refinement"));
        LJDiagnosticDTO dto = (LJDiagnosticDTO) DiagnosticConverter.convertToDTO(error);
        assertEquals("error", dto.category);
        assertEquals("custom-error", dto.type);
        assertEquals("Error", dto.title);
        assertEquals("verification failed", dto.message);
        assertEquals(List.of(new HintDTO("general", "check the refinement")), dto.hints);
        assertEquals(workspace.resolve("Example.java").toRealPath().toString(), dto.file);
        assertEquals(new SourcePositionDTO(dto.file, 1, 8, 1, 18), dto.position);
    }

    @Test
    void sendsTheMessageNotesWithThePlacesTheyNameFromLineZero() {
        CustomError error = new CustomError("verification failed", position);
        error.addMessageNote(SourceReference.of("Origin: line 2, `value`", "line 2", 8, position));
        LJDiagnosticDTO dto = (LJDiagnosticDTO) DiagnosticConverter.convertToDTO(error);
        assertEquals(List.of("Origin: line 2, `value`"), dto.messageNotes);
        assertEquals(List.of(new SourceReferenceDTO("Origin: line 2, `value`", "line 2", 8,
                new SourcePositionDTO(dto.file, 1, 8, 1, 8))), dto.references);
    }

    @Test
    void keepsEachHintWithItsKind() {
        CustomError error = new CustomError("verification failed", position);
        error.addHint(new Hint(Hint.Kind.CALL_SEQUENCE, "Call f.open() before this call to move f from created to open"));
        error.addHint(new Hint(Hint.Kind.CALL_SEQUENCE, "Call f.reopen() before this call to move f from created to open"));
        error.addHint(new Hint(Hint.Kind.AVAILABLE_CALLS, "In state created, f can call: open(), reopen()"));
        LJDiagnosticDTO dto = (LJDiagnosticDTO) DiagnosticConverter.convertToDTO(error);
        assertEquals(List.of(
                new HintDTO("call-sequence", "Call f.open() before this call to move f from created to open"),
                new HintDTO("call-sequence", "Call f.reopen() before this call to move f from created to open"),
                new HintDTO("available-calls", "In state created, f can call: open(), reopen()")), dto.hints);
    }

    @Test
    void convertsIllegalConstructorTransitionToAnError() {
        LJDiagnosticDTO dto = (LJDiagnosticDTO) DiagnosticConverter.convertToDTO(
                new IllegalConstructorTransitionError(position));
        assertEquals("error", dto.category);
        assertEquals("illegal-constructor-transition-error", dto.type);
    }

    @Test
    void convertsCustomWarningWithoutTreatingItAsAnError() {
        LJDiagnosticDTO dto = (LJDiagnosticDTO) DiagnosticConverter.convertToDTO(new CustomWarning("custom warning"));
        assertEquals("warning", dto.category);
        assertEquals("custom-warning", dto.type);
        assertEquals("custom warning", dto.message);
    }

    @Test
    void preservesErrorSpecificDetails() {
        SyntaxErrorDTO syntax = (SyntaxErrorDTO) DiagnosticConverter.convertToDTO(new SyntaxError("invalid syntax", "_ >"));
        assertEquals("error", syntax.category);
        assertEquals("syntax-error", syntax.type);
        assertEquals("_ >", syntax.refinement);
        assertNull(syntax.file);
        assertNull(syntax.position);
        assertTrue(syntax.translationTable.isEmpty());

        InvalidRefinementErrorDTO invalid = (InvalidRefinementErrorDTO) DiagnosticConverter.convertToDTO(
                new InvalidRefinementError(position, "not boolean", "42"));
        assertEquals("error", invalid.category);
        assertEquals("invalid-refinement-error", invalid.type);
        assertEquals("42", invalid.refinement);

        NotFoundErrorDTO missing = (NotFoundErrorDTO) DiagnosticConverter.convertToDTO(
                new NotFoundError(position, "missing", NotFoundError.Kind.GHOST, List.of()));
        assertEquals("error", missing.category);
        assertEquals("not-found-error", missing.type);
        assertEquals("missing", missing.name);
        assertEquals("Ghost", missing.kind);

        StateConflictErrorDTO conflict = (StateConflictErrorDTO) DiagnosticConverter.convertToDTO(
                new StateConflictError(position, new LiteralBoolean(false), null));
        assertEquals("error", conflict.category);
        assertEquals("state-conflict-error", conflict.type);
        assertEquals("false", conflict.state);
    }

    @Test
    void preservesWarningSpecificDetailsAndOverloadHint() {
        ExternalClassNotFoundWarningDTO missingClass = (ExternalClassNotFoundWarningDTO) DiagnosticConverter.convertToDTO(
                new ExternalClassNotFoundWarning(position, "missing class", "example.External"));
        assertEquals("warning", missingClass.category);
        assertEquals("external-class-not-found-warning", missingClass.type);
        assertEquals("example.External", missingClass.className);

        ExternalMethodNotFoundWarningDTO missingMethod = (ExternalMethodNotFoundWarningDTO) DiagnosticConverter.convertToDTO(
                new ExternalMethodNotFoundWarning(position, "missing method", "run()", "example.External",
                        new String[] { "run(int)", "run(String)" }));
        assertEquals("warning", missingMethod.category);
        assertEquals("external-method-not-found-warning", missingMethod.type);
        assertEquals("run()", missingMethod.signature);
        assertEquals("example.External", missingMethod.className);
        assertArrayEquals(new String[] { "run(int)", "run(String)" }, missingMethod.overloads);
        assertEquals(List.of(new HintDTO("general", "Available overloads:\n  run(int)\n  run(String)")), missingMethod.hints);

        UnsatisfiableRefinementWarningDTO unsatisfiable = (UnsatisfiableRefinementWarningDTO) DiagnosticConverter.convertToDTO(
                new UnsatisfiableRefinementWarning(position, "_ > 0 && _ < 0"));
        assertEquals("warning", unsatisfiable.category);
        assertEquals("unsatisfiable-refinement-warning", unsatisfiable.type);
        assertEquals("_ > 0 && _ < 0", unsatisfiable.refinement);
    }

    @Test
    void preservesRefinementDetailsAndSimplificationHistory() {
        VCSimplificationResult origin = new VCSimplificationResult(new VCImplication(new Predicate()));
        VCSimplificationResult found = new VCSimplificationResult(
                new VCImplication(new Predicate(new LiteralBoolean(false))), origin, "constant folding");
        RefinementErrorDTO dto = (RefinementErrorDTO) DiagnosticConverter.convertToDTO(
                new RefinementError(position, position, new Predicate(), found, null, null, "expected true",
                        List.of()));
        assertEquals("error", dto.category);
        assertEquals("refinement-error", dto.type);
        assertEquals("true", dto.expected);
        assertEquals("expected true", dto.customMessage);
        assertEquals(dto.position, dto.declarationPosition);
        assertEquals(List.of(dto.position), dto.declarationPositions);
        assertEquals("false", dto.found.implication().predicate());
        assertEquals("constant folding", dto.found.simplification());
        assertEquals("true", dto.found.origin().implication().predicate());
        assertNull(dto.found.origin().origin());
        assertNull(dto.found.origin().simplification());
        assertTrue(dto.counterexample.assignments().isEmpty());
    }

    @Test
    void preservesStateRefinementDetailsWithoutDeclarationFile() {
        StateRefinementErrorDTO dto = (StateRefinementErrorDTO) DiagnosticConverter.convertToDTO(
                new StateRefinementError(position, List.of(), new Predicate(new LiteralBoolean(false)),
                        new VCSimplificationResult(new VCImplication(new Predicate())), null, "expected closed",
                        List.of(), null, null, UnaryOperator.identity(),
                        List.of("where closed(this) means doorState(this) == closed")));
        assertEquals("error", dto.category);
        assertEquals("state-refinement-error", dto.type);
        assertEquals("false", dto.expected);
        assertEquals("true", dto.found.implication().predicate());
        assertEquals("expected closed", dto.customMessage);
        assertNull(dto.declarationPosition);
        assertEquals(List.of(), dto.declarationPositions);
        assertEquals(List.of("where closed(this) means doorState(this) == closed"), dto.declarationNotes);
        assertEquals(List.of(), dto.stateMachines);
    }

    @Test
    void namesTheVariablesOfEveryPartOfAnErrorAsItsMessageDoes() {
        String file = Path.of("src", "test", "resources", "names", "Negate.java").toAbsolutePath().toString();
        CommandLineLauncher.launch(file);
        RefinementErrorDTO dto = (RefinementErrorDTO) DiagnosticConverter
                .convertToDTO(Diagnostics.getInstance().getErrors().iterator().next());
        assertEquals("found `b@7 == 8 && b@7 > 0 && b == -b@7` but expected `b > 0`", dto.message);
        VCImplicationDTO original = dto.found.origin().implication();
        assertEquals(List.of("∀b@6 b@6 == 8", "∀b@7 b@7 == b@6 && b@7 > 0", "∀b b == -b@7"),
                Stream.iterate(original, Objects::nonNull, VCImplicationDTO::next)
                        .map(step -> "∀" + step.name() + " " + step.predicate()).toList());
        assertEquals("b > 0", dto.expected);
        assertEquals(Set.of("b@6", "b@7", "b"), dto.translationTable.keySet());
        assertEquals(List.of("b"), dto.counterexample.assignments().stream().map(AssignmentDTO::variable).toList());
    }

    @Test
    void sendsTheFactsInferredFromALoopWithTheNamesOfFound() {
        String file = Path.of("src", "test", "resources", "loops", "Countdown.java").toAbsolutePath().toString();
        CommandLineLauncher.launch(file);
        RefinementErrorDTO dto = (RefinementErrorDTO) DiagnosticConverter
                .convertToDTO(Diagnostics.getInstance().getErrors().iterator().next());
        assertEquals(List.of(new InferredFactsDTO("left@8#1", List.of("left@8#1 <= left@7"),
                new SourcePositionDTO(file, 7, 8, 10, 9), "iteration-start")), dto.inferredFacts);
    }

    @Test
    void convertsTranslationTablePlacementsWithNamesAsInCode() {
        TranslationTable table = new TranslationTable();
        table.put("#value_12", PlacementInCode.createPlacement(field));
        ArgumentMismatchErrorDTO dto = (ArgumentMismatchErrorDTO) DiagnosticConverter.convertToDTO(
                new ArgumentMismatchError("wrong arguments", position, table));
        assertEquals("error", dto.category);
        assertEquals("argument-mismatch-error", dto.type);
        assertEquals(1, dto.translationTable.size());
        assertFalse(dto.translationTable.containsKey("#value_12"));
        assertEquals("int value = 0;", dto.translationTable.get("value").text());
        assertEquals(dto.position, dto.translationTable.get("value").position());
    }
}
