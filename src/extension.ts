import * as path from 'path';
import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext): void {
  const disposable = vscode.commands.registerCommand('copyContext.copy', async () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor) {
      vscode.window.showWarningMessage('No active editor to copy context from.');
      return;
    }

    const selections = editor.selections.filter((selection) => !selection.isEmpty);

    if (selections.length === 0) {
      vscode.window.showWarningMessage('Select text before copying context.');
      return;
    }

    const document = editor.document;
    const relativeFilePath = getRelativeFilePath(document.uri);
    const blocks = selections.map((selection) => {
      const startLine = selection.start.line + 1;
      const endLine = selection.end.line + 1;
      const selectedText = document.getText(selection);

      return `//${relativeFilePath}: L${startLine} - L${endLine}\n\`\`\`\n${selectedText}\n\`\`\``;
    });

    await vscode.env.clipboard.writeText(blocks.join('\n\n'));
    vscode.window.setStatusBarMessage('Copied context to clipboard.', 2000);
  });

  context.subscriptions.push(disposable);
}

export function deactivate(): void {}

function getRelativeFilePath(uri: vscode.Uri): string {
  const workspaceFolder = vscode.workspace.getWorkspaceFolder(uri);

  if (!workspaceFolder) {
    return path.basename(uri.fsPath);
  }

  return path.relative(workspaceFolder.uri.fsPath, uri.fsPath).replace(/\\/g, '/');
}
