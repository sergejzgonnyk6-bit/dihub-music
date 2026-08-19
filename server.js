const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Раздаем статику из текущей папки
app.use(express.static(__dirname));

// Серверный эндпоинт для поиска музыки
app.get('/api/search', async (req, res) => {
    const query = req.query.q;
    if (!query) return res.json({ data: [] });

    try {
        const response = await fetch(`https://api.deezer.com/search?q=${encodeURIComponent(query)}`);
        const data = await response.json();
        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка сервера при поиске музыки' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Сервер Dihub Music запущен на http://localhost:${PORT}`);
});