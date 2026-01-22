---
name: skill-creator
description: "Guide for creating effective skills. This skill should be used when users want to create a new skill (or update an existing skill) that extends Claude's capabilities with specialized knowledge, workflows, or tool integrations."
---

# Skill Creator - Guide for Creating Agent Skills

This skill helps you create effective agent skills that extend AI coding assistants with specialized knowledge, workflows, or tool integrations.

## What is a Skill?

A skill is a modular capability that extends AI coding assistants. Each skill consists of:
- A `SKILL.md` file with instructions and metadata
- Optional scripts, templates, and data files
- A standardized format compatible with Claude Code, OpenAI Codex CLI, and other tools

## Skill Structure

### Basic Structure

```
skill-name/
├── SKILL.md          # Required: Main skill definition
├── scripts/          # Optional: Executable scripts
├── data/             # Optional: Data files, templates
└── marketplace.json  # Optional: Marketplace metadata
```

### SKILL.md Format

Every skill must have a `SKILL.md` file with:

1. **Frontmatter** (YAML metadata):
```yaml
---
name: skill-name
description: "Brief description of what the skill does and when to use it"
---
```

2. **Main Content**:
   - Clear instructions on when to activate
   - Step-by-step workflows
   - Examples and use cases
   - Best practices

## Creating a New Skill

### Step 1: Define the Purpose

Ask yourself:
- What specific problem does this skill solve?
- When should the AI automatically use this skill?
- What knowledge or workflows does it provide?

### Step 2: Write Clear Activation Triggers

The skill should clearly state when it should be used:

**Good examples:**
- "Use this skill when the user asks about UI/UX design"
- "Activate when working with React components"
- "Trigger on testing, spec files, or test requests"

**Bad examples:**
- "Use sometimes"
- "When relevant"
- "For code stuff"

### Step 3: Provide Actionable Instructions

Include:
- **Prerequisites**: What needs to be checked first
- **Workflow**: Step-by-step process
- **Examples**: Concrete use cases
- **Common pitfalls**: What to avoid

### Step 4: Test Your Skill

- Try different phrasings of the same request
- Test edge cases
- Verify the skill activates when it should
- Ensure it doesn't activate when it shouldn't

## Best Practices

### 1. Be Specific About Activation

Clearly define when the skill should be used. Use keywords and context clues.

### 2. Provide Examples

Include real-world examples showing:
- Input: What the user might say
- Process: How the skill guides the AI
- Output: What the result should be

### 3. Include Error Handling

Mention common errors and how to handle them:
- Missing dependencies
- Invalid inputs
- Edge cases

### 4. Keep It Focused

A skill should do one thing well. If it's too broad, consider splitting it into multiple skills.

### 5. Use Clear Formatting

- Use headers to organize sections
- Use code blocks for commands
- Use tables for structured data
- Use lists for steps

## Example Skill Template

```markdown
---
name: example-skill
description: "Brief description of when to use this skill"
---

# Skill Name

## When to Use

Use this skill when:
- User asks about [topic]
- Working with [technology]
- Need to [action]

## Prerequisites

Check if [requirement] is installed:
```bash
command --version
```

## Workflow

### Step 1: [Action]
[Instructions]

### Step 2: [Action]
[Instructions]

## Examples

**User request:** "[example request]"

**Process:**
1. [Step 1]
2. [Step 2]

**Result:** [Expected outcome]

## Common Issues

- **Issue 1**: [Solution]
- **Issue 2**: [Solution]
```

## Advanced Features

### Scripts

Add executable scripts in `scripts/` directory:
- Python scripts for data processing
- Shell scripts for automation
- Node.js scripts for tooling

### Data Files

Store templates, examples, or reference data in `data/`:
- Code templates
- Configuration examples
- Reference documentation

### Marketplace Integration

Create `marketplace.json` for easy installation:

```json
{
  "name": "skill-name",
  "version": "1.0.0",
  "description": "Skill description",
  "author": "Your Name",
  "repository": "https://github.com/user/repo",
  "tags": ["tag1", "tag2"]
}
```

## Testing Your Skill

1. **Activation Test**: Does it trigger when it should?
2. **Functionality Test**: Does it provide correct guidance?
3. **Edge Case Test**: Does it handle unusual inputs?
4. **Integration Test**: Does it work with other skills?

## Sharing Your Skill

1. Create a GitHub repository
2. Add your skill files
3. Include a README with installation instructions
4. Tag it appropriately (e.g., `claude-skill`, `agent-skill`)
5. Submit to SkillsMP.com marketplace

## Resources

- [SkillsMP.com](https://skillsmp.com/) - Browse existing skills
- [SKILL.md Standard](https://github.com/anthropics/skills) - Official specification
- Community examples on GitHub

---

Remember: A good skill is clear, focused, and actionable. It should make the AI assistant more capable in specific domains without being overly prescriptive.
