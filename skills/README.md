# Agent Skills

This directory contains skills for the AI coding agent. Skills are modular capabilities that extend the AI assistant with specialized knowledge, workflows, and tool integrations.

## Available Skills

### 1. ui-ux-pro-max
**Description**: UI/UX design intelligence with 50 styles, 21 palettes, 50 font pairings, 20 charts, and 8 stack support.

**When to use**: UI/UX design, building interfaces, creating components, reviewing design code.

**Source**: [HYYH-code/ui-ux-pro-max-codex](https://github.com/HYYH-code/ui-ux-pro-max-codex)

### 2. skill-creator
**Description**: Guide for creating effective agent skills that extend AI capabilities.

**When to use**: Creating new skills, updating existing skills, understanding skill structure.

**Source**: Based on [SkillsMP.com](https://skillsmp.com/) standards

### 3. electron
**Description**: Expert guidance for Electron desktop application development.

**When to use**: Building cross-platform desktop apps, working with Electron main/renderer processes, IPC communication, packaging apps.

**Source**: Based on popular Electron patterns and best practices

### 4. testing
**Description**: Comprehensive testing skills covering unit, integration, and E2E testing.

**When to use**: Writing tests, setting up test frameworks, TDD/BDD, test coverage, mocking.

**Frameworks covered**: Jest, Vitest, React Testing Library, Playwright, Cypress

## Skill Structure

Each skill follows the standard SKILL.md format:

```
skill-name/
├── SKILL.md          # Required: Main skill definition with frontmatter
├── scripts/          # Optional: Executable scripts
├── data/             # Optional: Data files, templates
└── marketplace.json  # Optional: Marketplace metadata
```

## Skill Format

Skills use YAML frontmatter for metadata:

```yaml
---
name: skill-name
description: "Brief description of when to use this skill"
---
```

## Installation

Skills are automatically discovered from this directory. The AI agent will automatically load and use skills based on context and user requests.

## Adding New Skills

1. Create a new directory under `skills/`
2. Add a `SKILL.md` file with proper frontmatter
3. Optionally add scripts, data, or templates
4. Update this README

See the `skill-creator` skill for detailed guidance on creating new skills.

## Skill Activation

Skills are model-invoked - the AI automatically decides when to use them based on:
- User request context
- Keywords mentioned
- Project type
- Current task

## Resources

- [SkillsMP.com](https://skillsmp.com/) - Browse 80,000+ community skills
- [SKILL.md Standard](https://github.com/anthropics/skills) - Official specification
- [Skill Creator Guide](./skill-creator/SKILL.md) - How to create skills

## Maintenance

- Keep skills up to date with best practices
- Review and update examples regularly
- Ensure compatibility with latest frameworks
- Test skill activation and usefulness
