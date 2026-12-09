const SSA = {
  isSystemArmed(state) {
    return state;
  },

  shouldTriggerAlarm(isArmed, zoneBreached) {
    if (typeof isArmed !== 'boolean' || typeof zoneBreached !== 'boolean') {
      throw new TypeError('Inputs must be boolean');
    }

    return isArmed && zoneBreached;
  }
};

module.exports = SSA;