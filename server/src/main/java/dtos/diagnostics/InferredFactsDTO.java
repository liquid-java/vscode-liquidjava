package dtos.diagnostics;

import java.util.List;
import java.util.Locale;

import liquidjava.diagnostics.InferredFacts;
import liquidjava.rj_language.ast.formatter.DisplayNames;
import liquidjava.rj_language.ast.formatter.ExpressionFormatter;

/**
 * DTO for serializing the facts of Found that loop invariant inference gave a value, so clients can tell where they
 * come from
 *
 * @param variable the value, named as in the error, e.g. {@code i@46#1}
 * @param facts the facts, each a conjunct of the value's refinement in the original step of Found
 * @param loop the position of the loop
 * @param point where in the loop the value is taken: {@code iteration-start}, {@code iteration-end} (where the body's
 *              continues join) or {@code after-loop}
 */
public record InferredFactsDTO(String variable, List<String> facts, SourcePositionDTO loop, String point) {

    public static List<InferredFactsDTO> from(List<InferredFacts> inferred, DisplayNames names) {
        return inferred.stream().map(facts -> new InferredFactsDTO(
                names.get(facts.variable()),
                facts.facts().stream().map(fact -> ExpressionFormatter.format(fact, names)).toList(),
                SourcePositionDTO.from(facts.loop()),
                facts.point().name().toLowerCase(Locale.ROOT).replace('_', '-'))).toList();
    }
}
