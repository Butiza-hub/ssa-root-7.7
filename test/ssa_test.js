const assert = require('assert');
const SSA = require('../js/core/ssa.js');

describe('SSA', () => {

  describe('.isSystemArmed', () => {

    it('returns false when system is disarmed', () => {
      const result = SSA.isSystemArmed(false);
      assert.strictEqual(result, false);
    });

    it('returns true when system is armed', () => {
      const result = SSA.isSystemArmed(true);
      assert.strictEqual(result, true);
    });

  });

  describe('.shouldTriggerAlarm', () => {

    it('returns true when system is armed and zone is breached', () => {
      const result = SSA.shouldTriggerAlarm(true, true);
      assert.strictEqual(result, true);
    });

    it('returns false when system is disarmed', () => {
      const result = SSA.shouldTriggerAlarm(false, true);
      assert.strictEqual(result, false);
    });

    it('returns false when no zone is breached', () => {
      const result = SSA.shouldTriggerAlarm(true, false);
      assert.strictEqual(result, false);
    });

    it('throws error for invalid input types', () => {
      assert.throws(() => {
        SSA.shouldTriggerAlarm('yes', null);
      }, TypeError);
    });

  });

});