const originalLog = console.log;

console.log = function (...args) {
  originalLog("logging...");
  originalLog(new Date(), ...args);
};
