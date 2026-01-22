/**
 * Skills Loader
 * 
 * Loads and manages agent skills from the skills directory.
 * Provides functionality to discover, load, and query available skills.
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class SkillsLoader {
  constructor(skillsDir = null) {
    this.skillsDir = skillsDir || path.join(__dirname, '../../skills');
    this.skills = new Map();
  }

  /**
   * Load all skills from the skills directory
   * @returns {Promise<Map<string, Object>>} Map of skill name to skill data
   */
  async loadAllSkills() {
    try {
      const entries = await fs.readdir(this.skillsDir, { withFileTypes: true });
      
      for (const entry of entries) {
        if (entry.isDirectory() && !entry.name.startsWith('.')) {
          await this.loadSkill(entry.name);
        }
      }

      return this.skills;
    } catch (error) {
      console.error('Error loading skills:', error);
      return this.skills;
    }
  }

  /**
   * Load a specific skill by directory name
   * @param {string} skillName - Name of the skill directory
   * @returns {Promise<Object|null>} Skill data or null if not found
   */
  async loadSkill(skillName) {
    try {
      const skillPath = path.join(this.skillsDir, skillName);
      const skillFile = path.join(skillPath, 'SKILL.md');

      // Check if SKILL.md exists
      try {
        await fs.access(skillFile);
      } catch {
        console.warn(`SKILL.md not found for skill: ${skillName}`);
        return null;
      }

      // Read and parse SKILL.md
      const content = await fs.readFile(skillFile, 'utf-8');
      const { frontmatter, body } = this.parseSkillFile(content);

      const skill = {
        name: frontmatter.name || skillName,
        description: frontmatter.description || '',
        path: skillPath,
        content: body,
        frontmatter,
        scripts: await this.loadScripts(skillPath),
        data: await this.loadData(skillPath)
      };

      this.skills.set(skill.name, skill);
      return skill;
    } catch (error) {
      console.error(`Error loading skill ${skillName}:`, error);
      return null;
    }
  }

  /**
   * Parse SKILL.md file to extract frontmatter and body
   * @param {string} content - File content
   * @returns {Object} Object with frontmatter and body
   */
  parseSkillFile(content) {
    const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
    const match = content.match(frontmatterRegex);

    if (match) {
      const frontmatter = this.parseYAML(match[1]);
      const body = match[2].trim();
      return { frontmatter, body };
    }

    // No frontmatter, return entire content as body
    return { frontmatter: {}, body: content.trim() };
  }

  /**
   * Simple YAML parser for frontmatter (handles basic key: value pairs)
   * @param {string} yamlText - YAML text
   * @returns {Object} Parsed object
   */
  parseYAML(yamlText) {
    const result = {};
    const lines = yamlText.split('\n');

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;

      const colonIndex = trimmed.indexOf(':');
      if (colonIndex === -1) continue;

      const key = trimmed.substring(0, colonIndex).trim();
      let value = trimmed.substring(colonIndex + 1).trim();

      // Remove quotes if present
      if ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }

      result[key] = value;
    }

    return result;
  }

  /**
   * Load scripts from skill directory
   * @param {string} skillPath - Path to skill directory
   * @returns {Promise<Array<string>>} Array of script file paths
   */
  async loadScripts(skillPath) {
    const scriptsDir = path.join(skillPath, 'scripts');
    try {
      const files = await fs.readdir(scriptsDir);
      return files.map(file => path.join(scriptsDir, file));
    } catch {
      return [];
    }
  }

  /**
   * Load data files from skill directory
   * @param {string} skillPath - Path to skill directory
   * @returns {Promise<Array<string>>} Array of data file paths
   */
  async loadData(skillPath) {
    const dataDir = path.join(skillPath, 'data');
    try {
      const files = await fs.readdir(dataDir);
      return files.map(file => path.join(dataDir, file));
    } catch {
      return [];
    }
  }

  /**
   * Get a skill by name
   * @param {string} skillName - Name of the skill
   * @returns {Object|undefined} Skill data or undefined
   */
  getSkill(skillName) {
    return this.skills.get(skillName);
  }

  /**
   * Get all loaded skills
   * @returns {Map<string, Object>} Map of all skills
   */
  getAllSkills() {
    return this.skills;
  }

  /**
   * Search skills by keyword in name or description
   * @param {string} keyword - Search keyword
   * @returns {Array<Object>} Array of matching skills
   */
  searchSkills(keyword) {
    const lowerKeyword = keyword.toLowerCase();
    const results = [];

    for (const [name, skill] of this.skills) {
      if (
        name.toLowerCase().includes(lowerKeyword) ||
        skill.description.toLowerCase().includes(lowerKeyword) ||
        skill.content.toLowerCase().includes(lowerKeyword)
      ) {
        results.push(skill);
      }
    }

    return results;
  }

  /**
   * Get skill content as markdown
   * @param {string} skillName - Name of the skill
   * @returns {string|null} Skill content or null
   */
  getSkillContent(skillName) {
    const skill = this.getSkill(skillName);
    return skill ? skill.content : null;
  }

  /**
   * List all skill names
   * @returns {Array<string>} Array of skill names
   */
  listSkillNames() {
    return Array.from(this.skills.keys());
  }
}

export default SkillsLoader;
