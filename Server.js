
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.post('/shorten', (req, res) => {
  const { url, validity, shortcode } = req.body;

  if (!url || !validity || !shortcode) {
    return res.status(400).json({ error: 'Missing data' });
  }
  const shortened = `http://short.ly/${shortcode}`;
  console.log(`Received URL: ${url}, Validity: ${validity}, Code: ${shortcode}`);
  res.json({ shortLink: shortened });
});
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
