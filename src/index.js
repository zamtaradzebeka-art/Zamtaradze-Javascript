import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

async function checkNumber() {
  const raw = await rl.question("Please enter a number: ");
  const number = Number(raw.trim());

  if (!Number.isNaN(number) && number > 7) {
    console.log("Hello");
  }
}

async function checkName() {
  const name = (await rl.question("Please enter a name: ")).trim();

  if (name === "John") {
    console.log("Hello, John");
  } else {
    console.log("There is no such name");
  }
}

async function filterArray() {
  const raw = await rl.question(
    "Please enter numbers separated by commas (3 or more): ",
  );

  const numbers = raw
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item !== "")
    .map(Number)
    .filter((num) => !Number.isNaN(num));

  const result = numbers.filter((num) => num % 3 === 0);
  console.log("Elements divisible by 3:", result);
  return result;
}

async function main() {
  try {
    await checkNumber();
    await checkName();
    await filterArray();
  } finally {
    rl.close();
  }
}

main();
