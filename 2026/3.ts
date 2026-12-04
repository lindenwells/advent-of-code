import fs from "node:fs/promises";

const data = await fs.readFile("inputs/3.txt", { encoding: "utf8" });

const data2 = data.trim();

const blah: Array<string> = data2.split("\n");
console.log(`${blah.length} rows`);
console.log(`${blah[0].length} columns`);

const isTree = (input: string) => input === "#";

const checkSquare = (
  length: number,
  index: { row: number; col: number },
  rows: Array<string>,
): boolean => {
  const hasTopLeft = isTree(rows[index.row][index.col]);
  if (!hasTopLeft) return false;

  const hasTopRight = isTree(rows[index.row][index.col + length]);
  if (!hasTopRight) return false;

  return [
    isTree(rows[index.row][index.col]),
    isTree(rows[index.row][index.col + length]),
    isTree(rows[index.row + length]?.[index.col]),
    isTree(rows[index.row + length]?.[index.col + length]),
  ].every((x) => x);
};

const example1: Array<string> = ["#...#", ".....", ".....", ".....", "#...#"];
const example2: Array<string> = ["#.#.#", ".....", "#.#.#", ".....", "#.#.#"];
// console.log(checkSquare(4, { row: 0, col: 0 }, example1));
// console.log(checkSquare(4, { row: 0, col: 1 }, example1));

const checkSquaresOfAllLengths = (
  index: { row: number; col: number },
  rows: Array<string>,
): number => {
  const numRows = rows.length;
  const numCols = rows[0]?.length ?? 0;

  // Only need to check to the right and down, so subtract index from total
  const numRowsToCheck = numRows - index.row;
  const numColsToCheck = numCols - index.col;
  const maxLengthToCheck = Math.min(numRowsToCheck, numColsToCheck);
  if (maxLengthToCheck < 2) return 0;

  let numSquares = 0;
  for (let length = 2; length <= maxLengthToCheck; length++) {
    if (checkSquare(length, index, rows)) {
      numSquares += 1;
    }
  }

  return numSquares;
};

// console.log(checkSquaresOfAllLengths({ row: 0, col: 0 }, example2));
const countAllSquares = (data: Array<string>): number => {
  let numSquares = 0;
  for (let row = 0; row < data.length; row++) {
    for (let col = 0; col < data[0]?.length ?? 0; col++) {
      numSquares += checkSquaresOfAllLengths({ row, col }, data);
    }
  }
  return numSquares;
};

// console.log(countAllSquares(example1));
// console.log(countAllSquares(example2));
console.log(countAllSquares(blah));
