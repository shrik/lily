/**
 * Skills System
 * 
 * Main entry point for the skills system.
 * Provides a unified interface for loading and managing agent skills.
 */

import SkillsLoader from './loader.js';
import SkillsRegistry from './registry.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class SkillsSystem {
  constructor(skillsDir = null) {
    this.loader = new SkillsLoader(skillsDir);
    this.registry = new SkillsRegistry();
    this.initialized = false;
  }

  /**
   * Initialize the skills system
   * Loads all skills and registers them
   */
  async initialize() {
    if (this.initialized) {
      return;
    }

    try {
      // Load all skills from directory
      const skills = await this.loader.loadAllSkills();

      // Register each skill
      for (const [name, skill] of skills) {
        this.registry.register({
          name: skill.name,
          description: skill.description,
          content: skill.content,
          path: skill.path,
          scripts: skill.scripts,
          data: skill.data,
          frontmatter: skill.frontmatter,
          category: this.inferCategory(skill)
        });
      }

      this.initialized = true;
      console.log(`Loaded ${skills.size} skills`);
    } catch (error) {
      console.error('Error initializing skills system:', error);
      throw error;
    }
  }

  /**
   * Infer category from skill name or description
   * @param {Object} skill - Skill object
   * @returns {string} Category name
   */
  inferCategory(skill) {
    const name = skill.name.toLowerCase();
    const description = (skill.description || '').toLowerCase();

    if (name.includes('test') || description.includes('test')) {
      return 'testing';
    }
    if (name.includes('ui') || name.includes('ux') || description.includes('design')) {
      return 'design';
    }
    if (name.includes('electron') || description.includes('desktop')) {
      return 'desktop';
    }
    if (name.includes('skill') && name.includes('creator')) {
      return 'meta';
    }

    return 'general';
  }

  /**
   * Get recommended skills for a given context
   * @param {Object} context - Context object with user request, project type, etc.
   * @returns {Promise<Array<Object>>} Recommended skills
   */
  async getRecommendedSkills(context = {}) {
    if (!this.initialized) {
      await this.initialize();
    }

    return this.registry.getRecommended(context);
  }

  /**
   * Get a specific skill
   * @param {string} skillName - Name of the skill
   * @returns {Object|undefined} Skill object
   */
  getSkill(skillName) {
    return this.registry.get(skillName) || this.loader.getSkill(skillName);
  }

  /**
   * Get skill content
   * @param {string} skillName - Name of the skill
   * @returns {string|null} Skill content as markdown
   */
  getSkillContent(skillName) {
    const skill = this.getSkill(skillName);
    if (skill && skill.content) {
      return skill.content;
    }
    return this.loader.getSkillContent(skillName);
  }

  /**
   * Search skills
   * @param {string} keyword - Search keyword
   * @returns {Array<Object>} Matching skills
   */
  searchSkills(keyword) {
    return this.registry.search(keyword);
  }

  /**
   * Get all skills
   * @returns {Array<Object>} All registered skills
   */
  getAllSkills() {
    return this.registry.getAll();
  }

  /**
   * Check if skill should be activated
   * @param {string} skillName - Skill name
   * @param {Object} context - Current context
   * @returns {boolean} Whether to activate
   */
  shouldActivate(skillName, context = {}) {
    return this.registry.shouldActivate(skillName, context);
  }

  /**
   * Record skill usage
   * @param {string} skillName - Skill name
   */
  recordUsage(skillName) {
    this.registry.incrementUsage(skillName);
  }

  /**
   * Get system statistics
   * @returns {Object} Statistics
   */
  getStats() {
    return this.registry.getStats();
  }

  /**
   * List all available skill names
   * @returns {Array<string>} Skill names
   */
  listSkills() {
    return this.registry.getAll().map(s => s.name);
  }
}

// Create singleton instance
const skillsSystem = new SkillsSystem(
  path.join(__dirname, '../../skills')
);

export default skillsSystem;
export { SkillsLoader, SkillsRegistry, SkillsSystem };
