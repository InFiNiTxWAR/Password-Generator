const output = document.getElementById("password");
const lengthInput = document.getElementById("length");

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}<>?";

function generate() {
    let size = lengthInput.value;
    let result = "";

    for (let i = 0; i < size; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    output.value = result;
}

function copy() {
    if (!output.value) return;
    navigator.clipboard.writeText(output.value);
}
