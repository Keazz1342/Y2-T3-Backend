import fs from "fs";
import path from "path";
import { Duration } from "../model/Duration.js";
import { RaceResult } from "../model/RaceResult.js";

/**
 * This class handle the race results management system.
 */
export class RaceResultsService {
  /**
   * The list of race results.
   * @type {Array<RaceResult>}
   * @private
   */
  _raceResults = [];

  constructor(initialResults = []) {
    this._raceResults = Array.isArray(initialResults)
      ? initialResults
      : [];
  }

  get raceResults() {
    return this._raceResults;
  }

  /**
   * Adds a new race result to the race list.
   * @param {RaceResult} result - The race result.
   */
  addRaceResult(result) {
    if (!(result instanceof RaceResult)) {
      throw new TypeError("addRaceResult() argument must be a RaceResult");
    }

    this._raceResults.push(result);
  }

  /**
   * Saves the race results list to a JSON file.
   * @param {string} filePath - The path to the file where data should be saved.
   */
  saveToFile(filePath) {
    const directory = path.dirname(filePath);
    if (directory) {
      fs.mkdirSync(directory, { recursive: true });
    }

    const data = JSON.stringify(this._raceResults, null, 2);
    fs.writeFileSync(filePath, data, "utf-8");
  }

  /**
   * Loads the race results list from a JSON file.
   * @param {string} filePath - The path to the file to load data from.
   * @returns {boolean} True if loading was successful, false otherwise.
   */
  loadFromFile(filePath) {
    try {
      const absolutePath = path.resolve(filePath);
      if (!fs.existsSync(absolutePath)) {
        return false;
      }

      const data = fs.readFileSync(absolutePath, "utf-8");
      const parsed = JSON.parse(data);

      this._raceResults = Array.isArray(parsed)
        ? parsed.map((item) => RaceResult.fromObject(item))
        : [];

      return true;
    } catch (error) {
      return false;
    }
  }

  getParticipants() {
    return [...new Set(this._raceResults.map((item) => item.participantId))];
  }

  getTotalTimeForAllParticipants() {
    return this.getParticipants().reduce((summary, participant) => {
      summary[participant] = this.getTotalTimeForParticipant(participant);
      return summary;
    }, {});
  }

  /**
   * Retrieves the race time for a given participant and sport.
   * @param {string} participantId - Participant ID.
   * @param {string} sport - Sport name.
   * @returns {Duration|null} Duration if found, else null.
   */
  getTimeForParticipant(participantId, sport) {
    const result = this._raceResults.find(
      (item) => item.participantId === participantId && item.sport === sport
    );
    return result ? result.time : null;
  }

  /**
   * Computes the total time for a given participant by summing their race times.
   * @param {string} participantId - The ID of the participant.
   * @returns {Duration|null} The total Duration object if found, otherwise null.
   */
  getTotalTimeForParticipant(participantId) {
    const results = this._raceResults.filter(
      (item) => item.participantId === participantId
    );

    if (results.length === 0) {
      return null;
    }

    return results.reduce(
      (total, current) => total.plus(current.time),
      new Duration(0)
    );
  }
}
