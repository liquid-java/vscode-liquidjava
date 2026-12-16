
/**
 * Generates the CSS styles for the webview
 * @returns CSS string
 */
export function getStyles(): string {
    return /*css*/`
        html,
        body {
            width: 100%;
            height: 100%;
            margin: 0;
            box-sizing: border-box;
            scrollbar-gutter: stable both-edges;
        }
        #root {
            width: 100%;
            min-height: 100%;
            margin: 0;
            box-sizing: border-box;
        }
        *,
        *::before,
        *::after {
            box-sizing: inherit;
        }
        body {
            height: 100%;
            padding: 1rem;
            font-family: var(--vscode-font-family);
            overflow-x: hidden;
            overflow-y: auto;
            --lj-token-keyword: var(--vscode-symbolIcon-keywordForeground, var(--vscode-editor-foreground));
            --lj-token-control: var(--vscode-debugTokenExpression-name, var(--vscode-symbolIcon-keywordForeground, var(--vscode-editor-foreground)));
            --lj-token-function: var(--vscode-symbolIcon-functionForeground, var(--vscode-editor-foreground));
            --lj-token-operator: var(--vscode-editor-foreground);
            --lj-token-type: var(--vscode-symbolIcon-classForeground, var(--vscode-editor-foreground));
            --lj-token-string: var(--vscode-debugTokenExpression-string, var(--vscode-editor-foreground));
            --lj-token-number: var(--vscode-debugTokenExpression-number, var(--vscode-editor-foreground));
            --lj-token-boolean: var(--vscode-debugTokenExpression-boolean, var(--vscode-symbolIcon-booleanForeground, var(--vscode-editor-foreground)));
            --lj-token-identifier: var(--vscode-debugTokenExpression-name, var(--vscode-editor-foreground));
            --lj-token-punctuation: var(--vscode-editor-foreground);
            --lj-state-cond-pre: var(--lj-token-identifier);
            --lj-state-cond-post: var(--lj-token-type);
            --lj-state-valid: var(--vscode-testing-iconPassed, var(--vscode-charts-green, #388a34));
            --lj-state-invalid: var(--vscode-errorForeground);
            --lj-state-accepted: var(--vscode-editorWarning-foreground, #cca700);
            --lj-dimmed-opacity: 0.25;
        }
        body.vscode-light {
            /* dark text faded on white is barely readable, so light themes fade it less */
            --lj-dimmed-opacity: 0.5;
            /* the light warning colour is too faint for a thin dashed outline on white */
            --lj-state-accepted: color-mix(in srgb, var(--vscode-editorWarning-foreground, #bf8803) 75%, black);
            --lj-token-keyword: #0000FF;
            --lj-token-function: #795E26;
            --lj-token-operator: #000000;
            --lj-token-type: #267F99;
            --lj-token-string: #A31515;
            --lj-token-number: #098658;
            --lj-token-boolean: #0000FF;
            --lj-token-identifier: #001080;
            --lj-token-punctuation: #000000;
        }
        body.vscode-dark {
            --lj-token-keyword: #569CD6;
            --lj-token-function: #DCDCAA;
            --lj-token-operator: #D4D4D4;
            --lj-token-type: #4EC9B0;
            --lj-token-string: #CE9178;
            --lj-token-number: #B5CEA8;
            --lj-token-boolean: #569CD6;
            --lj-token-identifier: #9CDCFE;
            --lj-token-punctuation: #D4D4D4;
        }
        body.vscode-high-contrast,
        body.vscode-high-contrast-light {
            --lj-token-keyword: var(--vscode-editor-foreground);
            --lj-token-function: var(--vscode-textLink-foreground);
            --lj-token-operator: var(--vscode-editor-foreground);
            --lj-token-type: var(--vscode-textLink-foreground);
            --lj-token-string: var(--vscode-editor-foreground);
            --lj-token-number: var(--vscode-editor-foreground);
            --lj-token-boolean: var(--vscode-editor-foreground);
            --lj-token-identifier: var(--vscode-editor-foreground);
            --lj-token-punctuation: var(--vscode-editor-foreground);
        }
        h2 {
            font-weight: bold;
            margin: 0;
        }
        p {
            word-wrap: break-word;
            overflow-wrap: break-word;
            margin: 0.5rem 0;
        }
        pre {
            word-wrap: break-word;
            overflow-wrap: break-word;
            white-space: pre-wrap;
            margin: 0.5rem 0;
            padding: 0.5rem;
            background-color: var(--vscode-editor-background);
            border-radius: 4px;
            overflow-x: auto;
        }
        strong {
            display: inline;
            margin-bottom: 0.5rem;
        }
        nav ul {
            display: flex;
            gap: 1rem;
            padding: 0;
            margin: 0;
            justify-content: center;
        }
        nav ul li {
            padding-right: 1rem;
            border-right: 1px solid var(--vscode-panel-border);
        }
        nav ul li:last-child {
            border-right: none;
        }
        nav {
            padding-bottom: 1.5rem;
        }
        nav button {
            color: var(--vscode-foreground);
            background: none;
            border: none;
            text-decoration: none;
            cursor: pointer;
            padding: 0;
            opacity: 0.8;
            text-transform: uppercase;
            font-size: 11px;
        }
        nav .selected {
            opacity: 1;
            text-decoration: underline;
            text-decoration-color: var(--vscode-activityBar-activeBorder);
            text-underline-offset: 6px;
            text-decoration-thickness: 1px;
        }
        nav button:hover {
            opacity: 1;
            background: none;
        }
        .nav-badge {
            display: inline-block;
            min-width: 1rem;
            margin-left: 0.2rem;
            padding: 0 0.25rem;
            box-sizing: border-box;
            border-radius: 0.5rem;
            font-size: 10px;
            font-weight: 600;
            line-height: 1rem;
            text-align: center;
        }
        .nav-badge-error {
            color: var(--vscode-editor-background);
            background: var(--vscode-errorForeground);
        }
        /* Verification already counts these errors in red */
        .nav-badge-state-error {
            color: var(--vscode-badge-foreground);
            background: var(--vscode-badge-background);
        }
        .container {
            margin: 0;
            padding: 0.5rem;
            background-color: var(--vscode-editor-background);
            border-radius: 4px;
            overflow-x: auto;
            font-family: var(--vscode-editor-font-family);
            font-size: var(--vscode-editor-font-size);
            max-width: 100%;
            line-height: 1.6;
            position: relative;
        }
        ul {
            list-style-type: none;
            padding: 0;
            margin: 0;
        }
        .diagnostic-header {
            margin: 1rem 0;
        }
        .diagnostic-item {
            background-color: var(--vscode-textCodeBlock-background);
            padding: 0.5rem 1rem;
            margin-bottom: 1rem;
            border-radius: 4px;
            position: relative;
        }
        .codicon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 1em;
            height: 1em;
            font-size: 1rem;
            line-height: 1;
            pointer-events: none;
        }
        .diagnostic-title-row {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.25rem 0.75rem;
        }
        .diagnostic-title-row h3 {
            min-width: 0;
        }
        .diagnostic-actions {
            display: flex;
            align-items: center;
            gap: 0.25rem;
            margin-left: auto;
        }
        .hint-summary, .fold-summary {
            font-weight: bold;
            cursor: pointer;
        }
        .hint-section[open] .hint-summary, .fold-section[open] .fold-summary {
            margin-bottom: 0.25rem;
        }
        .fold-body .message-note {
            margin: 0;
        }
        .hint-body {
            padding: 0.5rem;
            background-color: var(--vscode-editor-background);
            border-radius: 4px;
        }
        /* code that a message marks with backticks, as VS Code renders inline code in a markdown hover */
        .lj-code {
            padding: 0 0.1em;
            border-radius: 3px;
            font-family: var(--vscode-editor-font-family, monospace);
            font-size: var(--vscode-editor-font-size, inherit);
            background-color: var(--vscode-textCodeBlock-background);
            overflow-wrap: break-word;
        }
        .message-note {
            margin: 0 0 0.25rem;
        }
        .hint-message {
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }
        /* the declaration a loop invariant hint suggests, on a line of its own */
        .hint-message-loop-invariant .lj-code:last-child {
            display: table;
            margin-top: 0.25rem;
        }
        .hint-options-title {
            margin: 0 0 0.25rem;
        }
        .hint-options ul {
            margin: 0;
            padding-left: 1.25rem;
            list-style: disc;
        }
        .hint-options li {
            display: list-item;
        }
        .hint-options li + li {
            margin-top: 0.4rem;
        }
        .hint-body > * + * {
            margin-top: 0.5rem;
            padding-top: 0.5rem;
            border-top: 1px solid var(--vscode-panel-border, transparent);
        }
        .copy-diagnostic-btn,
        .diagnostic-context-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 1.75rem;
            height: 1.75rem;
            padding: 0;
            color: var(--vscode-foreground);
            background: transparent;
            border: 1px solid transparent;
            border-radius: 4px;
            transition: background-color 0.16s ease, border-color 0.16s ease, opacity 0.16s ease, transform 0.16s ease;
        }
        .icon-button.icon-button-badged {
            position: relative;
        }
        .icon-button-badge {
            position: absolute;
            top: -0.25rem;
            right: -0.25rem;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 0.75rem;
            height: 0.75rem;
            color: var(--vscode-editor-background);
            background: var(--vscode-errorForeground);
            border: 1px solid var(--vscode-editor-background);
            border-radius: 50%;
            font-size: 0.6rem;
            font-weight: bold;
            line-height: 1;
            pointer-events: none;
        }
        .copy-diagnostic-btn:hover,
        .diagnostic-context-btn:hover {
            background: var(--vscode-editor-background);
            border-color: var(--vscode-widget-border);
            opacity: 1;
        }
        .copy-diagnostic-btn:disabled,
        .diagnostic-context-btn:disabled {
            opacity: 0.8;
            cursor: default;
        }
        .diagnostic-state-machine-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            padding: 0.15rem 0.5rem;
            color: var(--vscode-button-secondaryForeground);
            background-color: var(--vscode-button-secondaryBackground);
            font-size: 0.85rem;
        }
        .diagnostic-state-machine-btn:hover {
            background-color: var(--vscode-button-secondaryHoverBackground);
        }
        .icon-button-pop {
            animation: icon-button-pop 0.28s ease-out;
        }
        @keyframes icon-button-pop {
            0% {
                transform: scale(0.96);
            }
            55% {
                transform: scale(1.05);
            }
            100% {
                transform: scale(1);
            }
        }
        .diagnostic-item.revealed {
            outline: 2px solid var(--vscode-focusBorder);
            animation: diagnostic-reveal-flash 1.8s ease-out;
        }
        @keyframes diagnostic-reveal-flash {
            0% {
                box-shadow: 0 0 0 0 var(--vscode-focusBorder);
                transform: translateX(0);
            }
            12% {
                box-shadow: 0 0 0 3px var(--vscode-focusBorder);
                transform: translateX(3px);
            }
            24% {
                transform: translateX(0);
            }
            55% {
                box-shadow: 0 0 0 2px var(--vscode-focusBorder);
            }
            100% {
                box-shadow: 0 0 0 0 transparent;
                transform: translateX(0);
            }
        }
        .error-item {
            border-left: 4px solid var(--vscode-editorError-foreground);
        }
        .warning-item {
            border-left: 4px solid var(--vscode-editorWarning-foreground);
        }
        .section {
            margin-bottom: 1rem;
        }
        .section:last-child {
            margin-bottom: 0;
        }
        .link {
            color: var(--vscode-textLink-foreground);
            text-decoration: none;
            cursor: pointer;
            word-break: break-word;
            display: inline-block;
            max-width: 100%;
        }
        .link:hover {
            text-decoration: underline;
        }
        .location-note {
            display: block;
            padding-left: 2ch;
            text-indent: -2ch;
            color: var(--vscode-descriptionForeground);
        }
        /* the line a variable's value comes from, when the error has several values of it */
        .lj-line-tag {
            font-size: 0.75em;
            color: var(--vscode-descriptionForeground);
            cursor: help;
        }
        /* a name the panel explains on hover, such as one LiquidJava gives a value of the code */
        .lj-generated-name {
            text-decoration: underline dotted var(--vscode-descriptionForeground);
            text-underline-offset: 2px;
            cursor: help;
        }
        .lj-generated-name.location-link {
            cursor: pointer;
        }
        .lj-generated-name.location-link:hover {
            text-decoration-style: solid;
        }
        .lj-expression,
        .lj-expression-code {
            font-family: var(--vscode-editor-font-family);
            font-size: var(--vscode-editor-font-size);
            white-space: pre-wrap;
        }
        .lj-expression-block {
            font-family: var(--vscode-editor-font-family);
            font-size: var(--vscode-editor-font-size);
        }
        .lj-expression-block code,
        code.lj-expression-code {
            background: transparent !important;
            background-color: transparent !important;
        }
        .lj-line {
            display: block;
            padding-left: 2ch;
            text-indent: -2ch;
        }
        .lj-line-branch {
            padding-left: 4ch;
        }
        .lj-token-keyword {
            color: var(--lj-token-keyword);
        }
        .lj-token-function {
            color: var(--lj-token-function);
        }
        .lj-token-operator {
            color: var(--lj-token-operator);
        }
        .lj-token-type {
            color: var(--lj-token-type);
        }
        .lj-token-string {
            color: var(--lj-token-string);
        }
        .lj-token-number {
            color: var(--lj-token-number);
        }
        .lj-token-boolean {
            color: var(--lj-token-boolean);
        }
        .lj-token-identifier {
            color: var(--lj-token-identifier);
        }
        .lj-token-punctuation {
            color: var(--lj-token-punctuation);
            opacity: 0.8;
        }
        .clickable {
            cursor: pointer;
            text-decoration: underline;
            text-decoration-style: dotted;
        }
        .clickable:hover {
            font-weight: bold;
        }
        .vc-container {
            display: flex;
            flex-direction: column;
            gap: 0.375rem;
            margin: 0.5rem 0;
        }
        .vc-step-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            min-width: 0;
            padding-bottom: 0.25rem;
            border-bottom: 1px solid var(--vscode-widget-border, var(--vscode-panel-border));
            font-family: var(--vscode-font-family);
            font-size: 0.8rem;
            line-height: 1.25rem;
        }
        .vc-step-name {
            min-width: 0;
            overflow: hidden;
            color: var(--vscode-descriptionForeground);
            font-weight: 600;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .vc-step-navigation {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            flex-shrink: 0;
        }
        .vc-step-position {
            min-width: 2.5rem;
            color: var(--vscode-descriptionForeground);
            font-variant-numeric: tabular-nums;
            text-align: right;
        }
        .vc-chain {
            display: grid;
            grid-template-columns: fit-content(40%) minmax(0, 1fr);
            row-gap: 0.25rem;
            width: 100%;
            min-width: 0;
        }
        .counterexample-container .vc-chain {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
        }
        .counterexample-line {
            overflow-wrap: break-word;
        }
        .vc-line {
            display: contents;
        }
        .vc-binder-cell,
        .vc-predicate-cell {
            min-width: 0;
            padding: 0.0625rem 0.25rem;
            overflow-wrap: break-word;
        }
        .vc-binder-cell {
            min-height: 1.2em;
            padding-right: 0.75rem;
            color: var(--vscode-descriptionForeground);
            white-space: normal;
        }
        .vc-predicate-cell {
            color: var(--vscode-editor-foreground);
        }
        /* a narrow panel puts each binder above its predicate, so that the predicate gets the whole width */
        @media (max-width: 420px) {
            .diagnostic-item {
                padding-inline: 0.5rem;
            }
            .vc-container {
                padding-inline: 0.25rem;
            }
            .vc-chain {
                grid-template-columns: minmax(0, 1fr);
                line-height: 1.4;
            }
            .vc-binder-cell,
            .vc-predicate-cell {
                padding-inline: 0;
            }
        }
        .vc-arrow {
            font-size: 1.5em;
            line-height: 0;
            vertical-align: middle;
            color: var(--vscode-descriptionForeground);
        }
        .vc-predicate-cell:only-child {
            grid-column: 1 / -1;
        }
        .vc-node {
            display: inline;
            padding: 0;
            border: none;
            background: none;
            color: var(--vscode-editor-foreground);
            font: inherit;
            text-align: left;
        }
        .vc-node:hover {
            background: none;
        }
        .vc-change-line .vc-node {
            border-radius: 2px;
            animation: vc-change-line-fade 1.4s ease-out;
        }
        .vc-change-fragment {
            border-radius: 2px;
            animation: vc-change-fragment-fade 1.4s ease-out;
        }
        @keyframes vc-change-line-fade {
            0% {
                background-color: rgba(255, 255, 96, 0.68);
                box-shadow: 0 0 0 1px rgba(255, 255, 0, 0.38);
            }
            18% {
                background-color: rgba(255, 255, 0, 0.4);
                box-shadow: 0 0 0 1px rgba(255, 255, 0, 0.2);
            }
            100% {
                background-color: transparent;
                box-shadow: none;
            }
        }
        @keyframes vc-change-fragment-fade {
            0% {
                background-color: rgba(255, 255, 96, 0.68);
                box-shadow: 0 0 0 1px rgba(255, 255, 0, 0.38);
            }
            18% {
                background-color: rgba(255, 255, 0, 0.4);
                box-shadow: 0 0 0 1px rgba(255, 255, 0, 0.2);
            }
            100% {
                background-color: transparent;
                box-shadow: none;
            }
        }
        @media (prefers-reduced-motion: reduce) {
            .vc-change-line .vc-node {
                background-color: rgba(255, 255, 0, 0.3);
                animation: none;
            }
            .vc-change-fragment {
                background-color: rgba(255, 255, 0, 0.3);
                animation: none;
            }
        }
        .vc-binder {
            color: var(--vscode-descriptionForeground);
        }
        /* the Inferred step of Found: where facts inferred from a loop hold, and those facts marked in the chain */
        .vc-inferred-note {
            margin: 0 0 0.5rem;
            padding: 0.0625rem 0.25rem;
        }
        .vc-inferred-note p {
            margin: 0 0 0.125rem;
            color: var(--vscode-descriptionForeground);
            font-family: var(--vscode-font-family);
        }
        .vc-inferred-note code {
            display: block;
            padding-left: 0.75rem;
        }
        .vc-marked-fact {
            border-radius: 2px;
            background-color: var(--vscode-editor-findMatchHighlightBackground, rgba(234, 92, 0, 0.33));
        }
        .vc-nothing-known {
            margin: 0;
            padding: 0.0625rem 0.25rem;
            color: var(--vscode-descriptionForeground);
            font-family: var(--vscode-font-family);
        }
        .vc-step-title {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            min-width: 0;
        }
        .vc-step-info {
            display: inline-flex;
            color: var(--vscode-descriptionForeground);
            cursor: help;
        }
        .vc-step-controls {
            display: inline-flex;
            align-items: center;
            gap: 0.125rem;
            flex-shrink: 0;
        }
        .vc-step-btn {
            margin: 0;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 1.5rem;
            height: 1.25rem;
            padding: 0;
            background-color: transparent;
            color: var(--vscode-foreground);
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-family: var(--vscode-font-family);
            flex-shrink: 0;
            opacity: 0.7;
        }
        .vc-step-btn .codicon {
            font-size: 1.5rem;
        }
        .vc-step-btn:hover {
            font-weight: bold;
            opacity: 1;
            background-color: transparent;
        }
        .vc-step-btn:disabled {
            cursor: default;
            opacity: 0.35;
        }
        button {
            padding: 0.2rem 0.6rem;
            background-color: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: 1px solid var(--vscode-button-border);
            border-radius: 4px;
            cursor: pointer;
            font-family: var(--vscode-font-family);
            font-size: 0.9rem;
            transition: background-color 0.2s;
        }
        button:hover {
            background-color: var(--vscode-button-hoverBackground);
        }
        .underline-button {
            color: var(--vscode-foreground);
            text-align: center;
            font-size: 0.8rem;
            opacity: 0.6;
            margin-bottom: 1rem;
            padding: 0;
            background: none;
            display: flex;
            justify-content: center;
            border: none;
            text-decoration: underline;
        }
        .underline-button:hover {
            background: none;
        }
        .tooltip:hover::after {
            content: attr(data-tooltip);
            position: absolute;
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            padding: 0.5rem;
            background-color: var(--vscode-editorHoverWidget-background);
            border: 1px solid var(--vscode-editorHoverWidget-border);
            color: var(--vscode-editorHoverWidget-foreground);
            border-radius: 4px;
            white-space: nowrap;
            z-index: 1000;
            margin-bottom: 0.25rem;
            box-shadow: 0 2px 8px var(--vscode-widget-shadow);
            pointer-events: none;
        }
        .tooltip:hover::before {
            content: '';
            position: absolute;
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            border: 5px solid transparent;
            border-top-color: var(--vscode-editorHoverWidget-border);
            margin-bottom: -0.25rem;
            z-index: 1000;
            pointer-events: none;
        }
        .info {
            margin: 1rem 0;
        }
        .diagnostics-scopes {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem 1rem;
            margin-bottom: 0.75rem;
            font-size: 0.9rem;
        }
        .diagnostics-scope-button {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0;
            border: none;
            background: none;
            color: var(--vscode-foreground);
            font: inherit;
            cursor: pointer;
        }
        .diagnostics-scope-button:hover {
            background: none;
        }
        .diagnostics-scope-button:hover > span:not(.diagnostics-scope-icon) {
            text-decoration: underline;
            text-underline-offset: 3px;
        }
        .diagnostics-scope-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            box-sizing: border-box;
            width: 1rem;
            height: 1rem;
            border: 1.5px solid var(--vscode-foreground);
            border-radius: 50%;
            font-size: 0.65rem;
            font-weight: bold;
            line-height: 1;
        }
        .diagnostics-scope-button.selected .diagnostics-scope-icon {
            color: var(--vscode-editor-background);
            background: var(--vscode-errorForeground);
            border-color: var(--vscode-errorForeground);
        }
        .diagnostics-scope-count {
            font-weight: bold;
        }
        .diagnostics-scope-button.selected .diagnostics-scope-count {
            color: var(--vscode-errorForeground);
        }
        .diagnostics-scope-divider {
            align-self: stretch;
            width: 1px;
            background: var(--vscode-panel-border, var(--vscode-foreground));
            opacity: 0.6;
        }
        .stopped-view {
            display: flex;
            position: relative;
            min-height: calc(100vh - 2rem);
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            gap: 0.75rem;
            padding-top: 2rem;
            text-align: center;
            color: var(--vscode-foreground);
        }
        .stopped-view h2 {
            margin: 0;
        }
        .stopped-view .info {
            max-width: 28rem;
            color: var(--vscode-descriptionForeground);
        }
        .stopped-status-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 2.25rem;
            height: 2.25rem;
            border: 1px solid var(--vscode-errorForeground);
            border-radius: 50%;
            color: var(--vscode-errorForeground);
            font-weight: 700;
            font-size: 1.35rem;
            line-height: 1;
        }
        .more-indicator {
            text-align: center;
            font-size: 0.8rem;
            opacity: 0.6;
            margin-bottom: 1rem;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 0rem 0;
            background-color: var(--vscode-editor-background);
            border-radius: 4px;
            overflow: visible;
        }
        th {
            text-align: left;
            padding: 0.75rem;
            font-weight: bold;
            border-bottom: 1px solid var(--vscode-panel-border);
            color: var(--vscode-foreground);
        }
        td {
            padding: 0.75rem;
            border-bottom: 1px solid var(--vscode-panel-border);
            color: var(--vscode-foreground);
        }
        tbody tr:last-child td {
            border-bottom: none;
        }
        td code {
            background-color: transparent;
            padding: 0;
            border-radius: 3px;
            font-family: var(--vscode-editor-font-family);
            font-size: 0.9em;
        }
        .context-section table {
            width: 100%;
            table-layout: fixed;
            margin-bottom: 1rem;
        }

        .context-variables-table .context-variables-column {
            width: 33.33%;
        }

        .context-variables-table .context-refinement-column {
            width: 66.67%;
        }

        .context-aliases-table td:first-child,
        .context-ghosts-table td:first-child {
            width: 80%;
        }

        .context-aliases-table td:last-child,
        .context-ghosts-table td:last-child {
            width: 20%;
        }

        .context-variables-table th:first-child,
        .context-section table td:first-child {
            text-align: left;
        }

        .context-variables-table td:first-child {
            overflow: hidden;
        }

        .context-variables-table td:first-child .highlight-var-btn {
            max-width: 100%;
            overflow: hidden;
        }

        .context-variables-table td:first-child .highlight-var-btn code {
            display: block;
            overflow: hidden;
            white-space: normal;
            overflow-wrap: normal;
            word-break: normal;
        }
        .context-variables-table td:first-child .highlight-var-btn.clickable code {
            padding-bottom: 0.3em;
        }

        .context-variable-relevant td:first-child {
            border-left: 2px solid var(--vscode-errorForeground);
        }
        .context-variables-table th:first-child {
            padding-left: calc(0.75rem + 0.8rem);
        }
        .context-aliases-table td:last-child,
        .context-ghosts-table td:last-child {
            text-align: right;
        }
        .context-variables-table td.failing-refinement {
            text-align: center;
        }
        .failing-refinement .highlight-var-btn,
        .failing-refinement .diagnostic-reveal-btn {
            display: flex;
            justify-content: center;
            width: 100%;
        }
        .context-toggle-btn {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            width: 100%;
            padding: 0;
            margin: 0 0 0.5rem 0;
            background: none;
            border: none;
            color: var(--vscode-foreground);
            cursor: pointer;
            font-size: 1rem;
            font-weight: bold;
            text-align: left;
        }
        .context-toggle-btn:hover {
            background: none;
        }
        .context-toggle-icon {
            width: 1rem;
            text-align: center;
            flex-shrink: 0;
        }
        .context-section-content.collapsed {
            display: none;
        }
        .highlight-var-btn,
        .diagnostic-reveal-btn {
            background-color: transparent;
            border: none;
            transition: background-color 0.1s;
            text-align: left;
            padding: 0.2rem 0.8rem;
        }
        .highlight-var-btn code,
        .diagnostic-reveal-btn code {
            pointer-events: none;
        }
        .highlight-var-btn.selected {
            background-color: var(--vscode-button-background);
        }
        .vc-binder.highlight-var-btn {
            margin: 0;
            padding: 0 0.15rem;
        }
        .highlight-var-btn.clickable {
            text-decoration-color: var(--vscode-textLink-foreground);
            text-decoration-thickness: 1.5px;
            text-underline-offset: 0.2em;
        }
        .highlight-var-btn.clickable:hover {
            font-weight: inherit;
        }
        .vc-binder.highlight-var-btn:not(.selected):hover {
            background-color: color-mix(in srgb, var(--vscode-button-background) 35%, transparent);
        }
        .vc-binder.highlight-var-btn.clickable {
            text-decoration-color: currentColor;
        }
        .vc-binder.highlight-var-btn.selected {
            color: var(--lj-token-identifier);
        }
        .highlight-var-btn.error,
        .diagnostic-reveal-btn.error {
            background-color: color-mix(in srgb, var(--vscode-errorForeground) 80%, transparent);
            color: var(--vscode-editor-foreground);
        }
        .highlight-var-btn.error.selected,
        .diagnostic-reveal-btn.error.selected {
            background-color: color-mix(in srgb, var(--vscode-errorForeground) 90%, transparent);
        }
        .highlight-var-btn.error:hover,
        .diagnostic-reveal-btn.error:hover {
            background-color: var(--vscode-errorForeground);
        }
        .diagram-title {
            min-width: 0;
            margin: 0;
            overflow: hidden;
            font-size: 1rem;
            font-weight: 600;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .diagram-container {
            background-color: var(--vscode-editor-background);
            border-radius: 4px;
            padding: 3.75rem 1rem 1rem;
            overflow: hidden;
            position: relative;
            cursor: grab;
            user-select: none;
        }
        .diagram-container:active {
            cursor: grabbing;
        }
        /* clips the panned diagram so that it stays below the header, summary, and legend */
        .diagram-viewport {
            overflow: hidden;
        }
        .diagram-wrapper {
            transition: transform 0.1s ease-out;
            transform-origin: 0 0;
            display: inline-block;
            min-width: 100%;
            pointer-events: none;
        }
        .diagram-wrapper * {
            pointer-events: auto;
        }
        .diagram-container .mermaid {
            display: flex;
            justify-content: center;
        }
        .diagram-container .mermaid svg {
            max-width: 100%;
            height: auto;
        }
        /* the diagrams of a class with several state sets, one below the other */
        .diagram-state-set + .diagram-state-set {
            margin-top: 1.5rem;
            padding-top: 1rem;
            border-top: 1px solid var(--vscode-panel-border);
        }
        .diagram-state-set-title {
            margin: 0 0 0.5rem;
            font-size: 0.85rem;
            font-weight: 600;
            text-align: center;
            color: var(--vscode-descriptionForeground);
        }
        .diagram-state-set-dimmed {
            opacity: 0.25;
        }
        .diagram-header {
            position: absolute;
            top: 1rem;
            left: 1rem;
            right: 1rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            z-index: 10;
        }
        .diagram-controls {
            display: flex;
            flex-shrink: 0;
            gap: 0.5rem;
        }
        .diagram-condition-legend {
            position: absolute;
            bottom: 1rem;
            right: 1rem;
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
            font-size: 0.8rem;
            z-index: 10;
            pointer-events: none;
            font-weight: 500;
        }
        .diagram-condition-legend-pre {
            color: var(--lj-state-cond-pre);
        }
        .diagram-condition-legend-post {
            color: var(--lj-state-cond-post);
        }
        .diagram-control-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 1.75rem;
            height: 1.75rem;
            padding: 0;
            color: var(--vscode-foreground);
            background: none;
            border: none;
        }
        .diagram-control-btn:hover {
            background: none;
        }
        .diagram-control-btn > .codicon {
            opacity: 0.7;
            transition: opacity 0.16s ease;
        }
        .diagram-control-btn:hover:not(:disabled) > .codicon {
            opacity: 1;
        }
        .diagram-control-btn:disabled {
            cursor: default;
        }
        .diagram-control-btn:disabled > .codicon {
            opacity: 0.35;
        }
        .mermaid .statediagramTitleText {
            font-size: 30px!important;
        }
        .diagram-container .mermaid svg,
        .diagram-container .mermaid svg * {
            color: var(--vscode-foreground) !important;
        }
        .diagram-container .mermaid svg text,
        .diagram-container .mermaid svg tspan,
        .diagram-container .mermaid svg .label,
        .diagram-container .mermaid svg .label text,
        .diagram-container .mermaid svg .edgeLabel text {
            fill: var(--vscode-foreground) !important;
        }
        .diagram-container .mermaid svg .edgeLabel rect,
        .diagram-container .mermaid svg .labelBkg {
            fill: var(--vscode-editor-background) !important;
            stroke: var(--vscode-panel-border) !important;
        }
        .diagram-container .mermaid .edgeLabel,
        .diagram-container .mermaid .edgeLabel *,
        .diagram-container .mermaid .edgeLabel p,
        .diagram-container .mermaid .edgeLabel span,
        .diagram-container .mermaid .edgeLabel div {
            color: var(--vscode-foreground) !important;
            background: var(--vscode-editor-background) !important;
        }
        /* a label reads as [condition before] method [condition after], so Mermaid must not wrap it */
        .diagram-container .mermaid .edgeLabel div {
            white-space: nowrap !important;
            width: auto !important;
            max-width: none !important;
        }
        .diagram-container .mermaid .edgeLabel .state-cond {
            color: var(--vscode-descriptionForeground) !important;
            display: inline-block !important;
            font-size: 0.76em !important;
            line-height: 1.2 !important;
        }
        .diagram-container .mermaid .edgeLabel .state-cond-pre {
            color: var(--lj-state-cond-pre) !important;
        }
        .diagram-container .mermaid .edgeLabel .state-cond-post {
            color: var(--lj-state-cond-post) !important;
        }
        .diagram-container .mermaid svg rect,
        .diagram-container .mermaid svg circle,
        .diagram-container .mermaid svg ellipse,
        .diagram-container .mermaid svg polygon {
            fill: var(--vscode-editor-background) !important;
            stroke: var(--vscode-foreground) !important;
        }
        .diagram-container .mermaid svg path,
        .diagram-container .mermaid svg line {
            stroke: var(--vscode-foreground) !important;
        }
        .diagram-container .mermaid svg marker path {
            fill: var(--vscode-foreground) !important;
            stroke: var(--vscode-foreground) !important;
        }
        .diagram-container .mermaid svg .ljStateErrorActual .label-container {
            stroke: var(--vscode-errorForeground) !important;
        }
        .diagram-container .mermaid .edgeLabel .lj-call-allowed {
            color: var(--lj-state-valid) !important;
        }
        .diagram-container .mermaid .edgeLabel .lj-call-rejected,
        .diagram-container .mermaid .edgeLabel .lj-unmet-condition {
            color: var(--lj-state-invalid) !important;
        }
        .diagram-container .mermaid svg path.lj-self-loop {
            stroke-width: 1.5px !important;
        }
        .diagram-container .mermaid svg path.lj-call-allowed-transition,
        .diagram-container .mermaid svg marker.lj-call-allowed-marker path {
            stroke: var(--lj-state-valid) !important;
        }
        .diagram-container .mermaid svg marker.lj-call-allowed-marker path {
            fill: var(--lj-state-valid) !important;
        }
        .diagram-container .mermaid svg path.lj-call-rejected-transition,
        .diagram-container .mermaid svg marker.lj-call-rejected-marker path {
            stroke: var(--lj-state-invalid) !important;
        }
        .diagram-container .mermaid svg marker.lj-call-rejected-marker path {
            fill: var(--lj-state-invalid) !important;
        }
        .diagram-container .mermaid svg .ljStateInvalid .label-container {
            fill: color-mix(in srgb, var(--lj-state-invalid) 10%, var(--vscode-editor-background)) !important;
            stroke: var(--lj-state-invalid) !important;
            stroke-width: 2px !important;
        }
        .diagram-container .mermaid svg .ljStateValid .label-container {
            fill: color-mix(in srgb, var(--lj-state-valid) 10%, var(--vscode-editor-background)) !important;
            stroke: var(--lj-state-valid) !important;
            stroke-width: 2px !important;
        }
        /* the ✕ a rejected call leads into: only its text, no box */
        .diagram-container .mermaid svg .ljCallRejected .label-container {
            fill: transparent !important;
            stroke: none !important;
        }
        .diagram-container .mermaid svg .ljCallRejected .nodeLabel,
        .diagram-container .mermaid svg .ljCallRejected .nodeLabel * {
            color: var(--lj-state-invalid) !important;
            font-size: 1.4em;
            font-weight: 600;
        }
        .diagram-container .mermaid svg .ljStateAccepted .label-container {
            stroke: var(--lj-state-accepted) !important;
            stroke-width: 1px !important;
            stroke-dasharray: 4 3;
        }
        .diagram-container .mermaid .edgeLabel .lj-collapsed-methods {
            font-style: italic;
        }
        /* hovering shows the collapsed methods, and a click keeps them shown */
        .diagram-container .mermaid .edgeLabel .lj-collapsed-methods {
            cursor: pointer;
        }
        .diagram-container .mermaid .edgeLabel .lj-collapsed-methods:hover {
            opacity: 1;
            text-decoration: underline;
        }
        .lj-collapsed-list {
            display: none;
        }
        .lj-methods-popover {
            position: fixed;
            z-index: 10;
            overflow-y: auto;
            padding: 0.35rem 0.6rem;
            font-size: 0.8rem;
            line-height: 1.4;
            color: var(--vscode-editorHoverWidget-foreground, var(--vscode-foreground));
            background: var(--vscode-editorHoverWidget-background, var(--vscode-editor-background));
            border: 1px solid var(--vscode-editorHoverWidget-border, var(--vscode-panel-border));
            border-radius: 4px;
            box-shadow: 0 2px 8px var(--vscode-widget-shadow, rgba(0, 0, 0, 0.36));
            cursor: default;
            user-select: text;
        }
        .lj-methods-popover .lj-collapsed-item {
            display: block;
        }
        .lj-methods-popover .lj-collapsed-item + .lj-collapsed-item {
            margin-top: 0.2rem;
        }
        .lj-methods-popover .state-cond {
            display: block;
            font-size: 0.9em;
        }
        .lj-methods-popover .state-cond-pre {
            color: var(--lj-state-cond-pre);
        }
        .lj-methods-popover .state-cond-post {
            color: var(--lj-state-cond-post);
        }
        .diagram-container .mermaid svg .ljStateDimmed,
        .diagram-container .mermaid svg .lj-dimmed,
        .diagram-container .mermaid .edgeLabel .lj-dimmed-method {
            opacity: var(--lj-dimmed-opacity);
        }
        .diagram-container .mermaid svg .lj-dimmed .lj-dimmed-method {
            opacity: 1;
        }
        /* the opaque label background would stand out from the dimmed transition */
        .diagram-container .mermaid .edgeLabel .lj-dimmed,
        .diagram-container .mermaid .edgeLabel .lj-dimmed * {
            background: transparent !important;
        }
        .diagram-error-summary {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem 1rem;
            margin-bottom: 0.75rem;
            font-size: 0.85rem;
            cursor: default;
            user-select: text;
        }
        .diagram-error-text {
            min-width: 0;
            margin: 0;
            overflow-wrap: anywhere;
        }
        .diagram-focus-btn {
            flex-shrink: 0;
            margin-left: auto;
        }
        .diagram-error-actions {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.25rem 0.75rem;
        }
        .state-error-stepper {
            display: inline-flex;
            align-items: center;
        }
        .state-error-position {
            white-space: nowrap;
            font-variant-numeric: tabular-nums;
        }
        .state-error-reveal-btn {
            padding: 0;
            color: var(--vscode-textLink-foreground);
            background: none;
            border: none;
            font-size: inherit;
        }
        .state-error-reveal-btn:hover {
            background: none;
            text-decoration: underline;
        }
        .diagram-error-legend {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.25rem 1rem;
            margin-bottom: 0.75rem;
            font-size: 0.8rem;
            font-weight: 500;
        }
        .diagram-error-legend-item {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            white-space: nowrap;
        }
        .diagram-error-legend-swatch {
            flex-shrink: 0;
            width: 0.9rem;
            height: 0.6rem;
            border-radius: 2px;
        }
        .diagram-error-legend-invalid {
            background: color-mix(in srgb, var(--lj-state-invalid) 10%, var(--vscode-editor-background));
            border: 2px solid;
            border-color: var(--lj-state-invalid);
        }
        .diagram-error-legend-valid {
            background: color-mix(in srgb, var(--lj-state-valid) 10%, var(--vscode-editor-background));
            border: 2px solid;
            border-color: var(--lj-state-valid);
        }
        .diagram-error-legend-accepted {
            border: 1px dashed;
            border-color: var(--lj-state-accepted);
        }
        /* the arrows: a line with its head, the rejected one ending in a cross, as on the diagram */
        .diagram-error-legend-allowed,
        .diagram-error-legend-rejected {
            position: relative;
            width: 1.1rem;
            height: 2px;
            border-radius: 0;
            background: var(--lj-call-colour);
        }
        .diagram-error-legend-allowed::after,
        .diagram-error-legend-rejected::after {
            content: '';
            position: absolute;
            right: -1px;
            top: -3px;
            border-left: 6px solid var(--lj-call-colour);
            border-top: 4px solid transparent;
            border-bottom: 4px solid transparent;
        }
        .diagram-error-legend-allowed {
            --lj-call-colour: var(--lj-state-valid);
        }
        .diagram-error-legend-rejected {
            --lj-call-colour: var(--lj-state-invalid);
            margin-right: 0.9rem;
        }
        .diagram-error-legend-rejected::before {
            content: '✕';
            position: absolute;
            left: 100%;
            top: 50%;
            margin-left: 0.45rem;
            transform: translateY(-50%);
            font-size: 0.75rem;
            line-height: 1;
            color: var(--lj-call-colour);
        }
    `;
}
