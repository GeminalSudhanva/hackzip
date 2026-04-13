import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key_for_dev';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hackfusion';

// Ensure uploads directory exists
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// --- MONGODB SCHEMAS ---
const teamSchema = new mongoose.Schema({
  teamName: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  teamCode: { type: String, unique: true },
  collegeName: { type: String, default: '' },
  teamSize: { type: Number, default: 0 },
  members: [{
    name: String,
    phone: String,
    email: String
  }],
  payment: {
    status: { type: String, enum: ['pending', 'pending verification', 'verified', 'rejected'], default: 'pending' },
    screenshotUrl: { type: String, default: '' },
    transactionId: { type: String, default: '' }
  },
  registrationStatus: { type: String, enum: ['incomplete', 'completed', 'verified'], default: 'incomplete' },
  createdAt: { type: Date, default: Date.now }
});
const Team = mongoose.model('Team', teamSchema);

const updateSchema = new mongoose.Schema({
  title: String,
  description: String,
  timestamp: { type: Date, default: Date.now }
});
const Update = mongoose.model('Update', updateSchema);

const feedbackSchema = new mongoose.Schema({
  name: String,
  college: String,
  category: String,
  rating: Number,
  feedbackText: String,
  suggestions: String,
  timestamp: { type: Date, default: Date.now }
});
const Feedback = mongoose.model('Feedback', feedbackSchema);

const itemSchema = new mongoose.Schema({
  type: String,
  name: String,
  phone: String,
  description: String,
  location: String,
  timestamp: { type: Date, default: Date.now }
});
const Item = mongoose.model('Item', itemSchema);

// --- DB CONNECTION ---
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error. Please ensure MongoDB is running or MONGODB_URI is set:', err));

// --- MIDDLEWARE ---
app.use(express.json());
app.use('/uploads', express.static(uploadDir));

const authenticate = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.teamId = decoded.teamId;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// --- API ROUTES ---
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Auth
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { teamName, password } = req.body;
    if (!teamName || password?.length < 6) {
      return res.status(400).json({ error: 'Invalid team name or password too short (min 6)' });
    }
    const existing = await Team.findOne({ teamName });
    if (existing) return res.status(400).json({ error: 'Team name already exists' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const teamCode = `HF-2026-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const team = new Team({ teamName, password: hashedPassword, teamCode });
    await team.save();
    
    const token = jwt.sign({ teamId: team._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, team: { id: team._id, teamName: team.teamName, status: team.registrationStatus, teamCode: team.teamCode } });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/signin', async (req, res) => {
  try {
    const { teamName, password } = req.body;
    const team = await Team.findOne({ teamName });
    if (!team) return res.status(400).json({ error: 'Invalid credentials' });
    
    const isMatch = await bcrypt.compare(password, team.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });
    
    const token = jwt.sign({ teamId: team._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, team: { id: team._id, teamName: team.teamName, status: team.registrationStatus } });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/auth/me', authenticate, async (req: any, res: any) => {
  try {
    const team = await Team.findById(req.teamId).select('-password');
    if (!team) return res.status(404).json({ error: 'Team not found' });
    res.json(team);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Registration Flow
app.post('/api/registration/step1', authenticate, async (req: any, res: any) => {
  try {
    const { collegeName, teamSize } = req.body;
    const team = await Team.findByIdAndUpdate(req.teamId, { collegeName, teamSize }, { new: true });
    res.json(team);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/registration/step2', authenticate, async (req: any, res: any) => {
  try {
    const { members } = req.body;
    const team = await Team.findByIdAndUpdate(req.teamId, { members }, { new: true });
    res.json(team);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/registration/payment', authenticate, upload.single('screenshot'), async (req: any, res: any) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Screenshot required' });
    const screenshotUrl = `/uploads/${req.file.filename}`;
    const { transactionId } = req.body;
    
    const team = await Team.findByIdAndUpdate(req.teamId, {
      'payment.status': 'pending verification',
      'payment.screenshotUrl': screenshotUrl,
      'payment.transactionId': transactionId || '',
      registrationStatus: 'completed'
    }, { new: true });
    
    res.json(team);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/team/update', authenticate, async (req: any, res: any) => {
  try {
    const team = await Team.findById(req.teamId);
    if (!team) return res.status(404).json({ error: 'Team not found' });
    if (team.registrationStatus === 'verified') {
      return res.status(403).json({ error: 'Cannot edit team details after verification' });
    }
    
    const { collegeName, teamSize, members } = req.body;
    const updatedTeam = await Team.findByIdAndUpdate(req.teamId, { collegeName, teamSize, members }, { new: true });
    res.json(updatedTeam);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/updates', async (req, res) => {
  try {
    const updates = await Update.find().sort({ timestamp: -1 });
    res.json(updates);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/updates', async (req, res) => {
  try {
    const update = new Update(req.body);
    await update.save();
    res.json(update);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Stats
app.get('/api/stats/registrations', async (req, res) => {
  try {
    const count = await Team.countDocuments({ registrationStatus: { $in: ['completed', 'verified'] } });
    res.json({ count });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Feedbacks
app.get('/api/feedbacks', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ timestamp: -1 }).limit(50);
    res.json(feedbacks);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/feedbacks', async (req, res) => {
  try {
    const feedback = new Feedback(req.body);
    await feedback.save();
    res.json(feedback);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Items (Lost & Found)
app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.find().sort({ timestamp: -1 }).limit(50);
    res.json(items);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const item = new Item(req.body);
    await item.save();
    res.json(item);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
