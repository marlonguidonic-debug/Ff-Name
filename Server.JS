const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000;

// ⚠️ AQUÍ VAS A PONER TU API KEY (después la conseguimos)
const API_KEY = "PON_AQUI_TU_API_KEY";

app.get("/player/:uid", async (req, res) => {
    const uid = req.params.uid;

    try {
        const response = await fetch(`https://developers.freefirecommunity.com/api/v1/player?region=br&uid=${uid}`, {
            headers: {
                "x-api-key": API_KEY
            }
        });

        const data = await response.json();

        if (data && data.name) {
            res.json({ name: data.name });
        } else {
            res.json({ error: "Jugador no encontrado" });
        }

    } catch (error) {
        res.json({ error: "Error consultando API" });
    }
});

app.listen(PORT, () => {
    console.log("Servidor corriendo en puerto " + PORT);
});
