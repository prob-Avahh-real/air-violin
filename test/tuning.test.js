const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const protocol = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'protocol', 'air-violin.json'), 'utf8')
);

describe('air-violin protocol', () => {
  it('uses GDAE open strings', () => {
    assert.equal(protocol.tuning, 'GDAE');
    assert.deepEqual(
      protocol.open_strings.map((s) => s.id),
      ['G', 'D', 'A', 'E']
    );
  });

  it('has A440 on the A string', () => {
    const a = protocol.open_strings.find((s) => s.id === 'A');
    assert.equal(a.freq, 440);
    assert.equal(a.midi, 69);
  });

  it('maps ring/cane gestures to violin actions', () => {
    assert.equal(protocol.gestures.ring.tilt_left.action, 'prev_string');
    assert.equal(protocol.gestures.ring.tilt_right.action, 'next_string');
    assert.equal(protocol.gestures.cane.swing.action, 'bow');
    assert.equal(protocol.gestures.cane.tap.action, 'pizzicato');
  });

  it('keeps wearable thresholds consistent with other air instruments', () => {
    assert.equal(protocol.gestures.ring.tilt_left.threshold_deg, 5);
    assert.equal(protocol.gestures.ring.shake.threshold_deg, 20);
    assert.equal(protocol.gestures.cane.swing.threshold, 3);
    assert.equal(protocol.gestures.cane.tap.accel_spike, 8);
  });
});

describe('air-violin HTML core', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

  it('includes brand and watch media query', () => {
    assert.match(html, /空气小提琴/);
    assert.match(html, /max-width:\s*280px/);
    assert.match(html, /max-height:\s*300px/);
  });

  it('wires ring and cane handlers', () => {
    assert.match(html, /DeviceOrientationEvent/);
    assert.match(html, /DeviceMotionEvent/);
    assert.match(html, /pizzicato/);
  });
});
