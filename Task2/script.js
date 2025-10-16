document.addEventListener('DOMContentLoaded', () => {

    // --- DOM ELEMENT REFERENCES ---
    const messageForm = document.getElementById('message-form');
    const messageInput = document.getElementById('message-input');
    const chatBox = document.getElementById('chat-box');

    // --- DATA ---
    // Array to store all chat messages
    const messages = [];

    // --- CONSTRUCTOR FUNCTION ---
    /**
     * Creates a new message object.
     * @param {string} text The content of the message.
     * @param {string} sender The sender of the message ('User' or 'Bot').
     */
    function Message(text, sender) {
        this.text = text;
        this.sender = sender;
        this.timestamp = new Date();
    }

    // --- EVENT LISTENERS ---
    messageForm.addEventListener('submit', (event) => {
        // Prevent the form from submitting and reloading the page
        event.preventDefault(); 
        
        // Use a try...catch block to handle validation
        try {
            const messageText = messageInput.value.trim();

            // 1. Validation: Throw an error if the message is empty
            if (messageText === '') {
                throw new Error("Message cannot be empty. Please type something.");
            }
            
            // 2. Create and store the user's message
            const userMessage = new Message(messageText, 'User');
            messages.push(userMessage);

            // 3. Display the user's message
            appendMessage(userMessage);

            // 4. Clear the input field and focus it for the next message
            messageInput.value = '';
            messageInput.focus();

            // 5. Simulate a bot reply after a short delay
            simulateBotReply();

        } catch (error) {
            // 6. Catch and handle the validation error
            console.error("Validation Error:", error.message);
            alert(error.message); // Inform the user
        }
    });


    // --- FUNCTIONS ---
    /**
     * Appends a new message to the chat box.
     * @param {object} messageObject - The message object to display.
     */
    function appendMessage(messageObject) {
        try {
            // Create a new div element for the message
            const messageElement = document.createElement('div');
            
            // Add the base 'message' class and a specific class for the sender (Dynamically)
            messageElement.classList.add('message', messageObject.sender.toLowerCase() + '-message');
            
            // Set the inner HTML of the message element
            messageElement.innerHTML = `<p>${messageObject.text}</p>`;

            // Append the new message to the chat box
            chatBox.appendChild(messageElement);

            // Automatically scroll to the bottom to show the latest message
            chatBox.scrollTop = chatBox.scrollHeight;

        } catch (error) {
            console.error("Failed to append message:", error);
        }
    }

    /**
     * Simulates an automated reply from the bot.
     */
    function simulateBotReply() {
        // Use setTimeout to delay the bot's response
        setTimeout(() => {
            const botReplyText = "Thanks for your message! I'm just a bot, but I'm listening.";
            const botMessage = new Message(botReplyText, 'Bot');
            messages.push(botMessage);
            appendMessage(botMessage);
        }, 1000); // 1000 milliseconds = 1 second delay
    }

});

