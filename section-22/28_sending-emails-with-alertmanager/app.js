for (let i = 1; i <= 40; i++) fetch("http://localhost:4000");
for (let i = 1; i <= 10; i++) fetch("http://localhost:4000/fail");
for (let i = 1; i <= 20; i++) fetch("http://localhost:4000/unstable");

for (let i = 1; i <= 2; i++) fetch("http://localhost:4000/system-cpu");

setInterval(() => {
  for (let i = 1; i <= 400; i++) fetch("http://localhost:4000");
  for (let i = 1; i <= 100; i++) fetch("http://localhost:4000/fail");
  for (let i = 1; i <= 20; i++) fetch("http://localhost:4000/unstable");

  for (let i = 1; i <= 1; i++) fetch("http://localhost:4000/system-cpu");
}, 30 * 1000);
