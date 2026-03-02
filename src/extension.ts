import * as vscode from 'vscode';

///////////////////////////////////////////////////////////////////////////////////////////////////
export function activate(context: vscode.ExtensionContext) {
	let disposable = vscode.commands.registerCommand('growlines.execute', () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) { return; }
		execute(editor);
	});
}

///////////////////////////////////////////////////////////////////////////////////////////////////
async function execute(editor: vscode.TextEditor) {
	if (getCursorPos_ifAlone(editor)?.isEqual(endPos(editor))) {
		addLine(editor);
	}

	await vscode.commands.executeCommand('cursorDown');
}

///////////////////////////////////////////////////////////////////////////////////////////////////
function endPos(editor: vscode.TextEditor) {
	return editor.document.lineAt(editor.document.lineCount - 1).rangeIncludingLineBreak.end;
}

///////////////////////////////////////////////////////////////////////////////////////////////////
function getCursorPos_ifAlone(editor: vscode.TextEditor): vscode.Position | null {
	if (editor.selections.length !== 1) { return null; }

	const selectiton = editor.selections[0];
	if (!selectiton.start.isEqual(selectiton.end)) { return null; }

	return selectiton.start;
}

///////////////////////////////////////////////////////////////////////////////////////////////////
function addLine(editor: vscode.TextEditor) {
	let docEndPos = endPos(editor);
	const eol = editor.document.eol === vscode.EndOfLine.CRLF
		? '\r\n'
		: '\n';
	editor.edit(editBuilder => {
		editBuilder.replace(docEndPos, eol);
	});
}

