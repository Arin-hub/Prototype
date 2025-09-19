// JavaScript for responsive navbar toggle and chatbot modal toggle

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');

  mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Chatbot modal toggle
  const chatbotButton = document.getElementById('chatbot-button');
  const chatbotModal = document.getElementById('chatbot-modal');
  const closeChatbotButton = document.getElementById('close-chatbot');

  chatbotButton.addEventListener('click', () => {
    chatbotModal.classList.toggle('hidden');
  });

  closeChatbotButton.addEventListener('click', () => {
    chatbotModal.classList.add('hidden');
  });
});
