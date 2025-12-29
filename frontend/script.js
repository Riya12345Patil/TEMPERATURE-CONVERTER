function convertTemp() {
    const temp = document.getElementById("temperature").value;
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;

    if (temp === "") {
        alert("Please enter temperature");
        return;
    }

    fetch("http://localhost:3000/convert", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            temperature: temp,
            fromUnit: from,
            toUnit: to
        })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById("result").innerText =
            "Converted Temperature: " + data.result;
    })
    .catch(error => {
        console.error("Error:", error);
    });
}
