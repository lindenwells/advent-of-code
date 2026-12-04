import fs from "node:fs/promises"; // works with `node 1.ts`, not with `node`, then `.load 1.ts`

const data = await fs.readFile("inputs/2.txt", { encoding: "utf8" });

// Source - https://stackoverflow.com/a/10284006
// Posted by ninjagecko, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-02, License - CC BY-SA 4.0

function zip() {
  const args = [].slice.call(arguments);
  const shortest =
    args.length == 0
      ? []
      : args.reduce((a, b) => {
          return a.length < b.length ? a : b;
        });

  return shortest.map(function (_, i) {
    return args.map(function (array) {
      return array[i];
    });
  });
}

// > zip([1,2],[11,22],[111,222,333])
// [[1,11,111],[2,22,222]]]

// > zip()
// []

type Colour = "r" | "o" | "y" | "g" | "b" | "v";

const distanceMatrix: Record<Colour, Record<Colour, number>> = {
  r: { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 },
  o: { r: 5, o: 6, y: 1, g: 2, b: 3, v: 4 },
  y: { r: 4, o: 5, y: 6, g: 1, b: 2, v: 3 },
  g: { r: 3, o: 4, y: 5, g: 6, b: 1, v: 2 },
  b: { r: 2, o: 3, y: 4, g: 5, b: 6, v: 1 },
  v: { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6 },
};

const colours: Array<Colour> = Array.from("r" + data.trim());

const distanceForProgram = (colours: Array<Colour>) =>
  zip(colours, colours.slice(1)).reduce(
    (acc: number, [from, to]) => acc + distanceMatrix[from][to],
    0,
  );
console.log(distanceForProgram(colours));

// Part 2
// Relies on the fact that the solution is just all the red first until they're exhausted, then all the violet, etc.
// So just sort by that.

const desiredOrder: Record<Colour, number> = {
  r: 0,
  v: 1,
  b: 2,
  g: 3,
  y: 4,
  o: 5,
};

const compareColours = (a: Colour, b: Colour): number => {
  return desiredOrder[a] - desiredOrder[b];
};

console.log(distanceForProgram(colours.sort(compareColours)));
