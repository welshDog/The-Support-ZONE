const { setup, teardown } = require('jest-environment-puppeteer');
const { toMatchImageSnapshot } = require('jest-image-snapshot');
const { resolve } = require('path');
const { execSync } = require('child_process');

// Extend expect with image snapshot matcher
expect.extend({ toMatchImageSnapshot });

describe('Accessibility', () => {
  beforeAll(async () => {
    // Start a local server
    await page.goto('http://localhost:5000');
    
    // Wait for the page to load completely
    await page.waitForSelector('main');
  });

  it('should have no accessibility violations', async () => {
    // Inject axe-core
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    
    // Run accessibility tests
    const results = await page.evaluate(() => {
      return new Promise(resolve => {
        axe.run(document, {
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa', 'best-practice']
          },
          rules: {
            'color-contrast': { enabled: true },
            'landmark-one-main': { enabled: true },
            'page-has-heading-one': { enabled: true },
            'region': { enabled: true }
          }
        }, (err, results) => {
          if (err) throw err;
          resolve(results);
        });
      });
    });

    // Process results
    const violations = results.violations || [];
    
    // Generate helpful error messages
    const violationData = violations.map(violation => ({
      id: violation.id,
      impact: violation.impact,
      description: violation.description,
      help: violation.help,
      helpUrl: violation.helpUrl,
      nodes: violation.nodes.map(node => ({
        target: node.target,
        html: node.html,
        failureSummary: node.failureSummary
      }))
    }));

    // Log detailed information about violations
    if (violationData.length > 0) {
      console.error('Accessibility violations found:', JSON.stringify(violationData, null, 2));
    }

    // Assert no violations
    expect(violations.length).toBe(0);
  });

  it('should maintain consistent visual appearance', async () => {
    // Take a screenshot
    const screenshot = await page.screenshot({ fullPage: true });
    
    // Compare with baseline
    expect(screenshot).toMatchImageSnapshot({
      failureThreshold: 0.01,
      failureThresholdType: 'percent',
      customSnapshotIdentifier: 'homepage'
    });
  });

  it('should be keyboard navigable', async () => {
    // Test tab navigation
    await page.keyboard.press('Tab');
    
    // Check if focus is on the first focusable element
    const firstFocusable = await page.evaluate(() => {
      const focusable = document.querySelector('a[href="#main-content"]');
      return document.activeElement === focusable;
    });
    
    expect(firstFocusable).toBe(true);
  });
});

describe('Voice Commands', () => {
  beforeAll(async () => {
    await page.goto('http://localhost:5000');
    await page.waitForSelector('#voice-status');
  });

  it('should initialize voice commands', async () => {
    const isVoiceReady = await page.evaluate(() => {
      return typeof window.HyperfocusVoice !== 'undefined';
    });
    expect(isVoiceReady).toBe(true);
  });

  it('should respond to help command', async () => {
    // Mock the SpeechRecognition API
    await page.evaluate(() => {
      window.SpeechRecognition = class {
        constructor() {
          this.continuous = true;
          this.interimResults = false;
          this.onresult = null;
          this.onerror = null;
          this.start = () => {
            // Simulate a result
            setTimeout(() => {
              if (this.onresult) {
                this.onresult({
                  results: [{
                    isFinal: true,
                    [0]: {
                      transcript: 'help'
                    }
                  }]
                });
              }
            }, 100);
          };
          this.stop = () => {};
        }
      };
    });

    // Trigger voice command
    const response = await page.evaluate(async () => {
      return new Promise(resolve => {
        const voiceButton = document.getElementById('toggle-voice');
        voiceButton.click();
        
        // Wait for the help message to appear
        setTimeout(() => {
          const voiceText = document.getElementById('voice-text').textContent;
          resolve(voiceText);
        }, 500);
      });
    });

    expect(response).toContain('Available commands');
  });
});

// Setup and teardown
beforeAll(async () => {
  // Start the server if not already running
  try {
    execSync('lsof -i:5000', { stdio: 'ignore' });
  } catch (e) {
    // Port is not in use, start the server
    const serverProcess = exec('npx serve -p 5000');
    serverProcess.stdout.pipe(process.stdout);
    serverProcess.stderr.pipe(process.stderr);
    
    // Wait for server to start
    await new Promise(resolve => setTimeout(resolve, 3000));
  }
});

afterAll(async () => {
  // Stop the server
  try {
    execSync('pkill -f "serve -p 5000"');
  } catch (e) {
    // Server wasn't running
  }
});
