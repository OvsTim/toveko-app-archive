import Config from 'react-native-config';

const DEV_API_HOST = 'dev.app.toweco.ru';
const LOG_PREFIX = '[Toweco env]';

function shouldLogRuntimeEnvDiagnostic(): boolean {
  const env = Config.APP_ENV?.trim();
  if (env === 'development') return true;
  if (env === 'production') return false;
  const base = Config.API_URL ?? '';
  return base.includes(DEV_API_HOST);
}

function buildDiagnosticLines(): string[] {
  const apiUrl = Config.API_URL ?? '(missing)';
  const label = Config.APP_ENV?.trim();
  const lines = [`API_URL=${apiUrl}`];
  if (label) lines.push(`APP_ENV=${label}`);
  return lines;
}

let logged = false;

/** Logs bundled env once; gated so production installs stay quiet. */
export function logRuntimeEnvDiagnostic(): void {
  if (logged || !shouldLogRuntimeEnvDiagnostic()) return;
  logged = true;
  const lines = buildDiagnosticLines();
  console.log(LOG_PREFIX, lines.join(' '));
}
