const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage('user', userMessage);
  input.value = '';
  appendMessage('bot', '⏳ Thinking...');

  try {
    const res = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMessage })
    });
    const data = await res.json();
    // Replace the last temp bot message text
    replaceLastBotMessage(data.reply || '(no reply)');
  } catch (err) {
    replaceLastBotMessage('⚠️ Error: ' + err.message);
  }
});

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function replaceLastBotMessage(newText) {
  const messages = chatBox.querySelectorAll('.message.bot');
  const last = messages[messages.length - 1];
  if (last) last.textContent = newText;
}
