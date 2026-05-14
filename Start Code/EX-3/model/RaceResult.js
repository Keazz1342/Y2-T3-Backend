import { Duration } from "./Duration.js";
/**
 * This class handles a single race time for a given participant and sport.
 */
export class RaceResult {
  _participantId;
  _sport;
  _time;

  constructor(participantId = "", sport = "", time = new Duration()) {
    this._participantId = participantId;
    this._sport = sport;
    this._time = time;
  }

  get participantId() {
    return this._participantId;
  }

  get sport() {
    return this._sport;
  }

  get time() {
    return this._time;
  }

  toJSON() {
    return {
      participant_id: this.participantId,
      sport: this.sport,
      time: this.time,
    };
  }

  toString() {
    return `${this.participantId} - ${this.sport}: ${this.time.toString()}`;
  }

  static fromObject(obj = {}) {
    return new RaceResult(
      obj.participant_id ?? obj.participantId ?? "",
      obj.sport ?? "",
      new Duration(obj.time?._totalSeconds ?? 0)
    );
  }
}
