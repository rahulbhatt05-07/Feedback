// script.js
const form = document.getElementById('feedbackForm');
const messageEl = document.getElementById('message');
const submitBtn = document.getElementById('submitBtn');

// Backend endpoint - change if needed
const API_URL = "http://localhost:8080/feedback";

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  setMessage('Sending...', false);

  const payload = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    feedback: form.feedback.value.trim()
  };

  // basic validation
  if (!payload.name || !payload.email || !payload.feedback) {
    setMessage('Please fill all fields.', true);
    return;
  }

  submitBtn.disabled = true;

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      setMessage('✅ Feedback submitted successfully!', false);
      form.reset();
    } else {
      // try to read backend error message
      let errText = 'Error sending feedback.';
      try {
        const err = await res.json();
        if (err && err.message) errText = err.message;
      } catch(_) {}
      setMessage('❌ ' + errText, true);
    }
  } catch (err) {
    setMessage('❌ Could not reach server. Start backend or check network.', true);
    console.error(err);
  } finally {
    submitBtn.disabled = false;
  }
});

function setMessage(text, isError){
  messageEl.textContent = text;
  messageEl.style.color = isError ? '#b91c1c' : '#065f46';
}
