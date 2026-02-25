import { writeFileSync } from "fs";

const items = ["iPhone", "iPad", "MacBook", "iMac", "Apple Watch", "AirPods"];

const models = [
  "iPhone 15 Pro",
  "iPhone 14",
  "iPad Air",
  "iPad Pro",
  "MacBook Air M2",
  "MacBook Pro 14",
  "iMac 24",
  "Apple Watch Series 9",
  "AirPods Pro",
];

const storageOptions = ["64GB", "128GB", "256GB", "512GB", "1TB"];

// ### genearte Appl Testdaten

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomYear() {
  const currentYear = new Date().getFullYear();
  return Number(Math.floor(Math.random() * 30) + (currentYear - 30));
}

function getRandomPrice() {
  return Number(Math.random() * 2000 + 500).toFixed(2);
}

function generateInsertItems(count) {
  let inserts = "";
  for (let i = 0; i < count; i++) {
    //const item = `Vehicle ${i + 1}`;
    const item = getRandomItem(items);
    //const brand = getRandomItem(brands);
    const model = getRandomItem(models);
    const storage = getRandomItem(storageOptions);
    const year = getRandomYear();
    const price = getRandomPrice();

    inserts += `INSERT INTO products (item, model,storage, year, price) VALUES ('${item}', '${model}', '${storage}',  ${year}, ${price});\n`;
  }
  return inserts;
}

const insertStatements = generateInsertItems(1000);
writeFileSync("inserts.sql", insertStatements);
console.log("Generated 10 insert statements in inserts.sql");
