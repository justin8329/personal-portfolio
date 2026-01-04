function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
}

function toggleDarkMode() {
    document.body.classList.toggle('dark');
}

function sendMessage() {
    alert("Thank you! Your message has been sent.");
    return false;
}
