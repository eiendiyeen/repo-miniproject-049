const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Endpoint utama
app.get('/', (req, res) => {
    res.send('App Service berjalan');
});

// Endpoint waktu
app.get('/waktu', (req, res) => {
    res.json({
        serverTime: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});
