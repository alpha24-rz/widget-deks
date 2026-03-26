# Contributing to DevCore Widget

Thank you for your interest in contributing to DevCore Widget! This document provides guidelines and instructions for contributing to the project.

## 📋 Code of Conduct

We are committed to providing a welcoming and inclusive environment. Please:
- Be respectful and constructive
- Welcome diverse perspectives
- Report inappropriate behavior
- Focus on what's best for the community

---

## 🚀 Getting Started

### 1. Fork the Repository

Visit the repository and click "Fork" to create your copy.

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/widget_alpha.git
cd widget_alpha

# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/widget_alpha.git
```

### 2. Setup Development Environment

```bash
# Install dependencies
npm install

# Verify setup
npm run tauri info
```

### 3. Create a Branch

```bash
# Update main branch
git checkout main
git pull upstream main

# Create feature branch
git checkout -b feature/your-feature-name
# or
git checkout -b bugfix/issue-name
```

---

## 📝 Contribution Types

### Bug Reports

**Before creating an issue:**
- [ ] Check existing issues (open & closed)
- [ ] Try latest development version
- [ ] Include reproduction steps

**Create issue with:**
- Clear title describing the bug
- Detailed description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots/videos if applicable
- System info (OS, Node version, etc.)

**Template:**
```markdown
## Description
Brief description of the bug.

## Steps to Reproduce
1. Do this
2. Then do this
3. Bug appears

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## System Info
- OS: Windows 10 / macOS / Linux
- Node: v18.0.0
- npm: v9.0.0
- Rust: 1.70.0

## Screenshots
[If applicable]
```

### Feature Requests

**Discuss before implementing:**
- Creates issue with "enhancement" label
- Describe use case and benefit
- Alternative approaches considered
- Example implementation (optional)

**Template:**
```markdown
## Problem
What problem does this solve?

## Proposed Solution
How would this feature work?

## Use Cases
Who would benefit and why?

## Alternatives Considered
What other approaches exist?

## Additional Context
Any other information?
```

### Documentation

Improvements to docs are always welcome!

- README improvements
- API documentation
- Inline code comments
- Tutorials or guides
- Typo fixes

---

## 💻 Development Workflow

### Making Changes

1. **Create feature branch** (never work on main)

```bash
git checkout -b feature/add-something
```

2. **Make changes** with meaningful commits

```bash
# Write code
# Test locally
git add src/main.js
git commit -m "feat: add new feature"
```

3. **Keep branch updated**

```bash
git fetch upstream
git rebase upstream/main
```

4. **Push to your fork**

```bash
git push origin feature/add-something
```

5. **Create Pull Request**
   - Go to repository
   - Click "Create Pull Request"
   - Fill in PR template
   - Submit for review

### Commit Message Guidelines

Follow conventional commits format:

```
type(scope): subject

body

footer
```

**Types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Code style (no functional change)
- `refactor:` - Code refactoring
- `perf:` - Performance improvement
- `test:` - Test changes
- `chore:` - Build/dependency changes

**Examples:**
```
feat(timer): add custom duration support
fix(storage): prevent data loss on reload
docs(api): add command documentation
refactor(main.js): extract theme logic
```

---

## 🧪 Testing Requirements

All contributions should include testing:

### Manual Testing

- [ ] Feature works as described
- [ ] No existing features broken
- [ ] All themes display correctly
- [ ] Responsive on different window sizes
- [ ] localStorage functions properly
- [ ] No console errors

### Test Coverage

```bash
# Run development
npm run dev

# In another terminal
npm run tauri dev

# Test your changes manually
# Check browser console (F12)
# Use DevTools to inspect state
```

### Specific Tests by Component

**UI Changes:**
- [ ] Element renders correctly
- [ ] Styling applies properly
- [ ] Hover/active states work
- [ ] Animation smooth
- [ ] Responsive layout

**Feature Logic:**
- [ ] Core functionality works
- [ ] Edge cases handled
- [ ] Error handling present
- [ ] Data persists (if applicable)

**Backend Changes:**
- [ ] Rust code compiles without warnings
- [ ] Command returns correct data type
- [ ] Error cases handled
- [ ] Performance acceptable

---

## 📋 Pull Request Process

### Before Submitting PR

1. **Ensure code quality:**

```bash
# Build frontend
npm run build

# Check for TypeScript errors
npm run build

# Format code
npm run format  # if available
```

2. **Update documentation:**
   - Add/update comments for complex logic
   - Update README if adding features
   - Add API docs if adding commands

3. **Test thoroughly:**
   - Run in dev and build modes
   - Test on multiple themes
   - Clear localStorage and test first run
   - Check responsive behavior

### PR Template

```markdown
## Description
Brief description of changes.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation

## Related Issues
Closes #123

## How to Test
1. Step 1
2. Step 2
3. Expected: ...

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] No console errors/warnings
- [ ] Tested on [OS/browser]

## Screenshots
[If UI changes]
```

### Review Process

- Maintainer reviews code
- Discussion on changes if needed
- Requested modifications addressed
- Approval and merge

---

## 🎨 Code Style Guidelines

### JavaScript

```javascript
// ✅ Good
function calculateAge(birthYear) {
  const currentYear = new Date().getFullYear();
  return currentYear - birthYear;
}

// ❌ Avoid
function calc(y) { return new Date().getFullYear() - y; }
```

### Naming Conventions

```javascript
// camelCase for variables, functions
const userCount = 0;
function handleClick() { }

// PascalCase for classes, components
class UserManager { }

// UPPER_SNAKE_CASE for constants
const MAX_ATTEMPTS = 3;
const API_URL = 'https://api.example.com';
```

### Comments

```javascript
// ✅ Good: Explain WHY, not WHAT
// User session expires after 30 minutes of inactivity
const SESSION_TIMEOUT = 30 * 60 * 1000;

// ❌ Avoid: Redundant comments
// Set x to 5
let x = 5;
```

### CSS

```css
/* ✅ Good: Well-organized, clear selectors */
.button {
  padding: 8px 16px;
  border-radius: 4px;
}

.button:hover {
  background-color: var(--accent);
}

/* ❌ Avoid: Nested selectors, magic numbers */
button { padding: 8px 16px; } button:hover { background: #ff5500; }
```

---

## 🔄 Syncing Your Fork

Keep your fork updated with upstream:

```bash
# Fetch latest changes
git fetch upstream

# Rebase your branch
git rebase upstream/main

# Push to your fork
git push origin feature/your-feature -f
```

---

## 🐛 Debugging Tips

### Common Issues

**Merge Conflicts**

```bash
# Review conflicts
git status

# Fix conflicts in editor
# Add resolved files
git add .

# Continue rebase/merge
git rebase --continue
```

**Changes Not Showing**

```bash
# Clear build
npm run clean
rm -rf dist src-tauri/target

# Rebuild
npm run build
npm run tauri build
```

---

## 📚 Resources

- [Main README](README.md) - Project overview
- [Development Guide](DEVELOPMENT.md) - Development setup
- [API Documentation](API.md) - API reference
- [Tauri Docs](https://tauri.app) - Framework documentation

---

## 🎉 Recognition

Contributors are recognized in:
- CONTRIBUTORS.md file
- Project release notes
- GitHub contributors page

---

## Questions?

- **Issues**: Open an issue with questions
- **Discussions**: Use GitHub Discussions
- **Code Review**: Ask questions in PR comments

---

**Thank you for contributing! Your efforts help make DevCore Widget better for everyone.** 🙏

---

**Last Updated: March 25, 2026**