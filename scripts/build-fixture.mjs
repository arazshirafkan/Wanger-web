// Builds the site a second time with every setting filled in, into dist-fixture/. The end-to-end tests
// use it to check what a preview leaves out: canonical links, the sitemap, security.txt and the
// contact form. The addresses are reserved for examples (RFC 2606). Never deploy this build.
import { spawnSync } from 'node:child_process';

const { status } = spawnSync('npm', ['run', 'build'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: {
    ...process.env,
    BUILD_DIR: 'dist-fixture',
    VITE_SITE_URL: 'https://www.example.com',
    VITE_ALLOW_INDEXING: 'true',
    VITE_CONTACT_EMAIL: 'hello@example.com',
    VITE_SECURITY_EMAIL: 'security@example.com',
  },
});
process.exit(status ?? 1);
