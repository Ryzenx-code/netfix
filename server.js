import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ASSETS_DIR = path.join(__dirname, 'assets');
const GENERATED_IMAGES_DIR = path.join(__dirname, 'src', 'assets', 'images');

// Serve all imported assets (HTML, JS config, MP4 video with Range support)
app.use('/assets', express.static(ASSETS_DIR));

// Serve generated birthday photography stills
app.use('/src/assets/images', express.static(GENERATED_IMAGES_DIR));

// Default route serves the Intro Video + Profile Selection & PIN Lock screen
app.get('/', (_req, res) => {
  res.sendFile(path.join(ASSETS_DIR, 'Netflix Profile Selection & PIN Lock.html'));
});

app.get('/profiles', (_req, res) => {
  res.sendFile(path.join(ASSETS_DIR, 'Netflix Profile Selection & PIN Lock.html'));
});

// Path p1: Birthday Edition Home Page UI
app.get('/home', (_req, res) => {
  res.sendFile(path.join(ASSETS_DIR, 'Netflix Home Page UI.html'));
});

// Path p2: Memories ("Seasons & Episodes")
app.get('/memories', (_req, res) => {
  res.sendFile(path.join(ASSETS_DIR, 'memories.html'));
});

// Path p3: Squad Wishes ("Cast & Crew Wishes")
app.get('/wishes', (_req, res) => {
  res.sendFile(path.join(ASSETS_DIR, 'wishes.html'));
});

// Path p4: Secret Vault ("Post-Credits Surprise")
app.get('/secret', (_req, res) => {
  res.sendFile(path.join(ASSETS_DIR, 'secret.html'));
});

if (!process.env.VERCEL) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

export default app;
