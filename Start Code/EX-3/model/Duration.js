export class Duration {
  _totalSeconds;

  constructor(seconds = 0) {
    this._totalSeconds = Number.isFinite(seconds) ? Math.trunc(seconds) : 0;
  }

  static fromMinutesAndSeconds(minutes = 0, seconds = 0) {
    const totalSeconds = Math.trunc(minutes) * 60 + Math.trunc(seconds);
    return new Duration(totalSeconds);
  }

  plus = (other) => {
    if (!(other instanceof Duration)) {
      throw new TypeError("plus() argument must be a Duration");
    }
    return new Duration(this._totalSeconds + other._totalSeconds);
  };

  minus = (other) => {
    if (!(other instanceof Duration)) {
      throw new TypeError("minus() argument must be a Duration");
    }
    return new Duration(Math.max(0, this._totalSeconds - other._totalSeconds));
  };

  toJSON = () => {
    return { _totalSeconds: this._totalSeconds };
  };

  toString = () => {
    const minutes = Math.floor(this._totalSeconds / 60);
    const seconds = this._totalSeconds % 60;
    return `${minutes}m ${seconds}s`;
  };
}
