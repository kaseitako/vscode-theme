const path = require('node:path');
const vscode = require('vscode');
const { backgroundStyles } = require('./backgrounds');
const { updateStylesheet } = require('./stylesheet');

async function configure(context, enable) {
  const css = path.join(vscode.env.appRoot, 'out', 'vs', 'workbench', 'workbench.desktop.main.css');
  const action = enable ? '背景を有効化・更新' : '背景を解除';
  const message = enable
    ? 'VS Code 本体の CSS にテーマ別の背景を追加しますか？'
    : 'VS Code 本体の CSS から Kaseitako の背景だけを取り除きますか？';
  const detail = enable
    ? '非公式のカスタマイズです。この VS Code の全プロファイルが対象です。「インストールが破損している」という整合性警告が出る場合があります。アンインストール前に「テーマ背景を解除」を実行してください。'
    : 'ほかのスタイルやテーマ設定は変更しません。';
  const choice = await vscode.window.showWarningMessage(message, {
    modal: true, detail: `${detail}反映には VS Code の再起動が必要です。\n\n${css}`
  }, action);
  if (choice !== action) return;

  try {
    const styles = enable ? await backgroundStyles(context.asAbsolutePath('backgrounds')) : '';
    const changed = await updateStylesheet(css, styles);
    if (!changed) {
      vscode.window.showInformationMessage('Kaseitako の背景はすでに指定の状態です。');
      return;
    }
    const status = enable ? '背景を設定しました。' : '背景を解除しました。';
    // Electron can reuse the previous stylesheet across a window reload.
    vscode.window.showInformationMessage(
      `Kaseitako の${status}VS Code を完全に終了し、もう一度起動してください。`
    );
  } catch (error) {
    const reason = ['EACCES', 'EPERM', 'EROFS'].includes(error.code)
      ? 'VS Code のインストール先に書き込めません。配色のみでも利用できます。'
      : error.message;
    vscode.window.showErrorMessage(`Kaseitako: ${reason}`);
  }
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('kaseitako.enableBackgrounds', () => configure(context, true)),
    vscode.commands.registerCommand('kaseitako.disableBackgrounds', () => configure(context, false))
  );
}

module.exports = { activate };
