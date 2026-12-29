# Standalone extraction verification

Verified locally on 28 December 2026.

## Extraction checks

CloudNausor was extracted into this independent repository from `WebREdesign/apps/cloudnausor` and the shared source it used. The warm editorial design, 3D delivery-network animation, Engineering and Offshore Staffing divisions, hiring specialisms, independent product directory and all 22 English content URLs were preserved. ViryCloud and Aryvart page implementations, French content, unused ViryCloud animations and workspace imports were removed. Footer ecosystem links remain external references.

| Check                                     | Result                                                                 |
| ----------------------------------------- | ---------------------------------------------------------------------- |
| Self-contained install and lockfile       | Passed (`pnpm@10.33.4`, Node.js `24.x`)                                |
| Source/configuration boundary audit       | Passed: 47 files, no parent imports or workspace dependencies          |
| Installed runtime dependency locations    | All resolve inside this repository                                     |
| ESLint                                    | Passed without warnings                                                |
| TypeScript and generated route types      | Passed                                                                 |
| Unit/component/security/transport tests   | 21 passed                                                              |
| Independent production build              | Passed (28 static/dynamic routes compiled cleanly)                     |
| Browser tests: Chromium, Firefox, WebKit  | 12 passed; none failed, skipped or flaky                               |
| Content routes                            | All 22 English content URLs verified (HTTP 200); `/fr`, `/es` -> 404   |
| Accessibility                             | No axe violations in the tested homepage and contact journeys          |
| Responsive layouts                        | No horizontal overflow at tested 320, 390, 768 and 1440px widths       |
| Divisions, staffing and product filtering | Engineering/staffing links, specialisms and product filters passed     |
| Git exclusions                            | Dependencies, build output, environment files and test results ignored |

The browser suite uses this repository's production server on port 3502 and stops it afterwards. The original preview on port 3002 was preserved. Browser screenshots and the machine-readable report are generated in ignored `test-results/`.

This is local verification, not a production deployment. Configure the contact webhook, have the Privacy Policy and Terms of Service reviewed and set the public canonical origin before public release. No external Git remote was created or pushed.
