const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = 3000;
const FILE_PATH = 'todos-backup.json';

app.use(cors());
app.use(express.json());

// POST: Yedekle
app.post('/backup', (req, res) => {
  if (!req.body || !Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Geçersiz veri formatı' });
  }

  fs.writeFile(FILE_PATH, JSON.stringify(req.body, null, 2), (err) => {
    if (err) {
      console.error('Yazma hatası:', err);
      return res.status(500).json({ error: 'Yedekleme sırasında hata oluştu' });
    }
    res.json({ message: 'Veriler başarıyla yedeklendi!' });
  });
});

// GET: Yedeği al
app.get('/backup', (req, res) => {
  if (!fs.existsSync(FILE_PATH)) {
    return res.json([]);
  }

  fs.readFile(FILE_PATH, 'utf-8', (err, data) => {
    if (err) {
      console.error('Okuma hatası:', err);
      return res.status(500).json({ error: 'Yükleme sırasında hata oluştu' });
    }

    try {
      const parsed = data.trim() ? JSON.parse(data) : [];
      res.json(Array.isArray(parsed) ? parsed : []);
    } catch (parseErr) {
      console.error('JSON ayrıştırma hatası:', parseErr);
      res.json([]);
    }
  });
});

app.listen(PORT, () => console.log(`Sunucu çalışıyor: http://localhost:${PORT}`));