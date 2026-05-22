let dark = false;
function toggleTheme() {
  dark = !dark;
  document.body.classList.toggle('dark', dark);
  document.getElementById('toggle-btn').textContent = dark ? '☀️ Light' : '🌙 Dark';
}

function handleLogin() {
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value.trim();
  const btn    = document.getElementById('login-btn');
  const status = document.getElementById('login-status');
  const msgBox = document.getElementById('msg-box');

  if (!user || !pass) {
    status.textContent = '⚠️ Please fill in both fields.';
    status.style.color = '#c62828';
    btn.classList.remove('success');
    btn.classList.add('error');
    btn.textContent = 'Try Again';

    msgBox.textContent = '❌ Username and password cannot be empty!';
    msgBox.className = 'msg-box show error';

    setTimeout(() => {
      btn.classList.remove('error');
      btn.textContent = 'Login';
      status.textContent = 'Enter your credentials to continue.';
      status.style.color = '';
      msgBox.className = 'msg-box';
    }, 2000);
    return;
  }

  status.textContent = `✅ Welcome, ${user}! Redirecting...`;
  status.style.color = '#2e7d32';

  btn.classList.remove('error');
  btn.classList.add('success');
  btn.textContent = '✔ Logged In!';

  msgBox.textContent = `🎉 Login successful! You have ${document.getElementById('counter-val').textContent} ticket(s) booked.`;
  msgBox.className = 'msg-box show success';

  setTimeout(() => {
    btn.classList.remove('success');
    btn.textContent = 'Login';
    status.textContent = 'Enter your credentials to continue.';
    status.style.color = '';
    msgBox.className = 'msg-box';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
  }, 3000);
}

let eventsVisible = true;
function toggleEvents() {
  eventsVisible = !eventsVisible;
  const list = document.getElementById('events-list');
  const btn  = document.getElementById('showhide-btn');
  list.classList.toggle('hidden', !eventsVisible);
  btn.textContent = eventsVisible ? 'Hide ▲' : 'Show ▼';
}

let count = 1;
function changeCount(delta) {
  count = Math.max(1, Math.min(10, count + delta));
  document.getElementById('counter-val').textContent = count;
  document.getElementById('counter-label').textContent =
    count === 1 ? '1 ticket selected' : `${count} tickets selected`;
}

document.getElementById('search-input').addEventListener('input', function() {
  const q = this.value.toLowerCase();
  document.querySelectorAll('#events-list li').forEach(li => {
    li.style.display = li.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
});