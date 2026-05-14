import { fileURLToPath } from "url";
import path from "path";
import { RaceResultsService } from "./service/RaceResultsService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, "data", "raceScores.json");

const raceResultService = new RaceResultsService();
const loaded = raceResultService.loadFromFile(dataPath);

if (!loaded) {
  console.error(`Failed to load race data from ${dataPath}`);
  process.exit(1);
}

console.log("Loaded race results:");
raceResultService.raceResults.forEach((result) => {
  console.log(`- ${result.toString()}`);
});

console.log("\nTotal time by participant:");
const totals = raceResultService.getTotalTimeForAllParticipants();
for (const participant of Object.keys(totals)) {
  console.log(`- ${participant}: ${totals[participant].toString()}`);
}
