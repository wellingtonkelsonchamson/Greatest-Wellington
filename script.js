document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Simulate sending
    const formMessage = document.getElementById('formMessage');
    formMessage.style.color = "#1a237e";
    formMessage.textContent = "Thank you for contacting us! We'll get back to you soon.";
    // Optionally clear the form
    document.getElementById('contactForm').reset();
});