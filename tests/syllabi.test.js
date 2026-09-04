const { SYLLABI_DATA } = require('../js/data/syllabi');

describe('Syllabi Data Module Unit Tests', () => {
  test('SYLLABI_DATA object is loaded and populated', () => {
    expect(SYLLABI_DATA).toBeDefined();
    expect(typeof SYLLABI_DATA).toBe('object');
    const keys = Object.keys(SYLLABI_DATA);
    expect(keys.length).toBeGreaterThan(0);
  });

  test('Syllabus node entry contains expected fields', () => {
    const firstKey = Object.keys(SYLLABI_DATA)[0];
    const entry = SYLLABI_DATA[firstKey];
    expect(entry).toHaveProperty('id');
    expect(entry).toHaveProperty('title');
    expect(entry).toHaveProperty('category');
    expect(entry).toHaveProperty('syllabusModules');
  });
});
