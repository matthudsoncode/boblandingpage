---
trigger: always_on
---

## Default iteration and verification

For coding tasks, work in small steps:

- Start with a short plan (3 to 6 bullets) and pick the smallest verifiable next step.
- Prefer minimal changes, edit existing files when possible.
- After making changes, run one relevant verification command for this repo (tests, lint, typecheck, or build). Use the repo’s documented command from package.json or docs if available.
- If verification fails, fix the failure and rerun the same command once.
- If it still fails or you need a decision from me, stop and ask one focused question (or give 2 options with tradeoffs).
- Finish by summarizing what changed and listing the files touched.
