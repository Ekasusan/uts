const express = require('express');
const csv = require('csv-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// folder public (index.html, app.js, style.css)
app.use(express.static(path.join(__dirname, 'public')));

// API untuk membaca CSV
app.get('/api/destinasi', (req, res) => {
    let results = [];
    
    fs.createReadStream(path.join(__dirname, 'data', 'destinasi.csv'))
        .pipe(csv())
        .on('data', (data) => {
            // pastikan angka pengunjung diubah menjadi Number
            data.pengunjung = Number(data.pengunjung);
            results.push(data);
        })
        .on('end', () => {
            res.json(results);
        })
        .on('error', (err) => {
            res.status(500).json({ error: err.message });
        });
});

app.listen(PORT, () => 
    console.log(`Server berjalan: http://localhost:${PORT}`)
);
