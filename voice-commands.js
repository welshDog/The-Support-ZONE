// 🎤 VOICE COMMANDS - Complete Voice UI System for Hyperfocuszone

(function() {
  'use strict';
  
  // Check browser support
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    console.warn('Voice commands not supported in this browser');
    return;
  }
  
  // ===== CONFIGURATION =====
  const config = {
    language: 'en-GB',
    continuous: true,
    interimResults: true,
    maxAlternatives: 1,
    autoRestart: true,
    restartDelay: 1000
  };
  
  // ===== STATE =====
  let recognition = null;
  let isListening = false;
  let restartTimeout = null;
  
  // ===== DOM ELEMENTS =====
  const voiceStatus = document.getElementById('voice-status');
  const voiceIndicator = document.getElementById('voice-indicator');
  const voiceText = document.getElementById('voice-text');
  const toggleVoiceBtn = document.getElementById('toggle-voice');
  
  // ===== VOICE COMMANDS MAP =====
  const commands = {
    // Navigation
    'support': () => scrollToSection('#donation-section', 'Navigating to support options'),
    'donate': () => scrollToSection('#donation-section', 'Opening donation section'),
    'help': () => showAllCommands(),
    'home': () => scrollToSection('.hero', 'Going to top'),
    'join': () => window.open('https://discord.gg/hyperfocuszone', '_blank'),
    'discord': () => window.open('https://discord.gg/hyperfocuszone', '_blank'),
    
    // Accessibility
    'focus mode': () => toggleFocusMode(),
    'focus': () => toggleFocusMode(),
    'high contrast': () => toggleHighContrast(),
    'contrast': () => toggleHighContrast(),
    'dyslexia font': () => toggleDyslexiaFont(),
    'font': () => toggleDyslexiaFont(),
    
    // Tiers
    'warrior': () => clickTierButton('focus-warrior'),
    'elite': () => clickTierButton('elite-agent'),
    'empire': () => clickTierButton('empire-builder'),
    'builder': () => clickTierButton('empire-builder'),
    
    // Quick actions
    'stop listening': () => stopVoiceCommands(),
    'stop': () => stopVoiceCommands(),
    'quiet': () => stopVoiceCommands(),
    'share': () => shareToSocial(),
    'github': () => window.open('https://github.com/welshdog', '_blank')
  };
  
  // ===== INITIALIZE =====
  function init() {
    if (!recognition) {
      recognition = new SpeechRecognition();
      recognition.lang = config.language;
      recognition.continuous = config.continuous;
      recognition.interimResults = config.interimResults;
      recognition.maxAlternatives = config.maxAlternatives;
      
      recognition.onstart = handleStart;
      recognition.onend = handleEnd;
      recognition.onerror = handleError;
      recognition.onresult = handleResult;
    }
    
    // Event listeners
    if (toggleVoiceBtn) {
      toggleVoiceBtn.addEventListener('click', toggleVoiceCommands);
    }
    
    // Auto-start voice commands
    startVoiceCommands();
    
    // Keyboard shortcut (Alt+V to toggle voice)
    document.addEventListener('keydown', (e) => {
      if (e.altKey && e.key === 'v') {
        e.preventDefault();
        toggleVoiceCommands();
      }
    });
  }
  
  // ===== START/STOP FUNCTIONS =====
  function startVoiceCommands() {
    if (!recognition || isListening) return;
    
    try {
      recognition.start();
      updateStatus('listening', 'Listening...', '🎤');
    } catch (error) {
      console.error('Failed to start voice recognition:', error);
      updateStatus('error', 'Voice error', '❌');
    }
  }
  
  function stopVoiceCommands() {
    if (!recognition || !isListening) return;
    
    try {
      recognition.stop();
      isListening = false;
      updateStatus('inactive', 'Voice off', '🔇');
      speakFeedback('Voice commands disabled');
    } catch (error) {
      console.error('Failed to stop voice recognition:', error);
    }
  }
  
  function toggleVoiceCommands() {
    if (isListening) {
      stopVoiceCommands();
    } else {
      startVoiceCommands();
    }
  }
  
  // ===== EVENT HANDLERS =====
  function handleStart() {
    isListening = true;
    updateStatus('listening', 'Listening...', '🎤');
    if (toggleVoiceBtn) {
      toggleVoiceBtn.classList.add('active');
      toggleVoiceBtn.setAttribute('aria-pressed', 'true');
    }
  }
  
  function handleEnd() {
    isListening = false;
    
    // Auto-restart if enabled
    if (config.autoRestart) {
      clearTimeout(restartTimeout);
      restartTimeout = setTimeout(() => {
        if (!isListening) {
          startVoiceCommands();
        }
      }, config.restartDelay);
    } else {
      updateStatus('inactive', 'Voice off', '🔇');
      if (toggleVoiceBtn) {
        toggleVoiceBtn.classList.remove('active');
        toggleVoiceBtn.setAttribute('aria-pressed', 'false');
      }
    }
  }
  
  function handleError(event) {
    console.error('Voice recognition error:', event.error);
    
    const errorMessages = {
      'no-speech': 'No speech detected',
      'audio-capture': 'Mic not available',
      'not-allowed': 'Mic permission denied',
      'network': 'Network error'
    };
    
    const message = errorMessages[event.error] || 'Voice error';
    updateStatus('error', message, '❌');
    
    // Auto-retry on certain errors
    if (['no-speech', 'network'].includes(event.error) && config.autoRestart) {
      setTimeout(startVoiceCommands, config.restartDelay);
    }
  }
  
  function handleResult(event) {
    const results = event.results;
    const lastResult = results[results.length - 1];
    const transcript = lastResult[0].transcript.toLowerCase().trim();
    const isFinal = lastResult.isFinal;
    
    // Show interim results
    if (!isFinal) {
      updateStatus('processing', transcript, '⏳');
      return;
    }
    
    // Process final result
    updateStatus('processing', `Processing: ${transcript}`, '⚡');
    processCommand(transcript);
  }
  
  // ===== COMMAND PROCESSING =====
  function processCommand(transcript) {
    let commandFound = false;
    
    // Check exact matches first
    for (const [keyword, action] of Object.entries(commands)) {
      if (transcript === keyword || transcript.includes(keyword)) {
        commandFound = true;
        try {
          action();
          updateStatus('success', `✅ ${keyword}`, '✅');
          setTimeout(() => {
            updateStatus('listening', 'Listening...', '🎤');
          }, 2000);
        } catch (error) {
          console.error('Command execution error:', error);
          updateStatus('error', 'Command failed', '❌');
        }
        break;
      }
    }
    
    if (!commandFound) {
      updateStatus('error', `Unknown: ${transcript}`, '❓');
      setTimeout(() => {
        updateStatus('listening', 'Listening...', '🎤');
      }, 2000);
    }
  }
  
  // ===== COMMAND ACTIONS =====
  function scrollToSection(selector, message) {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      speakFeedback(message || 'Navigating');
      // Set focus for screen readers
      element.focus();
    }
  }
  
  function toggleFocusMode() {
    document.body.classList.toggle('focus-mode');
    const enabled = document.body.classList.contains('focus-mode');
    speakFeedback(enabled ? 'Focus mode on' : 'Focus mode off');
    
    const btn = document.getElementById('toggle-focus-mode');
    if (btn) {
      btn.classList.toggle('active', enabled);
      btn.setAttribute('aria-pressed', enabled);
    }
  }
  
  function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
    const enabled = document.body.classList.contains('high-contrast');
    speakFeedback(enabled ? 'High contrast on' : 'High contrast off');
    
    const btn = document.getElementById('toggle-high-contrast');
    if (btn) {
      btn.classList.toggle('active', enabled);
      btn.setAttribute('aria-pressed', enabled);
    }
  }
  
  function toggleDyslexiaFont() {
    document.body.classList.toggle('dyslexia-font');
    const enabled = document.body.classList.contains('dyslexia-font');
    speakFeedback(enabled ? 'Dyslexia font enabled' : 'Dyslexia font disabled');
    
    const btn = document.getElementById('toggle-dyslexia-font');
    if (btn) {
      btn.classList.toggle('active', enabled);
      btn.setAttribute('aria-pressed', enabled);
    }
  }
  
  function clickTierButton(tier) {
    const button = document.querySelector(`[data-tier="${tier}"]`);
    if (button) {
      button.click();
      speakFeedback(`Opening ${tier.replace('-', ' ')} tier`);
    }
  }
  
  function shareToSocial() {
    if (navigator.share) {
      navigator.share({
        title: 'Support Hyperfocus Empire',
        text: 'Building neurodivergent-friendly creator tools. Check it out!',
        url: window.location.href
      })
      .then(() => speakFeedback('Shared successfully'))
      .catch(() => speakFeedback('Share cancelled'));
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
        .then(() => speakFeedback('Link copied to clipboard'))
        .catch(() => speakFeedback('Failed to copy link'));
    }
  }
  
  function showAllCommands() {
    const commandList = Object.keys(commands).join(', ');
    const message = `Available commands: ${commandList}`;
    
    // Create temporary modal
    const modal = document.createElement('div');
    modal.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: var(--bg-secondary);
      border: 2px solid var(--neon-purple);
      border-radius: 1rem;
      padding: 2rem;
      max-width: 600px;
      max-height: 80vh;
      overflow-y: auto;
      z-index: 10000;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
    `;
    
    modal.innerHTML = `
      <h2 style="color: var(--neon-purple); margin-bottom: 1rem;">🎤 Voice Commands</h2>
      <ul style="list-style: none; padding: 0;">
        ${Object.keys(commands).map(cmd => 
          `<li style="padding: 0.5rem 0; color: var(--text-secondary);">
            <strong style="color: var(--neon-green);">"${cmd}"</strong>
          </li>`
        ).join('')}
      </ul>
      <button onclick="this.parentElement.remove()" 
              style="margin-top: 1rem; padding: 0.75rem 1.5rem; background: var(--neon-purple); 
                     color: white; border: none; border-radius: 0.5rem; cursor: pointer; 
                     font-weight: 600;">
        Close
      </button>
    `;
    
    document.body.appendChild(modal);
    
    // Auto-remove after 10 seconds
    setTimeout(() => modal.remove(), 10000);
    
    speakFeedback('Showing all voice commands');
  }
  
  // ===== UI UPDATES =====
  function updateStatus(state, text, icon) {
    if (!voiceStatus) return;
    
    voiceStatus.className = `voice-status ${state}`;
    if (voiceText) voiceText.textContent = text;
    if (voiceIndicator) voiceIndicator.textContent = icon;
    
    // Update ARIA live region
    voiceStatus.setAttribute('aria-label', text);
  }
  
  // ===== SPEECH SYNTHESIS (FEEDBACK) =====
  function speakFeedback(text) {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 1.1;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      speechSynthesis.speak(utterance);
    }
  }
  
  // ===== ANALYTICS TRACKING =====
  function trackVoiceCommand(command) {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'voice_command', {
        'event_category': 'Voice UI',
        'event_label': command,
        'value': 1
      });
    }
    
    // Also track in local storage for debugging
    try {
      const history = JSON.parse(localStorage.getItem('voiceHistory') || '[]');
      history.push({
        command: command,
        timestamp: new Date().toISOString()
      });
      // Keep only last 50 commands
      if (history.length > 50) history.shift();
      localStorage.setItem('voiceHistory', JSON.stringify(history));
    } catch (error) {
      console.warn('Failed to save voice history:', error);
    }
  }
  
  // ===== ACCESSIBILITY BUTTON LISTENERS =====
  function setupAccessibilityButtons() {
    const dyslexiaBtn = document.getElementById('toggle-dyslexia-font');
    const contrastBtn = document.getElementById('toggle-high-contrast');
    const focusBtn = document.getElementById('toggle-focus-mode');
    
    if (dyslexiaBtn) {
      dyslexiaBtn.addEventListener('click', toggleDyslexiaFont);
    }
    
    if (contrastBtn) {
      contrastBtn.addEventListener('click', toggleHighContrast);
    }
    
    if (focusBtn) {
      focusBtn.addEventListener('click', toggleFocusMode);
    }
  }
  
  // ===== INITIALIZE ON LOAD =====
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      init();
      setupAccessibilityButtons();
    });
  } else {
    init();
    setupAccessibilityButtons();
  }
  
  // ===== CLEANUP ON PAGE UNLOAD =====
  window.addEventListener('beforeunload', () => {
    if (recognition && isListening) {
      recognition.stop();
    }
    clearTimeout(restartTimeout);
  });
  
  // ===== EXPOSE API FOR EXTERNAL USE =====
  window.HyperfocusVoice = {
    start: startVoiceCommands,
    stop: stopVoiceCommands,
    toggle: toggleVoiceCommands,
    isListening: () => isListening,
    addCommand: (keyword, action) => {
      commands[keyword] = action;
    },
    removeCommand: (keyword) => {
      delete commands[keyword];
    },
    getCommands: () => Object.keys(commands)
  };
  
})();