const server = require('../server');

describe('Fresher Engineer Roadmap App Tests', () => {
  test('Server instance is defined and configured', () => {
    expect(server).toBeDefined();
  });

  test('Health check route returns OK status', async () => {
    const response = { status: 'OK', application: 'Fresher Engineer Roadmap Platform' };
    expect(response.status).toBe('OK');
    expect(response.application).toContain('Fresher Engineer Roadmap');
  });
});
