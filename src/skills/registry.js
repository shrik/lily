/**
 * Skills Registry
 * 
 * Maintains a registry of available skills and provides
 * methods to query and manage skills for the AI agent.
 */

class SkillsRegistry {
  constructor() {
    this.skills = new Map();
    this.categories = new Map();
  }

  /**
   * Register a skill
   * @param {Object} skill - Skill object with name, description, etc.
   */
  register(skill) {
    if (!skill.name) {
      throw new Error('Skill must have a name');
    }

    this.skills.set(skill.name, {
      ...skill,
      registeredAt: new Date(),
      usageCount: 0
    });

    // Categorize skill
    if (skill.category) {
      if (!this.categories.has(skill.category)) {
        this.categories.set(skill.category, []);
      }
      this.categories.get(skill.category).push(skill.name);
    }
  }

  /**
   * Get a skill by name
   * @param {string} name - Skill name
   * @returns {Object|undefined} Skill object
   */
  get(name) {
    return this.skills.get(name);
  }

  /**
   * Get all skills
   * @returns {Array<Object>} Array of all skills
   */
  getAll() {
    return Array.from(this.skills.values());
  }

  /**
   * Find skills by keyword
   * @param {string} keyword - Search keyword
   * @returns {Array<Object>} Matching skills
   */
  search(keyword) {
    const lowerKeyword = keyword.toLowerCase();
    const results = [];

    for (const [name, skill] of this.skills) {
      const matchesName = name.toLowerCase().includes(lowerKeyword);
      const matchesDescription = skill.description?.toLowerCase().includes(lowerKeyword);
      const matchesTags = skill.tags?.some(tag => 
        tag.toLowerCase().includes(lowerKeyword)
      );

      if (matchesName || matchesDescription || matchesTags) {
        results.push(skill);
      }
    }

    return results;
  }

  /**
   * Get skills by category
   * @param {string} category - Category name
   * @returns {Array<Object>} Skills in category
   */
  getByCategory(category) {
    const skillNames = this.categories.get(category) || [];
    return skillNames.map(name => this.skills.get(name)).filter(Boolean);
  }

  /**
   * Get all categories
   * @returns {Array<string>} Array of category names
   */
  getCategories() {
    return Array.from(this.categories.keys());
  }

  /**
   * Increment usage count for a skill
   * @param {string} name - Skill name
   */
  incrementUsage(name) {
    const skill = this.skills.get(name);
    if (skill) {
      skill.usageCount = (skill.usageCount || 0) + 1;
      skill.lastUsed = new Date();
    }
  }

  /**
   * Get most used skills
   * @param {number} limit - Maximum number of results
   * @returns {Array<Object>} Most used skills
   */
  getMostUsed(limit = 10) {
    return this.getAll()
      .sort((a, b) => (b.usageCount || 0) - (a.usageCount || 0))
      .slice(0, limit);
  }

  /**
   * Check if skill should be activated based on context
   * @param {string} skillName - Skill name
   * @param {Object} context - Current context (user request, project type, etc.)
   * @returns {boolean} Whether skill should be activated
   */
  shouldActivate(skillName, context = {}) {
    const skill = this.get(skillName);
    if (!skill) return false;

    // Check activation triggers
    if (skill.activationTriggers) {
      const request = (context.request || '').toLowerCase();
      const keywords = skill.activationTriggers.map(t => t.toLowerCase());
      return keywords.some(keyword => request.includes(keyword));
    }

    // Default: check description keywords
    const request = (context.request || '').toLowerCase();
    const description = (skill.description || '').toLowerCase();
    const skillNameLower = skillName.toLowerCase();

    return request.includes(skillNameLower) || 
           description.split(' ').some(word => request.includes(word));
  }

  /**
   * Get recommended skills for context
   * @param {Object} context - Current context
   * @returns {Array<Object>} Recommended skills
   */
  getRecommended(context = {}) {
    const recommendations = [];

    for (const [name, skill] of this.skills) {
      if (this.shouldActivate(name, context)) {
        recommendations.push({
          ...skill,
          matchScore: this.calculateMatchScore(skill, context)
        });
      }
    }

    return recommendations
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 5);
  }

  /**
   * Calculate match score for skill recommendation
   * @param {Object} skill - Skill object
   * @param {Object} context - Current context
   * @returns {number} Match score (0-1)
   */
  calculateMatchScore(skill, context) {
    let score = 0;
    const request = (context.request || '').toLowerCase();
    const description = (skill.description || '').toLowerCase();

    // Exact name match
    if (request.includes(skill.name.toLowerCase())) {
      score += 0.5;
    }

    // Description keyword matches
    const descriptionWords = description.split(' ');
    const requestWords = request.split(' ');
    const matches = requestWords.filter(word => 
      descriptionWords.some(descWord => descWord.includes(word) || word.includes(descWord))
    ).length;
    score += (matches / Math.max(requestWords.length, 1)) * 0.3;

    // Usage frequency bonus
    score += Math.min((skill.usageCount || 0) / 100, 0.2);

    return Math.min(score, 1);
  }

  /**
   * Clear registry
   */
  clear() {
    this.skills.clear();
    this.categories.clear();
  }

  /**
   * Get registry statistics
   * @returns {Object} Statistics object
   */
  getStats() {
    return {
      totalSkills: this.skills.size,
      categories: this.categories.size,
      totalUsage: Array.from(this.skills.values())
        .reduce((sum, skill) => sum + (skill.usageCount || 0), 0),
      mostUsed: this.getMostUsed(5).map(s => ({
        name: s.name,
        usage: s.usageCount || 0
      }))
    };
  }
}

export default SkillsRegistry;
