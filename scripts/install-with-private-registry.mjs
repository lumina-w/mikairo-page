import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const token = process.env.NPM_PACKAGES_TOKEN;

if (!token) {
  throw new Error('NPM_PACKAGES_TOKEN is required to install the private @lumina-w package.');
}

const configDir = mkdtempSync(join(tmpdir(), 'mikairo-npm-config-'));
const configPath = join(configDir, 'npmrc');

try {
  writeFileSync(
    configPath,
    `@lumina-w:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${token}\n`,
    { mode: 0o600 },
  );

  const result = spawnSync('pnpm', ['install', '--frozen-lockfile'], {
    stdio: 'inherit',
    env: { ...process.env, NPM_CONFIG_USERCONFIG: configPath },
  });

  if (result.error) throw result.error;
  if (result.status !== 0) process.exitCode = result.status ?? 1;
} finally {
  rmSync(configDir, { recursive: true, force: true });
}
