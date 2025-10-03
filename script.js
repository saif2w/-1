document.addEventListener('DOMContentLoaded', () => {
    // Connect to the server
    const socket = io();

    const messageInput = document.getElementById('message-input');
    const sendButton = document.getElementById('send-button');
    const chatMessages = document.getElementById('chat-messages');

    // Function to add a new message to the chat
    function addMessage(text, type) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', type);
        messageElement.textContent = text;
        chatMessages.appendChild(messageElement);
        // Scroll to the bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Function to handle sending a message
    function sendMessage() {
        const messageText = messageInput.value.trim();
        if (messageText !== '') {
            // Send message to the server
            socket.emit('chat message', messageText);
            // Display the sent message immediately
            addMessage(messageText, 'sent');
            messageInput.value = '';
        }
    }
    
    // Listen for messages from the server
    socket.on('chat message', (msg) => {
        // To avoid displaying the message we just sent, we can add a check.
        // For a simple app, we will just display all incoming messages as 'received'.
        // In a real app, you'd handle sender identification.
        addMessage(msg, 'received');
    });

    // Event listeners
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            sendMessage();
        }
    });
});