const express = require('express');
const app = express();

app.use(express.json());

/**
 * GET – נדרים פלוס מושכים את הרשימה
 */
app.get('/list', (req, res) => {
  res.json({});
});

/**
 * POST – Callback מנדרים פלוס עם פרטי הבחירה
 */
app.post('/callback', (req, res) => {
  console.log(req.body);
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
