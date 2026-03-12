const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  gray: '\x1b[90m',
};

function timestamp() {
  return new Date().toLocaleTimeString('en-US', { hour12: false });
}

function info(msg, ...args) {
  console.log(`${colors.gray}[${timestamp()}]${colors.blue} INFO ${colors.reset}${msg}`, ...args);
}

function success(msg, ...args) {
  console.log(`${colors.gray}[${timestamp()}]${colors.green} OK   ${colors.reset}${msg}`, ...args);
}

function warn(msg, ...args) {
  console.log(`${colors.gray}[${timestamp()}]${colors.yellow} WARN ${colors.reset}${msg}`, ...args);
}

function error(msg, ...args) {
  console.error(`${colors.gray}[${timestamp()}]${colors.red} ERR  ${colors.reset}${msg}`, ...args);
}

module.exports = { info, success, warn, error };
