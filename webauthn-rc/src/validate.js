// オプション指定の入力値を検査し、WebAuthn API に渡す値へ変換する。
// 不正な値は、画面に表示するメッセージ付きの InputError として通知する。

function inputError(message) {
  const error = new Error(message);
  error.name = 'InputError';
  return error;
}

export function parseHex(label, value, { required = false } = {}) {
  const text = String(value).trim();
  if (required && text === '') {
    throw inputError(`${label} を入力してください。`);
  }
  if (text.length % 2 !== 0 || !/^[0-9a-f]*$/i.test(text)) {
    throw inputError(`${label} は16進数（偶数桁）で入力してください。`);
  }
  return Buffer.from(text, 'hex');
}

export function parseInteger(label, value) {
  const text = String(value ?? '').trim();
  if (!/^-?\d+$/.test(text)) {
    throw inputError(`${label} は整数で入力してください。`);
  }
  return Number(text);
}

export function parseJsonObject(label, value) {
  let parsed;
  try {
    parsed = JSON.parse(value);
  } catch (e) {
    throw inputError(`${label} のJSONの形式が正しくありません。(${e.message})`);
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw inputError(`${label} はJSONのオブジェクト（{...}）で入力してください。`);
  }
  return parsed;
}

// 設定ファイルに文字列で書かれた "true" / "false" も受け付ける。未指定は null。
export function parseOptionalBoolean(label, value) {
  if (value === null || value === undefined || value === '') return null;
  if (value === true || value === 'true') return true;
  if (value === false || value === 'false') return false;
  throw inputError(`${label} は true または false で指定してください。`);
}
