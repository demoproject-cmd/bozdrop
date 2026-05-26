/**
 * BozDrop - AI motorcycle delivery optimization
 */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`🛵 BozDrop running on port ${PORT}`);
});
