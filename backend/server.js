const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/convert", (req, res) => {
    let { temperature, fromUnit, toUnit } = req.body;
    temperature = parseFloat(temperature);

    let result;

    // Convert to Celsius first
    if (fromUnit === "fahrenheit")
        temperature = (temperature - 32) * 5/9;
    else if (fromUnit === "kelvin")
        temperature = temperature - 273.15;

    // Convert from Celsius to target
    if (toUnit === "fahrenheit")
        result = (temperature * 9/5) + 32;
    else if (toUnit === "kelvin")
        result = temperature + 273.15;
    else
        result = temperature;

    res.json({
        result: result.toFixed(2)
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
