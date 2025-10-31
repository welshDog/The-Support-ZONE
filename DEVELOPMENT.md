# 🛠 Development Guide

This document contains all the information developers need to work on the Hyperfocus Empire support platform.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm 8+
- Git
- Modern browser (Chrome/Edge/Firefox latest)

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/hyperfocus-empire.git
   cd hyperfocus-empire
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```
   This will start a local server at `http://localhost:3000`

## 🏗 Project Structure

```
.
├── public/                  # Static files
│   ├── icons/              # App icons and favicons
│   ├── manifest.json       # PWA manifest
│   └── sw.js              # Service Worker
├── scripts/                # Build and utility scripts
├── src/
│   ├── css/               # CSS files
│   ├── js/                # JavaScript modules
│   └── index.html         # Main HTML file
├── .github/               # GitHub workflows
├── .htaccess              # Apache server config
├── CODE_OF_CONDUCT.md     # Community guidelines
├── CONTRIBUTING.md        # Contribution guide
├── README.md              # Project overview
└── package.json           # Project configuration
```

## 🧪 Testing

### Run Tests
```bash
# Run all tests
npm test

# Run accessibility tests
npm run test:a11y

# Run performance audit
npm run audit
```

### Testing Voice Commands
1. Open the site in Chrome/Edge
2. Click the microphone button or say "activate voice"
3. Try these commands:
   - "help" - Show all commands
   - "donate" - Jump to donation section
   - "focus mode" - Toggle focus mode
   - "high contrast" - Toggle high contrast mode

## 🛠 Build Process

### Generate Icons
```bash
npm run generate:icons
```

### Optimize Images
```bash
npm run optimize:images
```

### Build for Production
```bash
npm run build
```
This will:
1. Generate optimized icons
2. Optimize images
3. Minify CSS and JS
4. Generate service worker

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import repository in Vercel
3. Automatic deployments on push to main

### Manual Deployment
1. Build the project: `npm run build`
2. Upload contents of `dist/` to your hosting provider

## 🔍 Code Quality

### Linting
```bash
# Check for issues
npm run lint

# Auto-fix issues
npm run lint:fix
```

### Accessibility
- Run `npm run test:a11y` to check for accessibility issues
- Follow WCAG 2.1 AA guidelines
- Test with screen readers (NVDA, VoiceOver)
- Ensure keyboard navigation works

## 📝 Git Workflow

### Branch Naming
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation changes
- `refactor/` - Code refactoring
- `chore/` - Build process or tooling changes

### Commit Message Format
```
<type>(<scope>): <subject>

[optional body]

[optional footer(s)]
```

**Types**:
- feat: New feature
- fix: Bug fix
- docs: Documentation changes
- style: Code style changes
- refactor: Code changes that don't fix bugs or add features
- perf: Performance improvements
- test: Adding or modifying tests
- chore: Maintenance tasks

## 🛡 Security

### Reporting Security Issues
Please report security issues to security@hyperfocusempire.com

### Security Best Practices
- Never commit sensitive data (API keys, tokens)
- Keep dependencies up to date
- Use HTTPS for all external resources
- Follow OWASP security guidelines

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
