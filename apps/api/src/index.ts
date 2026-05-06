import cors from 'cors';
import express from 'express';
import multer from 'multer';

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/upload/sample', upload.single('file'), (req, res) => {
  res.json({ message: 'Sample received', file: req.file?.filename });
});

app.post('/generate', (_req, res) => {
  res.json({ message: 'Generator stub' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
