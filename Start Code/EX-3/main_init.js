import { fileURLToPath } from "url";
import path from "path";
import { Duration } from "./model/Duration.js";
import { RaceResultsService } from "./service/RaceResultsService.js";
import { RaceResult } from "./model/RaceResult.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, "data", "raceScores.json");

const raceResultService = new RaceResultsService();

raceResultService.addRaceResult(new RaceResult("participant1", "swim", Duration.fromMinutesAndSeconds(2, 30)));
raceResultService.addRaceResult(new RaceResult("participant1", "run", Duration.fromMinutesAndSeconds(1, 45)));
raceResultService.addRaceResult(new RaceResult("participant2", "swim", Duration.fromMinutesAndSeconds(3, 15)));

raceResultService.saveToFile(dataPath);
console.log(`Saved ${raceResultService.raceResults.length} race results to ${dataPath}`);

const participantId = "participant1";
const totalTime = raceResultService.getTotalTimeForParticipant(participantId);
console.log(`${participantId} total time: ${totalTime ? totalTime.toString() : "not found"}`);

console.log("All saved race results:");
raceResultService.raceResults.forEach((result) => console.log(`- ${result.toString()}`));

