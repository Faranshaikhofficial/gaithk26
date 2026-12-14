const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve vendor packages from node_modules if needed
app.use('/vendor/three', express.static(path.join(__dirname, 'node_modules/three/build')));
app.use('/vendor/three/addons', express.static(path.join(__dirname, 'node_modules/three/examples/jsm')));
app.use('/vendor/gsap', express.static(path.join(__dirname, 'node_modules/gsap/dist')));

// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// Fallback to index.html for SPA/clean URLs
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🌌 GANITH 2026 - PANCHTATVA: THE COSMIC SYNTHESIS`);
  console.log(`🏛️  MSA, Pillai College of Arts, Commerce and Science`);
  console.log(`🚀 Server running smoothly at: http://localhost:${PORT}`);
  console.log(`=======================================================`);
});

