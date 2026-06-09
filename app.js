/**
 * Aura Workspace Landing Page Scripts
 * Includes theme toggle, mobile menu, FAQ accordion, pricing billing toggle,
 * newsletter form validation, and interactive agent simulation network drawing.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. Navigation and Scroll Logic
     ========================================================================== */
  const header = document.getElementById('main-header');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  window.addEventListener('scroll', () => {
    // Add backdrop glow/shadow to header on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Toggle Scroll-to-top button visibility
    if (window.scrollY > 600) {
      scrollTopBtn.style.opacity = '1';
      scrollTopBtn.style.pointerEvents = 'auto';
    } else {
      scrollTopBtn.style.opacity = '0';
      scrollTopBtn.style.pointerEvents = 'none';
    }
  });

  // Scroll to top execution
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  /* ==========================================================================
     2. Mobile Menu Toggle
     ========================================================================== */
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-item-link');

  mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-open');
    const icon = mobileMenuToggle.querySelector('i');
    if (navMenu.classList.contains('mobile-open')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-xmark');
    } else {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
  });

  // Close mobile drawer when link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('mobile-open')) {
        navMenu.classList.remove('mobile-open');
        mobileMenuToggle.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
      }
    });
  });

  /* ==========================================================================
     3. Theme Switcher (Dark / Light Mode)
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = themeToggleBtn.querySelector('i');
  
  // Check user saved theme preference or system preference
  const savedTheme = localStorage.getItem('aura-theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

  if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
    enableLightTheme();
  } else {
    enableDarkTheme();
  }

  themeToggleBtn.addEventListener('click', () => {
    if (document.body.classList.contains('dark-theme')) {
      enableLightTheme();
    } else {
      enableDarkTheme();
    }
  });

  function enableLightTheme() {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
    localStorage.setItem('aura-theme', 'light');
  }

  function enableDarkTheme() {
    document.body.classList.remove('light-theme');
    document.body.classList.add('dark-theme');
    themeIcon.classList.replace('fa-sun', 'fa-moon');
    localStorage.setItem('aura-theme', 'dark');
  }

  /* ==========================================================================
     4. Interactive live Simulator Panel Logic
     ========================================================================== */
  const agentToggles = document.querySelectorAll('.agent-toggle-btn');
  const logOutput = document.getElementById('log-output-container');
  const networkCanvas = document.getElementById('network-canvas');

  const agentMessages = {
    designer: {
      deploy: "[Designer] Joined canvas workspace. Initializing UI Layout templates...",
      stop: "[Designer] Left canvas. Current UI mocks cached in workspace branch.",
      nodeText: "Designing layout v3.2...",
      standbyText: "Awaiting design prompt"
    },
    developer: {
      deploy: "[Developer] Connected to workspace container. Staging repository builds...",
      stop: "[Developer] Agent connection closed. Commits pushed to staging main.",
      nodeText: "Building component pack...",
      standbyText: "Standby for commit specs"
    },
    copywriter: {
      deploy: "[Copywriter] Copy editor agent initialized. Creating taglines...",
      stop: "[Copywriter] Copywriter recalled. Sandbox texts exported to markdown.",
      nodeText: "Drafting CTA copy...",
      standbyText: "Standby for context input"
    },
    analyst: {
      deploy: "[Analyst] Analytics sync complete. Compiling real-time dashboard stats...",
      stop: "[Analyst] Analyst disconnected. Metrics report saved to logs directory.",
      nodeText: "Analyzing system traffic...",
      standbyText: "Awaiting database hooks"
    }
  };

  // Toggle buttons logic
  agentToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const agent = toggle.getAttribute('data-agent');
      const node = document.getElementById(`node-${agent}`);
      const line = document.getElementById(`line-${agent}`);
      
      toggle.classList.toggle('active');
      const isActive = toggle.classList.contains('active');

      if (isActive) {
        node.classList.add('active');
        line.classList.add('active');
        node.querySelector('.node-activity').textContent = agentMessages[agent].nodeText;
        writeLog(agentMessages[agent].deploy, `text-${toggle.getAttribute('data-agent') === 'copywriter' ? 'orange' : toggle.getAttribute('data-agent') === 'analyst' ? 'pink' : toggle.getAttribute('data-agent')}`);
      } else {
        node.classList.remove('active');
        line.classList.remove('active');
        node.querySelector('.node-activity').textContent = "Dormant";
        writeLog(agentMessages[agent].stop, "text-system");
      }
    });
  });

  function writeLog(text, className) {
    const logLine = document.createElement('div');
    logLine.className = `log-line ${className}`;
    
    // Add current timestamp for high fidelity log output
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    logLine.textContent = `[${timeStr}] ${text}`;
    
    logOutput.appendChild(logLine);
    logOutput.scrollTop = logOutput.scrollHeight;
  }

  // Draw Connection Lines between Core and orbiting agents using SVG Coordinates
  function updateNetworkLines() {
    const canvasRect = networkCanvas.getBoundingClientRect();
    const coreNode = document.getElementById('node-core');
    const coreRect = coreNode.getBoundingClientRect();
    
    // Core Center Coordinates relative to canvas
    const coreX = (coreRect.left + coreRect.width / 2) - canvasRect.left;
    const coreY = (coreRect.top + coreRect.height / 2) - canvasRect.top;

    const agents = ['designer', 'developer', 'copywriter', 'analyst'];
    
    agents.forEach(agent => {
      const node = document.getElementById(`node-${agent}`);
      const line = document.getElementById(`line-${agent}`);
      const nodeRect = node.getBoundingClientRect();

      // Node Center Coordinates relative to canvas
      const nodeX = (nodeRect.left + nodeRect.width / 2) - canvasRect.left;
      const nodeY = (nodeRect.top + nodeRect.height / 2) - canvasRect.top;

      // Update line elements
      line.setAttribute('x1', coreX);
      line.setAttribute('y1', coreY);
      line.setAttribute('x2', nodeX);
      line.setAttribute('y2', nodeY);
    });
  }

  // Draw lines on load and dynamically recalculate on resize
  window.addEventListener('load', updateNetworkLines);
  window.addEventListener('resize', updateNetworkLines);
  // Also call on toggles after rendering transitions complete
  agentToggles.forEach(btn => btn.addEventListener('click', () => setTimeout(updateNetworkLines, 50)));

  /* ==========================================================================
     5. Pricing Billing Switch Logic
     ========================================================================== */
  const pricingToggle = document.getElementById('pricing-toggle-switch');
  const monthlyLabel = document.getElementById('billing-monthly');
  const yearlyLabel = document.getElementById('billing-yearly');
  
  const proPriceElement = document.getElementById('pro-price');
  const proDurationElement = document.getElementById('pro-duration');
  const enterprisePriceElement = document.getElementById('enterprise-price');
  const enterpriseDurationElement = document.getElementById('enterprise-duration');

  const prices = {
    monthly: {
      pro: 29,
      enterprise: 79,
      duration: '/mo'
    },
    yearly: {
      pro: 23, // 20% discount: $29 * 0.8 = ~23
      enterprise: 63, // 20% discount: $79 * 0.8 = ~63
      duration: '/mo, billed annually'
    }
  };

  pricingToggle.addEventListener('click', () => {
    pricingToggle.classList.toggle('yearly-active');
    const isYearly = pricingToggle.classList.contains('yearly-active');

    if (isYearly) {
      monthlyLabel.classList.remove('active');
      yearlyLabel.classList.add('active');
      animatePrices(prices.yearly);
    } else {
      yearlyLabel.classList.remove('active');
      monthlyLabel.classList.add('active');
      animatePrices(prices.monthly);
    }
  });

  // Switch helper with smooth price text updates
  function animatePrices(tier) {
    [proPriceElement, enterprisePriceElement].forEach(el => {
      el.style.transform = 'scale(0.8)';
      el.style.opacity = '0.3';
    });

    setTimeout(() => {
      proPriceElement.textContent = tier.pro;
      enterprisePriceElement.textContent = tier.enterprise;
      proDurationElement.textContent = tier.duration;
      enterpriseDurationElement.textContent = tier.duration;

      [proPriceElement, enterprisePriceElement].forEach(el => {
        el.style.transform = 'scale(1)';
        el.style.opacity = '1';
      });
    }, 200);
  }

  /* ==========================================================================
     6. FAQ Accordion Logic
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    const answerWrapper = item.querySelector('.faq-answer-wrapper');
    const content = item.querySelector('.faq-answer-content');

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all other accordion items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('open');
          otherItem.querySelector('.faq-answer-wrapper').style.maxHeight = '0px';
        }
      });

      // Toggle current item
      if (isOpen) {
        item.classList.remove('open');
        answerWrapper.style.maxHeight = '0px';
      } else {
        item.classList.add('open');
        // Set height to actual content offsetHeight for fluid CSS transitions
        answerWrapper.style.maxHeight = `${content.offsetHeight}px`;
      }
    });
  });

  /* ==========================================================================
     7. Newsletter Email Form Validation
     ========================================================================== */
  const newsletterForm = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const feedbackMessage = document.getElementById('newsletter-feedback');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailValue = emailInput.value.trim();
    
    // Regular Expression for simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValue) {
      showFeedback("Email address is required.", "error");
    } else if (!emailRegex.test(emailValue)) {
      showFeedback("Please enter a valid email address.", "error");
    } else {
      // Successful subscriber simulation
      showFeedback("Thank you! You've successfully subscribed to Aura updates.", "success");
      emailInput.value = '';
      
      // Clear subscription message after 5 seconds
      setTimeout(() => {
        feedbackMessage.textContent = '';
        feedbackMessage.className = 'validation-message';
      }, 5000);
    }
  });

  function showFeedback(text, type) {
    feedbackMessage.textContent = text;
    feedbackMessage.className = `validation-message ${type}`;
  }

});
