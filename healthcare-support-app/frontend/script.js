// Form Submission Logic
const form = document.getElementById('healthForm');
const submitBtn = document.getElementById('submitBtn');
const btnLoader = document.getElementById('btnLoader');
const formMessage = document.getElementById('formMessage');

// Simulating fallback local storage if backend is unavailable.
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const concern = document.getElementById('concern').value;

    // UI Feedback
    submitBtn.querySelector('span').style.display = 'none';
    btnLoader.style.display = 'block';
    submitBtn.disabled = true;

    const payload = { name, email, phone, concern };

    try {
        // Attempt backend submission (Change URL if hosted)
        const response = await fetch('https://lumina-backend-alym.onrender.com/api/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok) {
            showSuccess(`Success! ${data.aiNote || 'We have received your concern.'}`);
            form.reset();
        } else {
            throw new Error(data.error || 'Submission failed');
        }
    } catch (error) {
        console.warn('Backend unavailable. Falling back to LocalStorage.');
        
        // Fallback: LocalStorage
        const submissions = JSON.parse(localStorage.getItem('lumina_submissions') || '[]');
        submissions.push({ ...payload, id: Date.now(), date: new Date().toISOString() });
        localStorage.setItem('lumina_submissions', JSON.stringify(submissions));
        
        // Local AI logic
        let aiNote = 'Our team will review your submission soon.';
        const lowerConcern = concern.toLowerCase();
        if(lowerConcern.includes('fever')) aiNote = 'For fever, stay hydrated and rest.';
        if(lowerConcern.includes('pain')) aiNote = 'Please rest the affected area. Seek immediate help if severe.';

        showSuccess(`Saved Locally. ${aiNote}`);
        form.reset();
    } finally {
        submitBtn.querySelector('span').style.display = 'block';
        btnLoader.style.display = 'none';
        submitBtn.disabled = false;
    }
});

function showSuccess(message) {
    formMessage.className = 'form-message success';
    formMessage.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    formMessage.style.display = 'block';
}

function showError(message) {
    formMessage.className = 'form-message error';
    formMessage.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    formMessage.style.display = 'block';
}

// Chatbot UI Logic
const chatFab = document.getElementById('chatFab');
const chatbotUI = document.getElementById('chatbotUI');
const toggleChat = document.getElementById('toggleChat');
const chatInput = document.getElementById('chatInput');
const sendMessageBtn = document.getElementById('sendMessage');
const chatBody = document.getElementById('chatBody');

const toggleChatUI = () => {
    chatbotUI.classList.toggle('active');
    if(chatbotUI.classList.contains('active')) {
        chatInput.focus();
    }
};

chatFab.addEventListener('click', toggleChatUI);
toggleChat.addEventListener('click', toggleChatUI);

// Simple Auto-Response AI System
const qaDatabase = {
    'headache': 'For headaches, try resting in a dark, quiet room and drink plenty of water. If it persists for days, consult a doctor.',
    'fever': 'A mild fever can be managed with hydration and rest. Monitor your temperature. If it crosses 103°F, seek emergency care.',
    'stomach': 'For stomach pain, stick to clear fluids and bland foods like rice or toast. Avoid dairy and spicy foods.',
    'covid': 'Common signs of COVID-19 include fever, dry cough, and loss of taste/smell. Please isolate and get tested.',
    'hello': 'Hello! How can I assist you with your health today?',
    'hi': 'Hi there! What symptoms would you like to discuss?',
    'default': "I'm a concept AI. I can recognize basic keywords like 'fever', 'headache', or 'stomach pain'. For complex issues, please use our form."
};

const handleSend = () => {
    const text = chatInput.value.trim();
    if (!text) return;

    // User Message
    addMessage(text, 'user');
    chatInput.value = '';

    // Simulate AI computing
    setTimeout(() => {
        let response = qaDatabase['default'];
        const textLower = text.toLowerCase();
        
        for (const [key, value] of Object.entries(qaDatabase)) {
            if (textLower.includes(key) && key !== 'default') {
                response = value;
                break;
            }
        }
        
        addMessage(response, 'ai');
    }, 600);
};

function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    msgDiv.textContent = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

sendMessageBtn.addEventListener('click', handleSend);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});
