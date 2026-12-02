// const fs = await import('node:fs/promises'); // works with `node`, then `.load 1.ts`, not `node 1.ts`
import fs from "node:fs/promises"; // works with `node 1.ts`, not with `node`, then `.load 1.ts`

const data = await fs.readFile("inputs/1.txt", { encoding: "utf8" });

const numbers: Array<number> = data
  .trim()
  .split("\r\n")
  .map((n) => Number(n));

const frequencies = numbers.reduce((acc: Record<number, number>, n) => {
  if (n in acc) {
    acc[n] += 1;
  } else {
    acc[n] = 1;
  }
  return acc;
}, {});

const topThree = Object.entries(frequencies)
  .sort(([n1, freq1], [n2, freq2]) => freq1 - freq2)
  .slice(-3);

const answer1 = topThree.reduce((acc, [n, freq]) => parseInt(n) * acc, 1);

console.log(answer1);

const bottomThree = Object.entries(frequencies)
  .sort(([n1, freq1], [n2, freq2]) => freq1 - freq2)
  .slice(0, 3);

const answer2 = bottomThree.reduce((acc, [n, freq]) => parseInt(n) * acc, 1);

console.log(answer2);

// Chaining solution, just for fun

console.log(
  Object.entries(
    data
      .trim()
      .split("\r\n")
      .map((n) => Number(n))
      .reduce((acc: Record<number, number>, n) => {
        if (n in acc) {
          acc[n] += 1;
        } else {
          acc[n] = 1;
        }
        return acc;
      }, {}),
  )
    .sort(([n1, freq1], [n2, freq2]) => freq1 - freq2)
    .slice(-3)
    .reduce((acc, [n, freq]) => parseInt(n) * acc, 1),
);

console.log(
  Object.entries(
    data
      .trim()
      .split("\r\n")
      .map((n) => Number(n))
      .reduce((acc: Record<number, number>, n) => {
        if (n in acc) {
          acc[n] += 1;
        } else {
          acc[n] = 1;
        }
        return acc;
      }, {}),
  )
    .sort(([n1, freq1], [n2, freq2]) => freq1 - freq2)
    .slice(0, 3)
    .reduce((acc, [n, freq]) => parseInt(n) * acc, 1),
);
