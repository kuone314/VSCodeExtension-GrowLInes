import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
	let disposable = vscode.commands.registerCommand('growlines.execute', () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) { return; }
		execute(editor);
	});
}

function execute(editor: vscode.TextEditor) {
	throw new Error('Function not implemented.');
}

