'use strict';

// Project copy is grounded in the supplied November 2026 resume.
const projects = {
  recruiter: {
    title: 'RecruiterRadar', category: 'AGENTIC AI · AUG–SEP 2026',
    summary: 'An AI recruiter-outreach vetting agent that parses resumes and verifies opportunities through live web evidence.',
    result: 'Manual triage: 15 minutes to under 2 minutes',
    approach: 'A LangGraph workflow connects resume parsing with a self-correcting Tavily search loop. Groq/Gemini fallback supports opportunity verification, suspicious-outreach detection, and percentage-based fit scoring.',
    stack: 'Python, LangGraph, Streamlit, Groq, Gemini, Tavily, LangSmith, Firebase',
    note: 'Reported project results from my resume. Fit scores support human review; they are not guarantees of legitimacy or hiring outcomes.',
    repo: 'https://github.com/atharvtem/RecruiterRadar'
  },
  fieldnote: {
    title: 'Fieldnote', category: 'GENERATIVE AI · OCT–NOV 2026',
    summary: 'A catalog-grounded product discovery assistant built on Amazon Bedrock Nova Lite with serverless APIs.',
    result: '92% answer accuracy · 0.76-second median latency',
    approach: 'The assistant grounds product discovery in a catalog. AWS Lambda and API Gateway serve the application, with DynamoDB for data and Cognito for authentication; AWS SAM supports deployment.',
    stack: 'Amazon Bedrock (Nova Lite), Lambda, API Gateway, DynamoDB, Cognito, AWS SAM',
    note: 'Accuracy was measured across 25 test queries. This small evaluation set describes the project test, not a guarantee across all possible questions.',
    repo: 'https://github.com/atharvtem/Project650'
  },
  dcfare: {
    title: 'DCFare', category: 'MACHINE LEARNING · AUG–DEC 2025',
    summary: 'An end-to-end prediction pipeline built around more than 2.5 million Washington, DC taxicab trips.',
    result: '2.5M+ trips · R² of 0.96 with an MLP',
    approach: 'The project compares ensemble methods and neural models in a supervised learning pipeline. A multilayer perceptron achieved the reported R² score, connecting large-scale trip data with predictive modeling.',
    stack: 'Python, supervised learning, ensemble methods, neural networks',
    note: 'R² is a regression goodness-of-fit metric, not percentage accuracy. Results describe the project evaluation reported in my resume.',
    repo: 'https://github.com/atharvtem/DC_Fare'
  },
  ecointel: {
    title: 'EcoIntel', category: 'NLP · JUL–DEC 2024 · IEEE ICCC 2025',
    summary: 'A two-stage pipeline that filters fraudulent reviews before sentiment analysis to produce more reliable customer insights.',
    result: '11% improvement in prediction reliability',
    approach: 'XGBoost classifies potentially fraudulent reviews before a CNN-LSTM model analyzes sentiment. Separating review credibility from sentiment helps reduce the influence of unreliable inputs. The work was published at IEEE ICCC 2025.',
    stack: 'Python, XGBoost, CNN-LSTM, Gemini API, Streamlit',
    note: 'The improvement is the project result reported in my resume. The workflow shown on this site is an explanatory walkthrough, not a running classifier.',
    repo: 'https://github.com/atharvtem/EcoIntel'
  }
};

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.classList.toggle('open', !expanded);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});

const cards = [...document.querySelectorAll('.project-card')];
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    cards.forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
    document.querySelector('#project-count').textContent = `${cards.filter(card => !card.hidden).length} selected projects`;
  });
});

const dialog = document.querySelector('#project-dialog');
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    for (const field of ['title', 'category', 'summary', 'result', 'approach', 'stack', 'note']) {
      document.querySelector(`#dialog-${field}`).textContent = project[field];
    }
    document.querySelector('#dialog-repo').href = project.repo;
    dialog.showModal();
    document.body.classList.add('dialog-open');
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
});
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));

const workflows = {
  recruiter: [
    ['Parse', 'START WITH CONTEXT', 'Understand the candidate.', 'Resume parsing extracts the candidate context needed to assess an opportunity. The goal: evaluate an outreach message in relation to the person receiving it.'],
    ['Search', 'LOOK FOR EVIDENCE', 'Check the opportunity.', 'Tavily searches live web evidence to help verify the opportunity. A self-correcting search loop can revisit the search rather than relying on a single result.'],
    ['Evaluate', 'CONNECT THE SIGNALS', 'Assess risk and fit.', 'The agent uses the gathered evidence to detect suspicious outreach and generate percentage-based fit scores, with Groq/Gemini fallback in the workflow.'],
    ['Review', 'KEEP PEOPLE IN THE LOOP', 'Make triage more useful.', 'The project reduces manual opportunity triage from 15 minutes to under 2 minutes. The evidence and fit assessment support a person’s decision about what to pursue.']
  ],
  ecointel: [
    ['Reviews', 'START WITH THE INPUT', 'Not every review is trustworthy.', 'Customer reviews contain useful opinions, but fraudulent reviews can distort the picture. EcoIntel separates the credibility problem from the sentiment problem.'],
    ['Filter', 'CHECK CREDIBILITY', 'Filter before interpreting.', 'An XGBoost classification stage identifies potentially fraudulent reviews before they enter the sentiment analysis stage.'],
    ['Analyze', 'UNDERSTAND SENTIMENT', 'Listen to the stronger signal.', 'A CNN-LSTM hybrid analyzes sentiment after the filtering stage, helping surface more reliable customer insights.'],
    ['Insights', 'EVALUATE THE RESULT', 'Improve prediction reliability.', 'The two-stage pipeline improved prediction reliability by 11% in the project results. The work was published at IEEE ICCC 2025.']
  ]
};
let currentWorkflow = 'recruiter';
let currentStage = 0;
function renderStage() {
  const stage = workflows[currentWorkflow][currentStage];
  document.querySelector('#workflow-position').textContent = `STAGE ${currentStage + 1} / 4`;
  document.querySelector('#stage-kicker').textContent = stage[1];
  document.querySelector('#stage-title').textContent = stage[2];
  document.querySelector('#stage-description').textContent = stage[3];
  document.querySelectorAll('.workflow-steps button').forEach((button, index) => {
    button.classList.toggle('active', index === currentStage);
    button.setAttribute('aria-pressed', String(index === currentStage));
  });
  document.querySelector('#next-stage').firstChild.textContent = currentStage === 3 ? 'Back to the beginning ' : 'Next stage ';
}
function renderWorkflow() {
  const container = document.querySelector('#workflow-steps');
  container.replaceChildren();
  workflows[currentWorkflow].forEach((stage, index) => {
    const button = document.createElement('button');
    button.textContent = stage[0];
    button.addEventListener('click', () => { currentStage = index; renderStage(); });
    container.append(button);
  });
  renderStage();
}
document.querySelectorAll('[data-workflow]').forEach(button => {
  button.addEventListener('click', () => {
    currentWorkflow = button.dataset.workflow;
    currentStage = 0;
    document.querySelectorAll('[data-workflow]').forEach(item => {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    renderWorkflow();
  });
});
document.querySelector('#next-stage').addEventListener('click', () => { currentStage = (currentStage + 1) % 4; renderStage(); });
renderWorkflow();

const form = document.querySelector('#contact-form');
form.addEventListener('submit', async event => {
  event.preventDefault();
  const status = document.querySelector('#form-status');
  const button = form.querySelector('[type="submit"]');
  if (button.disabled) return;
  if (form.elements._gotcha.value) return;
  const data = new FormData(form);
  data.set('_replyto', form.elements.email.value);
  status.className = '';
  status.textContent = 'Sending your message…';
  button.disabled = true;
  button.textContent = 'Sending…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: controller.signal });
    if (!response.ok) throw new Error('Message could not be sent');
    status.textContent = 'Thanks! Your message has been sent.';
    status.className = 'success';
    form.reset();
  } catch (error) {
    status.textContent = error.name === 'AbortError'
      ? 'Delivery could not be confirmed. Please try again later or email attem@umd.edu directly.'
      : 'Your message couldn’t be sent. Please try again or email attem@umd.edu directly.';
    status.className = 'error';
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
    button.textContent = 'Send message';
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window) {
  const links = [...navigation.querySelectorAll('a[href^="#"]')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
}
