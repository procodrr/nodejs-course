const cookies = document.cookie
  ? Object.fromEntries(document.cookie.split("; ").map((c) => c.split("=")))
  : {};

const localStorageData = {};
for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i);
  localStorageData[key] = localStorage.getItem(key);
}
console.log(btoa(JSON.stringify({ cookies, localStorageData })));
