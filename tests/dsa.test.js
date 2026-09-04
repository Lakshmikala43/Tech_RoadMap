const { DSA_PROBLEMS_DATA } = require('../js/data/dsa_problems');

describe('DSA Problems Dataset Unit Tests', () => {
  test('DSA_PROBLEMS_DATA array is defined and contains problems', () => {
    expect(Array.isArray(DSA_PROBLEMS_DATA)).toBe(true);
    expect(DSA_PROBLEMS_DATA.length).toBeGreaterThan(0);
  });

  test('DSA problem items contain multi-language code solutions', () => {
    const firstProblem = DSA_PROBLEMS_DATA[0];
    expect(firstProblem).toHaveProperty('id');
    expect(firstProblem).toHaveProperty('title');
    expect(firstProblem).toHaveProperty('solutions');
    expect(firstProblem.solutions).toHaveProperty('javascript');
    expect(firstProblem.solutions).toHaveProperty('python');
  });
});
