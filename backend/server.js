const express = require('express');
const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
  res.send('🚀 Vapparikart B2B Marketplace Backend is running!');
});

app.listen(PORT, () => {
  console.log(`✅ Server is live at http://localhost:${PORT}`);
});

