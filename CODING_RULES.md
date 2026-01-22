# Coding Rules and Guidelines

## General Principles

### 1. Code Organization
- **Separation of Concerns**: Keep business logic, data access, and presentation layers separate
- **Modularity**: Write small, focused modules that do one thing well
- **DRY (Don't Repeat Yourself)**: Avoid code duplication; extract common functionality into reusable modules

### 2. File Structure
- Follow the established project structure:
  - `backend/` - Node.js backend server
  - `desktop/` - Electron desktop application
- Use consistent naming conventions:
  - Files: `camelCase.js` for JavaScript files
  - Classes: `PascalCase`
  - Functions/Variables: `camelCase`
  - Constants: `UPPER_SNAKE_CASE`

### 3. Backend Architecture (Node.js)

#### Structure
```
backend/
├── src/
│   ├── server.js          # Entry point
│   ├── routes/            # API route definitions
│   ├── controllers/       # Request handlers
│   ├── services/          # Business logic
│   ├── repositories/      # Data access layer
│   └── middleware/        # Express middleware
├── data/                  # Data storage (gitignored)
└── package.json
```

#### Rules
- **Use ES Modules**: Always use `import/export` syntax, not `require()`
- **Async/Await**: Prefer async/await over promises or callbacks
- **Error Handling**: Always use try-catch blocks for async operations
- **Middleware**: Use middleware for cross-cutting concerns (error handling, logging, validation)
- **Controllers**: Keep controllers thin; delegate business logic to services
- **Services**: Contain business logic and orchestrate between repositories
- **Repositories**: Handle all data access operations

#### Example Controller Pattern
```javascript
export class DataController {
  constructor() {
    this.dataService = new DataService();
  }

  getAllData = async (req, res, next) => {
    try {
      const { userId } = req.params;
      const data = await this.dataService.getAllData(userId);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };
}
```

### 4. Desktop Application (Electron)

#### Structure
```
desktop/
├── src/
│   ├── main.js            # Main process
│   ├── preload.js         # Preload script (bridge)
│   └── renderer/          # Renderer process files
│       ├── index.html
│       ├── renderer.js
│       └── styles.css
└── package.json
```

#### Rules
- **Security**: Always use `contextIsolation: true` and `nodeIntegration: false`
- **IPC Communication**: Use `contextBridge` in preload.js to expose safe APIs
- **Main Process**: Handle app lifecycle, window management, and system integration
- **Renderer Process**: Handle UI and user interactions
- **No Direct Node Access**: Renderer process should not directly access Node.js APIs

### 5. Code Style

#### JavaScript/Node.js
- Use **ES6+ features** (arrow functions, destructuring, template literals)
- Use **const** by default, **let** when reassignment is needed, **never var**
- Use **semicolons** consistently
- Use **2 spaces** for indentation
- Maximum line length: **100 characters**
- Use **single quotes** for strings (unless interpolation is needed)

#### Example
```javascript
const fetchUserData = async (userId) => {
  try {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw error;
  }
};
```

### 6. Error Handling

#### Backend
- Always use error handling middleware
- Return consistent error response format:
  ```javascript
  {
    success: false,
    error: {
      message: "Error message",
      ...(dev && { stack: error.stack })
    }
  }
  ```
- Use appropriate HTTP status codes
- Log errors for debugging but don't expose sensitive information

#### Frontend
- Always handle promise rejections
- Show user-friendly error messages
- Log errors to console in development

### 7. API Design

#### RESTful Principles
- Use HTTP methods correctly: GET, POST, PUT, DELETE
- Use plural nouns for resources: `/api/data` not `/api/datum`
- Use consistent response format:
  ```javascript
  {
    success: true,
    data: { ... }
  }
  ```
- Include proper HTTP status codes:
  - 200: Success
  - 201: Created
  - 400: Bad Request
  - 404: Not Found
  - 500: Internal Server Error

### 8. Security

#### Backend
- Use `helmet` for security headers
- Implement rate limiting
- Validate and sanitize all inputs
- Use environment variables for sensitive data (never commit secrets)
- Enable CORS only for trusted origins

#### Desktop App
- Never expose Node.js APIs directly to renderer
- Validate all IPC messages
- Sanitize user inputs before sending to backend

### 9. Data Storage

#### Rules
- Store user data in `backend/data/` directory (gitignored)
- Use JSON files for now (can be migrated to database later)
- Always validate data before saving
- Include timestamps (`createdAt`, `updatedAt`) for all data items
- Use unique IDs for all data items

### 10. Testing

#### Guidelines
- Write tests for critical business logic
- Test error cases, not just happy paths
- Use descriptive test names
- Keep tests independent and isolated

### 11. Documentation

#### Code Comments
- Write self-documenting code (clear variable/function names)
- Add comments for complex logic or business rules
- Use JSDoc for public APIs:
  ```javascript
  /**
   * Fetches all data for a specific user
   * @param {string} userId - The unique user identifier
   * @returns {Promise<Array>} Array of user data items
   */
  ```

#### README Files
- Keep README files updated
- Include setup instructions
- Document environment variables
- Include examples of API usage

### 12. Git Workflow

#### Commit Messages
- Use clear, descriptive commit messages
- Format: `type: description`
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

#### Branching
- `main` - Production-ready code
- `develop` - Development branch
- Feature branches: `feature/description`
- Bug fixes: `fix/description`

### 13. Dependencies

#### Rules
- Keep dependencies up to date
- Use exact versions for critical dependencies in production
- Review and audit dependencies regularly
- Don't add unnecessary dependencies

### 14. Environment Configuration

#### Rules
- Use `.env` files for configuration (never commit them)
- Provide `.env.example` with required variables
- Use different configurations for development and production
- Never hardcode sensitive values

### 15. Performance

#### Guidelines
- Optimize database queries (when using a database)
- Use pagination for large data sets
- Implement caching where appropriate
- Monitor and profile performance bottlenecks

## Code Review Checklist

Before submitting code, ensure:
- [ ] Code follows the project structure
- [ ] Error handling is implemented
- [ ] Security best practices are followed
- [ ] Code is properly formatted
- [ ] No hardcoded secrets or sensitive data
- [ ] Environment variables are documented
- [ ] API responses follow consistent format
- [ ] Comments are added for complex logic
- [ ] Git ignore is properly configured

## Questions or Updates

If you have questions about these rules or need to update them, discuss with the team first before making changes.
