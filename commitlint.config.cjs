// This configuration enforces standards for Git commit messages using the Conventional Commits specification.

module.exports = {
  // 1. Extends
  // Base the configuration on the standard Conventional Commit rules.
  // This enforces types like 'feat', 'fix', 'chore', etc.
  extends: ["@commitlint/config-conventional"],

  // 2. Custom Rules
  rules: {
    // Enforce that a reference/ticket number (VOLT-XXX) MUST be included in the commit message.
    // [2, "never"] means: must throw an error (2) if the reference is absent (never).
    "references-empty": [2, "never"],
  },

  // 3. Parser Preset
  parserPreset: {
    parserOpts: {
      // This prefix defines the required format for linking commits to your
      // internal task tracking system.
      issuePrefixes: ["VOLT-"],
    },
  },
};

/*
 * =========================================
 * EXAMPLES OF VALID COMMIT MESSAGES
 * =========================================
 * * 1. New Feature (feat)
 * feat(VOLT-123): add user authentication flow
 *
 * 2. Bug Fix (fix)
 * fix(VOLT-42): correct off-by-one error in pagination
 *
 * 3. Chore / Maintenance (chore)
 * chore(VOLT-5): update pnpm lockfile and dependencies
 *
 * 4. Documentation (docs)
 * docs(VOLT-1): update README with installation steps
 *
 * 5. Refactor (refactor)
 * refactor(VOLT-99): simplify data fetching hook
 * */
