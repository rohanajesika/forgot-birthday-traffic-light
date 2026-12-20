// A Traffic Light With a Credit Card
// One-line excuse, under the 200-character gate. The confessor did
// not forget: he tried to order the cake, the shop's robot test
// rejected him three times, and the bakery now believes a traffic
// light tried to pay by card. That picture is the whole excuse.

import { mkdirSync, writeFileSync } from "node:fs";

const failedTests = 3;
const shop = "bakery";
const mistakenFor = "a traffic light holding a credit card";

const excuse =
  "I didn't forget — I tried to order your cake, failed " +
  "'I'm not a robot' " +
  (failedTests === 3 ? "three" : String(failedTests)) +
  " times, and now the " + shop + " is convinced I'm " +
  mistakenFor + ".";

if (excuse.length < 1 || excuse.length > 200) {
  throw new Error("excuse outside 1-200 characters: " + excuse.length);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must stay on one line");
}
if (!excuse.includes("traffic light") || !excuse.includes("credit card")) {
  throw new Error("the bakery must picture the traffic light paying");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log("wrote " + (excuse.length + 1) + " chars");
