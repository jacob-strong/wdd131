const form = document.getElementById('event-form');
const output = document.getElementById('output');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    console.log(data);
    output.textContent = `Welcome, ${data.username}!`;

    form.reset();
});