// Small leveled logger. LOG_LEVEL: debug | info | warn | error (default debug).

const LEVELS = { debug: 10, info: 20, warn: 30, error: 40 }
const min = LEVELS[process.env.LOG_LEVEL] ?? LEVELS.debug

function log(level, message, extra) {
  if (LEVELS[level] < min) return
  const line = `${new Date().toISOString()} ${level.toUpperCase().padEnd(5)} ${message}`
  const out = level === 'error' || level === 'warn' ? console.error : console.log
  if (extra === undefined) out(line)
  else out(line, extra)
}

export const logger = {
  debug: (m, x) => log('debug', m, x),
  info: (m, x) => log('info', m, x),
  warn: (m, x) => log('warn', m, x),
  error: (m, x) => log('error', m, x)
}
