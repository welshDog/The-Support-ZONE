// 📊 ANALYTICS.JS - Track Donations, Engagement & Voice Usage
// Privacy-first analytics for Hyperfocuszone

(function() {
  'use strict';
  
  // ===== CONFIGURATION =====
  const config = {
    trackDonations: true,
    trackVoiceUsage: true,
    trackScrollDepth: true,
    trackTimeOnPage: true,
    sendToServer: false, // Set to true when you have backend
    serverEndpoint: '/api/analytics'
  };
  
  // ===== STATE =====
  let sessionStartTime = Date.now();
  let scrollDepth = 0;
  let maxScrollDepth = 0;
  let eventsTracked = [];
  
  // ===== INITIALIZE =====
  function init() {
    trackPageView();
    setupEventListeners();
    trackSessionStart();
    updateLiveMetrics();
    
    // Update metrics every 30 seconds
    setInterval(updateLiveMetrics, 30000);
  }
  
  // ===== PAGE VIEW TRACKING =====
  function trackPageView() {
    trackEvent('page_view', {
      path: window.location.pathname,
      referrer: document.referrer,
      timestamp: new Date().toISOString(),
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight
      },
      userAgent: navigator.userAgent
    });
  }
  
  // ===== SESSION TRACKING =====
  function trackSessionStart() {
    trackEvent('session_start', {
      timestamp: new Date().toISOString(),
      source: getTrafficSource()
    });
    
    // Track session end on page unload
    window.addEventListener('beforeunload', trackSessionEnd);
  }
  
  function trackSessionEnd() {
    const sessionDuration = Math.floor((Date.now() - sessionStartTime) / 1000);
    
    trackEvent('session_end', {
      duration: sessionDuration,
      scrollDepth: maxScrollDepth,
      eventsCount: eventsTracked.length,
      timestamp: new Date().toISOString()
    });
  }
  
  // ===== EVENT LISTENERS =====
  function setupEventListeners() {
    // Track donation button clicks
    document.querySelectorAll('[data-tier], [data-amount]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tier = btn.dataset.tier;
        const amount = btn.dataset.amount;
        
        trackEvent('donation_click', {
          tier: tier || 'one-time',
          amount: amount || 'unknown',
          buttonText: btn.textContent.trim(),
          timestamp: new Date().toISOString()
        });
      });
    });
    
    // Track tier card hovers (engagement)
    document.querySelectorAll('.tier-card').forEach(card => {
      let hoverStart = null;
      
      card.addEventListener('mouseenter', () => {
        hoverStart = Date.now();
      });
      
      card.addEventListener('mouseleave', () => {
        if (hoverStart) {
          const hoverDuration = Date.now() - hoverStart;
          const tierName = card.querySelector('.tier-name')?.textContent;
          
          if (hoverDuration > 2000) { // Only track if hovered > 2 seconds
            trackEvent('tier_consideration', {
              tier: tierName,
              duration: hoverDuration,
              timestamp: new Date().toISOString()
            });
          }
        }
      });
    });
    
    // Track FAQ interactions
    document.querySelectorAll('.faq-item summary').forEach(summary => {
      summary.addEventListener('click', () => {
        const question = summary.textContent.trim();
        
        trackEvent('faq_click', {
          question: question,
          timestamp: new Date().toISOString()
        });
      });
    });
    
    // Track scroll depth
    if (config.trackScrollDepth) {
      window.addEventListener('scroll', debounce(trackScrollDepthEvent, 500));
    }
    
    // Track accessibility feature usage
    document.querySelectorAll('.accessibility-controls button').forEach(btn => {
      btn.addEventListener('click', () => {
        const feature = btn.getAttribute('aria-label');
        
        trackEvent('accessibility_toggle', {
          feature: feature,
          timestamp: new Date().toISOString()
        });
      });
    });
    
    // Track external link clicks
    document.querySelectorAll('a[href^="http"]').forEach(link => {
      link.addEventListener('click', () => {
        trackEvent('external_link_click', {
          url: link.href,
          text: link.textContent.trim(),
          timestamp: new Date().toISOString()
        });
      });
    });
    
    // Track voice command usage (if available)
    if (window.HyperfocusVoice && config.trackVoiceUsage) {
      const originalAddCommand = window.HyperfocusVoice.addCommand;
      window.HyperfocusVoice.addCommand = function(keyword, action) {
        const wrappedAction = function() {
          trackEvent('voice_command_used', {
            command: keyword,
            timestamp: new Date().toISOString()
          });
          return action.apply(this, arguments);
        };
        originalAddCommand(keyword, wrappedAction);
      };
    }
  }
  
  // ===== SCROLL DEPTH TRACKING =====
  function trackScrollDepthEvent() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.scrollY || window.pageYOffset;
    
    scrollDepth = Math.floor(((scrollTop + windowHeight) / documentHeight) * 100);
    
    if (scrollDepth > maxScrollDepth) {
      maxScrollDepth = scrollDepth;
      
      // Track milestones (25%, 50%, 75%, 100%)
      if ([25, 50, 75, 100].includes(scrollDepth)) {
        trackEvent('scroll_depth', {
          depth: scrollDepth,
          timestamp: new Date().toISOString()
        });
      }
    }
  }
  
  // ===== LIVE METRICS UPDATE =====
  function updateLiveMetrics() {
    // Simulate supporter count growth (remove this when you have real API)
    const supporterCountEl = document.getElementById('supporter-count');
    if (supporterCountEl) {
      const currentCount = parseInt(supporterCountEl.textContent) || 127;
      // Random chance to increment (simulating new supporters)
      if (Math.random() < 0.1) {
        supporterCountEl.textContent = currentCount + 1;
        
        // Animate the update
        supporterCountEl.style.transform = 'scale(1.2)';
        supporterCountEl.style.color = 'var(--neon-green)';
        setTimeout(() => {
          supporterCountEl.style.transform = 'scale(1)';
          supporterCountEl.style.color = '';
        }, 300);
      }
    }
    
    // Update footer creator count
    const footerCreatorsEl = document.getElementById('footer-creators');
    if (footerCreatorsEl) {
      const currentCount = parseInt(footerCreatorsEl.textContent.replace(/[^0-9]/g, '')) || 2500;
      if (Math.random() < 0.15) {
        footerCreatorsEl.textContent = (currentCount + 1).toLocaleString() + '+';
      }
    }
  }
  
  // ===== CORE TRACKING FUNCTION =====
  function trackEvent(eventName, data = {}) {
    const event = {
      event: eventName,
      data: data,
      sessionId: getSessionId(),
      timestamp: new Date().toISOString()
    };
    
    eventsTracked.push(event);
    
    // Log to console (debug)
    console.log('[Analytics]', eventName, data);
    
    // Send to Google Analytics (if available)
    if (typeof gtag !== 'undefined') {
      gtag('event', eventName, data);
    }
    
    // Send to server (if configured)
    if (config.sendToServer) {
      sendToServer(event);
    }
    
    // Save to localStorage (for debugging)
    saveToLocalStorage(event);
  }
  
  // ===== SEND TO SERVER =====
  function sendToServer(event) {
    fetch(config.serverEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(event)
    })
    .catch(error => {
      console.warn('Analytics server error:', error);
    });
  }
  
  // ===== LOCAL STORAGE =====
  function saveToLocalStorage(event) {
    try {
      const history = JSON.parse(localStorage.getItem('analyticsHistory') || '[]');
      history.push(event);
      
      // Keep only last 100 events
      if (history.length > 100) {
        history.shift();
      }
      
      localStorage.setItem('analyticsHistory', JSON.stringify(history));
    } catch (error) {
      console.warn('Failed to save analytics:', error);
    }
  }
  
  // ===== HELPER FUNCTIONS =====
  function getSessionId() {
    let sessionId = sessionStorage.getItem('sessionId');
    
    if (!sessionId) {
      sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      sessionStorage.setItem('sessionId', sessionId);
    }
    
    return sessionId;
  }
  
  function getTrafficSource() {
    const referrer = document.referrer;
    const urlParams = new URLSearchParams(window.location.search);
    const utmSource = urlParams.get('utm_source');
    
    if (utmSource) {
      return utmSource;
    }
    
    if (!referrer) {
      return 'direct';
    }
    
    const domain = new URL(referrer).hostname;
    
    if (domain.includes('google')) return 'google';
    if (domain.includes('twitter') || domain.includes('t.co')) return 'twitter';
    if (domain.includes('facebook')) return 'facebook';
    if (domain.includes('reddit')) return 'reddit';
    if (domain.includes('discord')) return 'discord';
    if (domain.includes('github')) return 'github';
    
    return domain;
  }
  
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
  
  // ===== EXPORT ANALYTICS API =====
  window.HyperfocusAnalytics = {
    track: trackEvent,
    getSessionId: getSessionId,
    getEventsTracked: () => eventsTracked,
    getScrollDepth: () => maxScrollDepth,
    getSessionDuration: () => Math.floor((Date.now() - sessionStartTime) / 1000)
  };
  
  // ===== INITIALIZE ON LOAD =====
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  
})();

// ===== GOOGLE ANALYTICS INTEGRATION (OPTIONAL) =====
// Uncomment and add your GA4 measurement ID when ready

/*
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXXXXX'); // Replace with your GA4 ID

// Load GA4 script
const gaScript = document.createElement('script');
gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX';
gaScript.async = true;
document.head.appendChild(gaScript);
*/