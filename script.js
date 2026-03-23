
let storedHash = "";

async function generateHash() {
    const text = document.getElementById("inputText").value;

    const encoder = new TextEncoder();
    const data = encoder.encode(text);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    storedHash = hashHex;

    document.getElementById("hashOutput").innerText = hashHex;
}

async function verifyHash() {
    const text = document.getElementById("verifyText").value;

    const encoder = new TextEncoder();
    const data = encoder.encode(text);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    if (hashHex === storedHash) {
        document.getElementById("verifyResult").innerText = "✅ Hash Matched (Same Input)";
    } else {
        document.getElementById("verifyResult").innerText = "❌ Hash Not Matched (Different Input)";
    }
}