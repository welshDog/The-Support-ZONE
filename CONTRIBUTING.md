# Contributing to HyperfocusZone Support Hub

🎉 First off, thanks for taking the time to contribute! 🎉

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Making Changes](#making-changes)
- [Submitting Pull Requests](#submitting-pull-requests)
- [Reporting Issues](#reporting-issues)
- [Accessibility Guidelines](#accessibility-guidelines)
- [Style Guide](#style-guide)
- [License](#license)

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## Getting Started

1. **Fork** the repository on GitHub
2. **Clone** the project to your own machine
3. **Commit** changes to your own branch
4. **Push** your work back up to your fork
5. Submit a **Pull Request** so we can review your changes

### Prerequisites

- Node.js 14+ (for development tools)
- Modern web browser (Chrome, Firefox, Safari, or Edge)
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/hyperfocuszone-support-hub.git
cd hyperfocuszone-support-hub

# Install dependencies (if any)
npm install
```

## Development Workflow

1. Create a new branch for your feature or bugfix:
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b bugfix/issue-number-description
   ```

2. Make your changes following the [style guide](#style-guide)

3. Test your changes:
   - Run the site locally
   - Check for accessibility issues
   - Test in multiple browsers

4. Commit your changes with a descriptive message:
   ```bash
   git commit -m "feat: add new voice command feature"
   # or
   git commit -m "fix: resolve contrast ratio in high contrast mode"
   ```

## Making Changes

### Code Style

- Use semantic HTML5 elements
- Follow BEM naming convention for CSS classes
- Use descriptive variable and function names
- Comment complex logic

### Accessibility

All changes must meet WCAG 2.1 AA standards. Before submitting:

- Run an accessibility audit using browser dev tools
- Test with keyboard navigation
- Verify color contrast ratios
- Ensure proper ARIA attributes are used
- Test with screen readers (VoiceOver, NVDA, or JAWS)

### Testing

1. **Manual Testing**
   - Test in latest versions of Chrome, Firefox, Safari, and Edge
   - Test on mobile devices
   - Test with keyboard navigation

2. **Automated Testing**
   - Run accessibility audits
   - Check console for errors
   - Verify performance metrics

## Submitting Pull Requests

1. Update the README.md with details of changes if needed
2. Ensure your code follows the style guide
3. Include tests if applicable
4. Update documentation if needed
5. Reference any related issues
6. Request review from project maintainers

## Reporting Issues

When creating an issue, please include:

- A clear title and description
- Steps to reproduce the issue
- Expected vs actual behavior
- Browser/device information
- Screenshots if applicable
- Any relevant console errors

## Accessibility Guidelines

### Keyboard Navigation
- All interactive elements must be focusable
- Logical tab order
- Visible focus indicators
- Skip links for main content

### Screen Readers
- Semantic HTML
- Proper heading structure
- ARIA attributes where needed
- Descriptive alt text for images

### Color and Contrast
- Minimum contrast ratio of 4.5:1 for normal text
- 3:1 for large text
- Don't rely solely on color to convey information

## Style Guide

### HTML
- Use semantic elements
- Include proper ARIA attributes
- Use kebab-case for IDs and classes
- Indent with 4 spaces

### CSS
- Use CSS Custom Properties for theming
- Mobile-first approach
- BEM naming convention
- Group related properties
- Add comments for complex layouts

### JavaScript
- Use modern ES6+ syntax
- Use const/let instead of var
- Use arrow functions for callbacks
- Document complex functions with JSDoc

## License

By contributing, you agree that your contributions will be licensed under the project's [MIT License](LICENSE).
