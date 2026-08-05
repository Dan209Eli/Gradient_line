/* =========================================================
   Assessment quiz: MCQ + True/False + Short Answer
   with instant per-question feedback and auto-scoring.
========================================================= */
(function () {
  const QUESTIONS = [
    {
      id: 'q1',
      type: 'mcq',
      prompt: '1. What is the gradient of the line joining A(2, 3) and B(6, 11)?',
      options: ['1', '2', '4', '8'],
      correct: 1 // "2"
    },
    {
      id: 'q2',
      type: 'tf',
      prompt: '2. True or False: A horizontal line has an undefined gradient.',
      correct: 'false'
    },
    {
      id: 'q3',
      type: 'mcq',
      prompt: '3. A line has gradient m = 0. Which best describes it?',
      options: [
        'It is vertical',
        'It is horizontal',
        'It rises steeply from left to right',
        'It falls from left to right'
      ],
      correct: 1
    },
    {
      id: 'q4',
      type: 'tf',
      prompt: '4. True or False: The gradient formula is m = (y\u2082 \u2212 y\u2081) / (x\u2082 \u2212 x\u2081).',
      correct: 'true'
    },
    {
      id: 'q5',
      type: 'mcq',
      prompt: '5. Which pair of points gives a negative gradient?',
      options: [
        '(0, 0) and (4, 4)',
        '(1, 5) and (5, 1)',
        '(2, 2) and (6, 2)',
        '(3, 0) and (3, 6)'
      ],
      correct: 1
    },
    {
      id: 'q6',
      type: 'short',
      prompt: '6. Find the gradient of the line through P(\u22121, 4) and Q(3, \u221212). Give your answer as a fraction or decimal.',
      // accept a small set of equivalent correct answers
      accept: ['-4', '-4.0', '-4/1']
    }
  ];

  function normalise(str) {
    return str.trim().toLowerCase().replace(/\s+/g, '');
  }

  function buildQuestion(q, index) {
    const wrap = document.createElement('div');
    wrap.className = 'quiz-card';
    wrap.dataset.qid = q.id;

    const typeLabel = q.type === 'mcq' ? 'Multiple choice' : q.type === 'tf' ? 'True / False' : 'Short answer';
    wrap.innerHTML = `<span class="qtype">${typeLabel}</span><h4>${q.prompt}</h4>`;

    if (q.type === 'mcq') {
      const list = document.createElement('ul');
      list.className = 'opt-list';
      q.options.forEach((opt, i) => {
        const li = document.createElement('li');
        li.innerHTML = `<label><input type="radio" name="${q.id}" value="${i}"> ${opt}</label>`;
        list.appendChild(li);
      });
      wrap.appendChild(list);
    } else if (q.type === 'tf') {
      const list = document.createElement('ul');
      list.className = 'opt-list';
      ['true', 'false'].forEach(val => {
        const li = document.createElement('li');
        li.innerHTML = `<label><input type="radio" name="${q.id}" value="${val}"> ${val === 'true' ? 'True' : 'False'}</label>`;
        list.appendChild(li);
      });
      wrap.appendChild(list);
    } else {
      const div = document.createElement('div');
      div.className = 'short-answer';
      div.innerHTML = `<input type="text" name="${q.id}" placeholder="Type your answer, e.g. -4" autocomplete="off">`;
      wrap.appendChild(div);
    }

    const fb = document.createElement('p');
    fb.className = 'feedback';
    fb.id = `fb-${q.id}`;
    wrap.appendChild(fb);

    return wrap;
  }

  function gradeQuestion(q) {
    if (q.type === 'mcq') {
      const checked = document.querySelector(`input[name="${q.id}"]:checked`);
      const labels = document.querySelectorAll(`.quiz-card[data-qid="${q.id}"] .opt-list label`);
      labels.forEach((lbl, i) => {
        lbl.classList.remove('correct', 'incorrect');
        if (i === q.correct) lbl.classList.add('correct');
        else if (checked && Number(checked.value) === i) lbl.classList.add('incorrect');
      });
      return checked !== null && Number(checked.value) === q.correct;
    }
    if (q.type === 'tf') {
      const checked = document.querySelector(`input[name="${q.id}"]:checked`);
      const labels = document.querySelectorAll(`.quiz-card[data-qid="${q.id}"] .opt-list label`);
      labels.forEach(lbl => {
        const input = lbl.querySelector('input');
        lbl.classList.remove('correct', 'incorrect');
        if (input.value === q.correct) lbl.classList.add('correct');
        else if (checked && checked.value === input.value) lbl.classList.add('incorrect');
      });
      return checked !== null && checked.value === q.correct;
    }
    if (q.type === 'short') {
      const input = document.querySelector(`input[name="${q.id}"]`);
      const val = input ? normalise(input.value) : '';
      return q.accept.map(normalise).includes(val);
    }
    return false;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('quizContainer');
    if (!container) return;

    QUESTIONS.forEach((q, i) => container.appendChild(buildQuestion(q, i)));

    const submitBtn = document.getElementById('quizSubmit');
    const retryBtn = document.getElementById('quizRetry');
    const resultBox = document.getElementById('quizResult');
    const scoreEl = document.getElementById('quizScore');
    const scoreMsg = document.getElementById('quizScoreMsg');
    const bar = document.getElementById('quizBar');
    const countEl = document.getElementById('quizCount');

    // live progress: how many questions have been attempted
    function updateProgress() {
      let answered = 0;
      QUESTIONS.forEach(q => {
        if (q.type === 'short') {
          const input = document.querySelector(`input[name="${q.id}"]`);
          if (input && input.value.trim() !== '') answered++;
        } else {
          if (document.querySelector(`input[name="${q.id}"]:checked`)) answered++;
        }
      });
      const pct = Math.round((answered / QUESTIONS.length) * 100);
      if (bar) bar.style.width = pct + '%';
      if (countEl) countEl.textContent = `${answered} / ${QUESTIONS.length} answered`;
    }
    container.addEventListener('change', updateProgress);
    container.addEventListener('input', updateProgress);
    updateProgress();

    submitBtn.addEventListener('click', () => {
      let score = 0;
      QUESTIONS.forEach(q => {
        const ok = gradeQuestion(q);
        const fb = document.getElementById(`fb-${q.id}`);
        if (ok) score++;
        if (fb) {
          fb.textContent = ok ? 'Correct!' : 'Not quite — check the highlighted / correct answer.';
          fb.className = 'feedback show ' + (ok ? 'correct' : 'incorrect');
        }
      });

      const pct = Math.round((score / QUESTIONS.length) * 100);
      scoreEl.textContent = `${score} / ${QUESTIONS.length}`;
      let msg;
      if (pct === 100) msg = 'Excellent! You have fully mastered the gradient of a line.';
      else if (pct >= 70) msg = 'Well done — a solid understanding, review the missed items above.';
      else if (pct >= 40) msg = 'Good attempt — revisit the Lesson Content page before trying again.';
      else msg = 'Keep practising — work through the Practice Activities page, then retry.';
      scoreMsg.textContent = msg;
      resultBox.classList.add('show');
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    retryBtn.addEventListener('click', () => {
      document.querySelectorAll('#quizContainer input').forEach(i => {
        if (i.type === 'text') i.value = '';
        else i.checked = false;
      });
      document.querySelectorAll('.opt-list label').forEach(l => l.classList.remove('correct', 'incorrect'));
      document.querySelectorAll('.feedback').forEach(f => { f.classList.remove('show'); f.textContent = ''; });
      resultBox.classList.remove('show');
      updateProgress();
      container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
