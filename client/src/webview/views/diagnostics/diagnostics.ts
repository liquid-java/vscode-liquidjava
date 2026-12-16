import { LJDiagnostic, LJError, LJWarning } from "../../../types/diagnostics";
import type { VCImplication, VCSimplificationResult } from "../../../types/vc-implications";
import { copyToClipboard } from "../../clipboard";
import { renderCodiconButton } from "../../icons";
import { getFileName } from "../../utils";
import { renderErrors } from "./errors";
import { NO_NAV_BADGES, renderMainHeader } from "../sections";
import { renderWarnings } from "./warnings";

export function renderDiagnosticsView(
    diagnostics: LJDiagnostic[],
    showAll: boolean,
    currentFile: string | undefined,
    badges = NO_NAV_BADGES,
): string {
    const fileDiagnostics = diagnostics.filter(diagnostic => diagnostic.file?.toLowerCase() === currentFile?.toLowerCase() || !diagnostic.file);
    const displayDiagnostics = showAll ? diagnostics : fileDiagnostics;
    const errors = displayDiagnostics.filter(d => d.category === 'error') as LJError[];
    const warnings = displayDiagnostics.filter(d => d.category === 'warning') as LJWarning[];
    const totalErrors = diagnostics.filter(d => d.category === 'error').length;
    const fileErrors = currentFile
        ? fileDiagnostics.filter(d => d.category === 'error').length
        : 0;
    const hasErrors = totalErrors > 0;
    const hiddenErrors = totalErrors - errors.length;
    const scopeSelector = !hasErrors ? '' : /*html*/`
        <div class="diagnostics-scopes">
            ${currentFile
                ? `${renderScopeButton('file', 'Current file', fileErrors, !showAll)}<span class="diagnostics-scope-divider"></span>${renderScopeButton('workspace', 'Workspace', totalErrors, showAll)}`
                : renderScopeButton('workspace', 'Workspace', totalErrors, showAll)}
        </div>
    `;
    
    return /*html*/`
        <div>
            ${renderMainHeader(hasErrors ? "" : "Passed Verification", 'diagnostics', badges)}
            ${scopeSelector}
            ${!hasErrors ? '<p class="info">No errors were found by the LiquidJava verifier.</p>' : ''}
            ${
                hasErrors || diagnostics.length === 0 ? '' : /*html*/`
                    <button id="show-all-button" class="underline-button">
                        ${showAll ? `Show file diagnostics` : `Show all diagnostics`}
                    </button>
                `
            }
            <div class="content">
                ${renderErrors(errors)}
                ${renderWarnings(warnings)}
                ${displayDiagnostics.length > 0 && hiddenErrors > 0 ? /*html*/`
                    <p class="more-indicator">(+${hiddenErrors} error${hiddenErrors !== 1 ? 's' : ''})</p>
                ` : ''}
            </div>
        </div>
    `;
}

function renderScopeButton(scope: 'file' | 'workspace', label: string, count: number, selected: boolean): string {
    return /*html*/`
        <button class="diagnostics-scope-button${selected ? ' selected' : ''}" data-diagnostics-scope="${scope}">
            <span class="diagnostics-scope-icon" aria-hidden="true">!</span>
            <span>${label}</span>
            <span class="diagnostics-scope-count">${count} error${count !== 1 ? 's' : ''}</span>
        </button>
    `;
}

// the errors of the current file, as counted by the Current file scope, or of the workspace without a current file
export function getCurrentFileErrorCount(diagnostics: LJDiagnostic[] | undefined, currentFile: string | undefined): number {
    const errors = (diagnostics ?? []).filter(d => d.category === 'error');
    return currentFile ? errors.filter(d => d.file?.toLowerCase() === currentFile.toLowerCase() || !d.file).length : errors.length;
}

export function getDisplayDiagnostics(diagnostics: LJDiagnostic[], showAll: boolean, currentFile: string | undefined): LJDiagnostic[] {
    if (showAll) return diagnostics;
    return diagnostics.filter(diagnostic => diagnostic.file?.toLowerCase() === currentFile?.toLowerCase() || !diagnostic.file);
}

export function renderCopyDiagnosticButton(indexType: 'error' | 'warning', index: number): string {
    return renderCodiconButton("copy", {
        className: "copy-diagnostic-btn",
        title: "Copy diagnostic",
        attributes: `data-${indexType}-index="${index}"`,
    });
}

export async function copyDiagnosticToClipboard(button: any, displayDiagnostics: LJDiagnostic[]) {
    const errorIndex = parseInt(button.getAttribute('data-error-index') || '-1', 10);
    const warningIndex = parseInt(button.getAttribute('data-warning-index') || '-1', 10);
    const diagnostic = errorIndex >= 0
        ? displayDiagnostics.filter(d => d.category === 'error')[errorIndex]
        : displayDiagnostics.filter(d => d.category === 'warning')[warningIndex];
    if (!diagnostic) return;

    const diagnosticText = formatDiagnosticForClipboard(diagnostic);
    await copyToClipboard(button, diagnosticText);
}

export function formatDiagnosticForClipboard(diagnostic: LJDiagnostic): string {
    const skippedFields = new Set(['category', 'type', 'translationTable', 'position', 'file', 'declarationPosition', 'declarationPositions', 'stateMachines', 'inferredFacts']);
    const lines: string[] = [];

    Object.entries(diagnostic).forEach(([key, value]) => {
        if (skippedFields.has(key)) return;

        const formattedValue = formatClipboardValue(value);
        if (!formattedValue) return;

        lines.push(`${formatClipboardLabel(key)}: ${formattedValue}`);
    });

    const location = formatDiagnosticLocation(diagnostic);
    if (location) lines.push(`Location: ${location}`);

    return lines.join('\n');
}

function formatClipboardLabel(key: string): string {
    return key
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/^./, char => char.toUpperCase());
}

function formatClipboardValue(value: unknown): string {
    if (value === null || value === undefined) return '';

    if (typeof value === 'string') return value.trim();
    if (typeof value === 'number' || typeof value === 'boolean') return String(value);

    if (Array.isArray(value)) {
        const values = value.map(formatClipboardValue).filter(Boolean);
        if (values.length === 0) return '';
        return values.some(v => v.includes('\n')) ? `\n${values.join('\n')}` : values.join(', ');
    }

    if (isVCSimplificationResult(value)) return formatVCImplication(value.implication);
    if (isVCImplication(value)) return formatVCImplication(value);

    return JSON.stringify(value);
}

function isVCSimplificationResult(value: unknown): value is VCSimplificationResult {
    return typeof value === 'object'
        && value !== null
        && 'implication' in value
        && 'origin' in value;
}

function isVCImplication(value: unknown): value is VCImplication {
    return typeof value === 'object'
        && value !== null
        && 'predicate' in value
        && 'next' in value;
}

function formatVCImplication(node: VCImplication | null): string {
    if (!node) return '';

    const binder = node.name !== null && node.type !== null ? `∀${node.name}:${node.type}, ` : '';
    const current = `${binder}${node.predicate}`;
    const next = formatVCImplication(node.next);
    return next ? `${current}\n=> ${next}` : current;
}

function formatDiagnosticLocation(diagnostic: LJDiagnostic): string {
    if (!diagnostic.file || !diagnostic.position) return '';

    return `${getFileName(diagnostic.file)}:${diagnostic.position.lineStart + 1}`;
}
