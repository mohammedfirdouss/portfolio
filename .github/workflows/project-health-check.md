---
description: Weekly check that every project on the site still points at a live, maintained GitHub repo.

on:
  schedule: weekly
  workflow_dispatch:

permissions:
  contents: read
  issues: read
  pull-requests: read

engine: copilot

tools:
  github:
    toolsets: [repos]

safe-outputs:
  create-pull-request:
    title-prefix: "[project health] "
    draft: true
  create-issue:
    title-prefix: "[project health] "

timeout-minutes: 15
max-ai-credits: 200
---

# Project health check

You maintain the portfolio site in this repository. Each project page is an MDX file in `content/projects/`, and its frontmatter has a `repository:` field (`owner/name`) and a `published:` field.

## Steps

1. Read every file in `content/projects/*.mdx` where `published: true`, and collect each `repository:` value.
2. Use the GitHub tools to look up each repository and record whether it:
   - **is missing** (not found, deleted or made private),
   - **is archived**, or
   - **is stale** (no push in the last 12 months).
3. Decide what to do:
   - **Missing repos:** open one draft pull request that sets `published: false` on those project files. Don't delete files. The owner may want to keep the write-up.
   - **Archived or stale repos:** don't change files. Mention them in the pull request body, or open one issue listing them if no pull request is needed.
   - **Nothing found:** do nothing and create no output.

## Rules

- Only call a repo missing when the lookup clearly says it doesn't exist. If a call fails, is rate-limited or is ambiguous, treat the repo as fine.
- Every pull request or issue body must include a table of every repository checked, with its status, last push date, and the project file it came from.
