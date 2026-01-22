# Skills System Setup

This document describes the skills system that has been added to the Lily AI Code Base.

## Overview

The skills system provides modular capabilities that extend the AI coding agent with specialized knowledge, workflows, and tool integrations. Skills are automatically discovered and loaded from the `skills/` directory.

## Installed Skills

### 1. ui-ux-pro-max
- **Source**: Downloaded from [HYYH-code/ui-ux-pro-max-codex](https://github.com/HYYH-code/ui-ux-pro-max-codex)
- **Purpose**: UI/UX design intelligence with 50 styles, 21 palettes, 50 font pairings, 20 charts, and support for 8 different stacks (React, Next.js, Vue, Svelte, SwiftUI, React Native, Flutter, Tailwind)
- **Activation**: Automatically activates when working on UI/UX design, building interfaces, creating components, or reviewing design code

### 2. skill-creator
- **Source**: Created based on [SkillsMP.com](https://skillsmp.com/) standards
- **Purpose**: Guide for creating effective agent skills that extend AI capabilities
- **Activation**: Activates when users want to create new skills or update existing ones

### 3. electron
- **Source**: Created based on popular Electron patterns and best practices
- **Purpose**: Expert guidance for Electron desktop application development
- **Activation**: Activates when building cross-platform desktop apps, working with Electron processes, IPC communication, or packaging apps
- **Covers**: Main process, renderer process, IPC communication, security best practices, window management, native integrations, packaging

### 4. testing
- **Source**: Created with comprehensive testing knowledge
- **Purpose**: Comprehensive testing skills covering unit, integration, and E2E testing
- **Activation**: Activates when writing tests, setting up test frameworks, TDD/BDD, test coverage, or mocking
- **Frameworks**: Jest, Vitest, React Testing Library, Playwright, Cypress, Mocha

## Directory Structure

```
lily/
├── skills/                    # Skills directory
│   ├── ui-ux-pro-max/
│   │   └── SKILL.md
│   ├── skill-creator/
│   │   └── SKILL.md
│   ├── electron/
│   │   └── SKILL.md
│   ├── testing/
│   │   └── SKILL.md
│   └── README.md
└── src/
    └── skills/               # Skills management system
        ├── loader.js         # Loads skills from directory
        ├── registry.js       # Manages skill registry
        └── index.js          # Main entry point
```

## Skills System Architecture

### SkillsLoader
- Discovers and loads skills from the `skills/` directory
- Parses `SKILL.md` files with YAML frontmatter
- Loads optional scripts and data files
- Provides search and query functionality

### SkillsRegistry
- Maintains a registry of available skills
- Tracks skill usage and statistics
- Provides skill recommendation based on context
- Categorizes skills automatically

### SkillsSystem
- Main interface for the skills system
- Initializes and manages both loader and registry
- Provides unified API for skill access
- Handles skill activation logic

## Usage

### In Code

```javascript
import skillsSystem from './src/skills/index.js';

// Initialize (loads all skills)
await skillsSystem.initialize();

// Get recommended skills for context
const recommendations = await skillsSystem.getRecommendedSkills({
  request: "I need to build a React component with good UX"
});

// Get a specific skill
const skill = skillsSystem.getSkill('ui-ux-pro-max');

// Get skill content
const content = skillsSystem.getSkillContent('testing');

// Search skills
const results = skillsSystem.searchSkills('electron');

// Record usage
skillsSystem.recordUsage('ui-ux-pro-max');

// Get statistics
const stats = skillsSystem.getStats();
```

### Skill Format

Each skill follows the standard SKILL.md format:

```markdown
---
name: skill-name
description: "Brief description of when to use this skill"
---

# Skill Name

## When to Use
...

## Workflow
...
```

## Adding New Skills

1. Create a new directory under `skills/`
2. Add a `SKILL.md` file with proper frontmatter
3. Optionally add `scripts/` and `data/` directories
4. The skills system will automatically discover and load it

See `skills/skill-creator/SKILL.md` for detailed guidance.

## Skill Activation

Skills are model-invoked - the AI automatically decides when to use them based on:
- User request context
- Keywords mentioned
- Project type
- Current task

The `shouldActivate()` method in the registry determines if a skill should be used for a given context.

## Testing

To test the skills system:

```javascript
import skillsSystem from './src/skills/index.js';

// Initialize
await skillsSystem.initialize();

// List all skills
console.log(skillsSystem.listSkills());

// Get recommendations
const recs = await skillsSystem.getRecommendedSkills({
  request: "I want to write tests for my React app"
});
console.log(recs);

// Get stats
console.log(skillsSystem.getStats());
```

## Resources

- [SkillsMP.com](https://skillsmp.com/) - Browse 80,000+ community skills
- [SKILL.md Standard](https://github.com/anthropics/skills) - Official specification
- [UI/UX Pro Max Source](https://github.com/HYYH-code/ui-ux-pro-max-codex)
- [Electron Documentation](https://www.electronjs.org/docs)

## Next Steps

1. Integrate skills system into the main AI agent
2. Add skill usage tracking and analytics
3. Create API endpoints for skill management
4. Add skill installation from GitHub
5. Implement skill versioning and updates

## Notes

- Skills are loaded from the `skills/` directory at runtime
- The system uses a simple YAML parser (no external dependencies)
- Skills can include optional scripts and data files
- Skill activation is context-aware and automatic
- Usage statistics are tracked for recommendations
