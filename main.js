function sendMessage() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Nama dan email wajib diisi!");
        return;
    }

    document.getElementById("messageBox").style.display = "block";

    setTimeout(() => {
        document.getElementById("messageBox").style.display = "none";
    }, 3000);
}