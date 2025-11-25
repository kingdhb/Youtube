// Accessible tabbed interface
(function () {
  const tabs = document.querySelectorAll('[role="tab"]');
  const panels = document.querySelectorAll('[role="tabpanel"]');
  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.setAttribute('aria-selected', 'false'));
      tab.setAttribute('aria-selected', 'true');

      panels.forEach(panel => {
        const isActive = panel.id === tab.getAttribute('aria-controls');
        panel.hidden = !isActive;
      });
    });
  });
})();

// Gear slider with dynamic description
(function () {
  const range = document.getElementById('gear-range');
  const output = document.getElementById('gear-output');
  if (!range || !output) return;

  const labels = {
    1: 'Beginner setup: phone + natural light + free editor',
    2: 'Improved setup: USB mic + softbox light + simple color grading',
    3: 'Pro setup: mirrorless camera + XLR mic + dedicated lighting'
  };

  const updateOutput = () => {
    output.textContent = labels[range.value];
  };

  range.addEventListener('input', updateOutput);
  updateOutput();
})();

// Niche quiz with suggestion
(function () {
  const form = document.getElementById('niche-quiz');
  const result = document.getElementById('quiz-result');
  const submitBtn = document.getElementById('quiz-submit');
  if (!form || !result || !submitBtn) return;

  const suggestions = {
    tutorial: 'You’d thrive with educational content — try tutorials, walkthroughs, or how-to guides.',
    review: 'You’re great at analysis — consider reviewing tech, books, apps, or gear.',
    commentary: 'You have opinions that matter — try reaction videos, essays, or news commentary.',
    vlog: 'You’re a storyteller — share your life, travels, or behind-the-scenes moments.'
  };

  submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const selected = form.querySelector('input[name="style"]:checked');

    if (!selected) {
      result.textContent = 'Please select a video style to get a suggestion.';
      result.style.color = '#d32f2f';
      return;
    }

    result.textContent = suggestions[selected.value];
    result.style.color = '#2e7d32';
  });
})();

// Video planner with checklist and toggle
(function () {
  const form = document.getElementById('video-planner');
  const output = document.getElementById('planner-output');
  const toggleBtn = document.getElementById('toggle-checklist');
  if (!form || !output || !toggleBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = form.title.value.trim();
    const promise = form.promise.value.trim();
    const outline = form.outline.value.trim();
    const cta = form.cta.value.trim();

    if (!title || !promise || !outline) {
      output.textContent = 'Please complete the required fields: title, promise, outline.';
      output.style.color = '#ff5252';
      output.style.display = 'block';
      toggleBtn.style.display = 'block';
      return;
    }

    output.innerHTML = `
      <h3>Your launch checklist</h3>
      <ul>
        <li><strong>Title:</strong> ${title}</li>
        <li><strong>About:</strong> ${promise}</li>
        <li><strong>Main points:</strong> ${outline}</li>
        <li><strong>Next step:</strong> ${cta || 'Add a friendly ask at the end.'}</li>
        <li><strong>Thumbnail:</strong> High-contrast image + 3–4 words.</li>
        <li><strong>Description:</strong> 2 lines + relevant keywords.</li>
      </ul>
    `;
    output.style.color = '';
    output.style.display = 'none';
    toggleBtn.style.display = 'inline-block';
    toggleBtn.textContent = 'See Checklist';
    form.reset();
  });

  toggleBtn.addEventListener('click', () => {
    const isHidden = output.style.display === 'none';
    output.style.display = isHidden ? 'block' : 'none';
    toggleBtn.textContent = isHidden ? 'Hide Checklist' : 'See Checklist';
  });
})();