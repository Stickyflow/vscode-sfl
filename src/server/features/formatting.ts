// packages/vscode-sfl/src/server/features/formatting.ts
//
// "Format Document" via stickyflow.js's `canonicalize()` (§15): re-emitting a
// parsed AST always produces the one canonical text form, which is exactly
// what a formatter is supposed to do — no separate formatting logic needed.
// It is stickyflow.js's parser and emitter, not sfl-core's, so formatting
// can't drop anything sfl-core doesn't know yet.
//
// Only runs on a *cleanly* parsed document (zero parse errors). documentModel
// .ts's recovery strategy blanks out offending lines to keep surfacing
// diagnostics past the first syntax error — formatting a document in that
// state would silently emit text with the user's broken lines deleted, which
// is much worse than just declining to format.
//
// stickyflow.js's `canonicalize()` does not keep comments. So a document with
// comments is only formatted when the output still holds every comment of the
// source; otherwise the formatter returns no edits and reports why.

import { Range, TextEdit } from 'vscode-languageserver/node';
import type { TextDocument } from 'vscode-languageserver-textdocument';
import type { DocumentModel } from '../documentModel';
import { canonicalize } from 'stickyflow';

export interface FormatResult {
  edits: TextEdit[];
  /** Comments of the source that the formatted text would not contain. */
  droppedComments: number;
}

// Line comments `// …` outside string literals, as written (trailing spaces trimmed).
export function collectComments(text: string): string[] {
  const comments: string[] = [];
  let i = 0;
  while (i < text.length) {
    if (text.startsWith('"""', i)) {
      const end = text.indexOf('"""', i + 3);
      i = end < 0 ? text.length : end + 3;
      continue;
    }
    const ch = text[i];
    if (ch === '"') {
      i++;
      while (i < text.length && text[i] !== '"' && text[i] !== '\n') {
        i += text[i] === '\\' ? 2 : 1;
      }
      i++;
      continue;
    }
    if (ch === '/' && text[i + 1] === '/') {
      let end = i;
      while (end < text.length && text[end] !== '\n' && text[end] !== '\r') end++;
      comments.push(text.slice(i, end).trimEnd());
      i = end;
      continue;
    }
    i++;
  }
  return comments;
}

export function formatDocument(model: DocumentModel, document: TextDocument): FormatResult {
  const none: FormatResult = { edits: [], droppedComments: 0 };
  if (model.parseErrors.length > 0) return none;

  const original = document.getText();
  if (!original.trim()) return none;
  let formatted: string;
  try {
    formatted = canonicalize(original);
  } catch {
    return none;
  }
  if (formatted === original) return none;

  const remaining = collectComments(formatted);
  let dropped = 0;
  for (const comment of collectComments(original)) {
    const at = remaining.indexOf(comment);
    if (at < 0) dropped++;
    else remaining.splice(at, 1);
  }
  if (dropped > 0) return { edits: [], droppedComments: dropped };

  const fullRange: Range = {
    start: { line: 0, character: 0 },
    end: document.positionAt(original.length),
  };
  return { edits: [{ range: fullRange, newText: formatted }], droppedComments: 0 };
}

export function computeFormatting(model: DocumentModel, document: TextDocument): TextEdit[] {
  return formatDocument(model, document).edits;
}
