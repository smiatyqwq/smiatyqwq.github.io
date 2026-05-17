const PASSWORD = "1234"; // Set your desired password here

function verifyPassword() {
    const input = document.getElementById('password-input').value;

    if (input === PASSWORD) {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('diary-screen').style.display = 'block';
    } else {
        alert('Incorrect Password!');
    }
}