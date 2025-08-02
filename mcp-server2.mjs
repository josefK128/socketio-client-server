// mcp-server.mjs
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

app.use(express.static(__dirname)); // Serve index.html and client-side assets

// Recursively get .gltf and .glb files from ./models
function getModelFiles(dir, baseDir = dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getModelFiles(filePath, baseDir));
    } else if (file.endsWith('.gltf') || file.endsWith('.glb')) {
      results.push(path.relative(baseDir, filePath));
    }
  });
  return results;
}

// Endpoint to get model file list
app.get('/models', (req, res) => {
  const modelsDir = path.join(__dirname, 'models');
  try {
    const files = getModelFiles(modelsDir);
    res.json(files);
  } catch (err) {
    res.status(500).json({ error: 'Failed to scan models directory.' });
  }
});

// Endpoint to download selected file
app.get('/model', (req, res) => {
  const file = req.query.file;
  if (!file) return res.status(400).send('Missing file parameter');

  const modelPath = path.join(__dirname, 'models', file);
  if (!fs.existsSync(modelPath)) return res.status(404).send('Model not found');

  res.sendFile(modelPath);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
