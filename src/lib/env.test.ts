import { resolveConfig } from './env';

describe('resolveConfig', () => {
  it('uses .env in development builds (no channel)', () => {
    const config = resolveConfig(null, 'http://192.168.1.5:3000');
    expect(config.success && config.data).toEqual({ appEnv: 'development', apiUrl: 'http://192.168.1.5:3000' });
  });

  it('fails clearly when a development build has no API URL', () => {
    expect(resolveConfig(null, undefined).success).toBe(false);
  });

  it.each(['sit', 'uat', 'production'] as const)('picks the API from the %s channel', (channel) => {
    const config = resolveConfig(channel, 'http://ignored.example.com');
    expect(config.success && config.data.appEnv).toBe(channel);
    expect(config.success && config.data.apiUrl).not.toBe('http://ignored.example.com');
  });

  it('rejects an unknown channel instead of guessing', () => {
    expect(resolveConfig('staging', undefined).success).toBe(false);
  });
});
