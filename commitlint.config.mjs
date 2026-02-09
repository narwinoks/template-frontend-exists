const config = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-case": [2, "always", "lower"],
    "type-enum": [
      2,
      "always",
      [
        "feat",    
        "fix",     
        "docs",    
        "style",   
        "refactor", 
        "perf",     
        "test",     
        "chore",    
        "revert",   
      ],
    ],
    "subject-min-length": [2, "always", 3],
  },
};

export default config;