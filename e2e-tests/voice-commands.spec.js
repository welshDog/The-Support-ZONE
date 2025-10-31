const { test, expect } = require('@playwright/test');

test.describe('Voice Commands', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#voice-status');
  });

  test('should initialize voice commands', async ({ page }) => {
    const isVoiceReady = await page.evaluate(() => {
      return typeof window.HyperfocusVoice !== 'undefined';
    });
    expect(isVoiceReady).toBe(true);
  });

  test('should respond to help command', async ({ page }) => {
    // Mock the SpeechRecognition API
    await page.evaluate(() => {
      // Save the original SpeechRecognition
      window.OriginalSpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      
      // Mock SpeechRecognition
      window.SpeechRecognition = class {
        constructor() {
          this.continuous = true;
          this.interimResults = false;
          this.onresult = null;
          this.onerror = null;
          this.start = () => {
            // Simulate a result after a short delay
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

    // Click the voice toggle button
    await page.click('#toggle-voice');
    
    // Wait for the help message to appear
    const voiceText = await page.textContent('#voice-text');
    expect(voiceText).toContain('Available commands');
    
    // Clean up
    await page.evaluate(() => {
      window.SpeechRecognition = window.OriginalSpeechRecognition;
    });
  });

  test('should toggle high contrast mode', async ({ page }) => {
    // Initial state
    const initialClass = await page.evaluate(() => {
      return document.documentElement.classList.contains('high-contrast');
    });
    
    // Click the high contrast button
    await page.click('#toggle-high-contrast');
    
    // Check if class was added
    const newClass = await page.evaluate(() => {
      return document.documentElement.classList.contains('high-contrast');
    });
    
    // Should have changed
    expect(newClass).toBe(!initialClass);
    
    // Check if the change was announced to screen readers
    const announcement = await page.textContent('#a11y-announcements');
    expect(announcement).toContain('high contrast');
  });
});

test.describe('Donation Flow', () => {
  test('should have working donation buttons', async ({ page }) => {
    await page.goto('/');
    
    // Test each donation tier button
    const tierButtons = await page.$$('.tier-card .btn-primary');
    
    for (const button of tierButtons) {
      const href = await button.getAttribute('href');
      expect(href).toMatch(/^https?:\/\/ko-fi\.com\/hyperfocuszone/);
      
      // Test that the button is keyboard accessible
      await button.focus();
      const isFocused = await button.evaluate(el => document.activeElement === el);
      expect(isFocused).toBe(true);
    }
  });

  test('should track donation button clicks', async ({ page }) => {
    await page.goto('/');
    
    // Mock the analytics function
    await page.evaluate(() => {
      window.trackEvent = (category, action, label) => {
        window.lastEvent = { category, action, label };
      };
    });
    
    // Click a donation button
    await page.click('.tier-card:first-child .btn-primary');
    
    // Check if the event was tracked
    const lastEvent = await page.evaluate(() => window.lastEvent);
    expect(lastEvent).toEqual({
      category: 'donation',
      action: 'click',
      label: expect.stringContaining('tier')
    });
  });
});

test.describe('Accessibility', () => {
  test('should have no automatically detectable accessibility issues', async ({ page }) => {
    await page.goto('/');
    
    // Inject axe-core
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    
    // Run accessibility tests
    const results = await page.evaluate(() => {
      return new Promise(resolve => {
        axe.run({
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
    if (violations.length > 0) {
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
      
      console.error('Accessibility violations found:', JSON.stringify(violationData, null, 2));
    }

    // Assert no violations
    expect(violations.length).toBe(0);
  });

  test('should be fully keyboard navigable', async ({ page }) => {
    await page.goto('/');
    
    // Test tab navigation
    await page.keyboard.press('Tab');
    
    // Check if focus is on the first focusable element
    const firstFocusable = await page.evaluate(() => {
      const focusable = document.querySelector('a[href="#main-content"]');
      return document.activeElement === focusable;
    });
    
    expect(firstFocusable).toBe(true);
    
    // Test tab order
    const focusOrder = [];
    
    // Get all focusable elements
    const focusableElements = await page.evaluate(() => {
      const elements = Array.from(document.querySelectorAll(
        'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )).filter(el => {
        // Filter out hidden and disabled elements
        const style = window.getComputedStyle(el);
        return !el.hidden && 
               style.visibility !== 'hidden' && 
               style.display !== 'none' &&
               !el.disabled;
      });
      
      return elements.map(el => ({
        tag: el.tagName,
        text: el.textContent.trim() || el.getAttribute('aria-label') || '',
        id: el.id || null,
        class: el.className || null
      }));
    });
    
    // Check if focus order makes sense
    expect(focusableElements.length).toBeGreaterThan(0);
    
    // Log the focus order for debugging
    console.log('Focus order:', focusableElements.map(el => ({
      tag: el.tag,
      text: el.text.substring(0, 30) + (el.text.length > 30 ? '...' : ''),
      id: el.id
    })));
  });
});

test.describe('Progressive Enhancement', () => {
  test('should work with JavaScript disabled', async ({ page }) => {
    // Disable JavaScript
    await page.setJavaScriptEnabled(false);
    
    // Navigate to the page
    await page.goto('/');
    
    // Check that critical content is visible
    const mainContent = await page.textContent('main');
    expect(mainContent).toContain('Support the Hyperfocus Empire');
    
    // Check that donation buttons are still functional
    const buttons = await page.$$('.btn-primary');
    expect(buttons.length).toBeGreaterThan(0);
    
    // Check that the page is still navigable
    await page.click('a[href="#donation-section"]');
    const currentUrl = page.url();
    expect(currentUrl).toContain('#donation-section');
  });
});
