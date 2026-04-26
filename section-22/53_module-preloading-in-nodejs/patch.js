const originalLog = console.log;

console.log = function (...args) {
  originalLog(new Date(), ...args);
};