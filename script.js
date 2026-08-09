/* ==========================================
   APP 1: MESSAGES CHAT SEQUENCE (CUSTOMIZED)
   ========================================== */
function startChatSequence() {
  const chatArea = document.getElementById('chat-area');
  const startBtn = document.getElementById('btn-s1');
  const statusElem = document.getElementById('contact-status');

  const messages = [
    "Hey my thango, Ammu, chello... I know I messed up and hurt you, bujuks...",
    "I tried calling and texting, but normal messages weren't enough for my kutty tiger.",
    "So I made this whole little world inside these apps for you, mah.",
    "Enimey nala pathupen di mah... Kutty vaa ma, thirupi restartt pani happy irupom di mah. ❤️"
  ];

  let index = 0;

  function showTypingIndicator() {
    statusElem.innerText = "typing...";
    statusElem.style.color = "#ff7675";
    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    indicator.id = 'indicator';
    indicator.innerHTML = `
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    `;
    chatArea.appendChild(indicator);
  }

  function removeTypingIndicator() {
    statusElem.innerText = "online";
    statusElem.style.color = "#00b894";
    const indicator = document.getElementById('indicator');
    if (indicator) indicator.remove();
  }

  function sendNextMessage() {
    if (index < messages.length) {
      showTypingIndicator();

      setTimeout(() => {
        removeTypingIndicator();

        const bubble = document.createElement('div');
        bubble.className = 'msg-bubble msg-sent';
        
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        bubble.innerHTML = `${messages[index]} <span class="msg-time">${timeStr} ✓✓</span>`;
        
        bubble.addEventListener('click', (e) => {
          spawnHeartParticles(e);
        });

        chatArea.appendChild(bubble);

        index++;
        setTimeout(sendNextMessage, 1400);
      }, 1200);
    } else {
      setTimeout(() => {
        startBtn.style.display = 'inline-block';
      }, 500);
    }
  }

  setTimeout(sendNextMessage, 600);
}

/* ==========================================
   APP 7: OPEN LETTER POPUP (CUSTOMIZED)
   ========================================== */
function openLetter(event) {
  triggerCardClick(event.currentTarget, "💌 A Promise To My Ammu", 
`My dearest Ammu, my thango, chello, bujuks...

I know I hurt you, mah. I know there were moments when I made my kutty tiger feel unheard or unloved—feelings you never deserved. I cannot erase my past mistakes, but I promise you with all my heart:

• Enimey nala pathupen di mah.
• Pure honesty in every single moment, no matter what.
• Patient listening without defending myself when you feel hurt.
• Complete care and protection for your peace and happiness.

I miss your laugh, my kutty. I miss our sweet little world. More than anything, I miss us.

I'm not asking you to forget the past, but I want to prove how much I've grown. Trust me, it won't happen again, bujuks.

Kutty vaa ma thirupi restartt pani happy irupom di mah. Love u da kutty tiger. ❤️`);

  document.getElementById('btn-s9-next').style.display = "inline-block";
}
