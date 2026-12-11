import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createServer as createViteServer } from 'vite';

interface FirebaseAppletConfig {
  projectId: string;
  apiKey: string;
  firestoreDatabaseId: string;
}

const PORT = Number(process.env.PORT) || 3000;
const BOOTSTRAPPED_ADMIN_EMAIL = 'pcpulwama@gmail.com';
const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB
const UPLOAD_DIR = path.resolve(process.cwd(), 'public', 'uploads');

function loadFirebaseConfig(): FirebaseAppletConfig {
  const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
  const raw = fs.readFileSync(cfgPath, 'utf8');
  return JSON.parse(raw) as FirebaseAppletConfig;
}

async function verifyAdminFromBearer(
  authHeader: string | undefined,
  cfg: FirebaseAppletConfig
): Promise<{ uid: string; email: string } | null> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken || idToken.length > 8192) {
    return null;
  }

  const lookupRes = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(cfg.apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    }
  );
  if (!lookupRes.ok) {
    return null;
  }

  const lookupData = (await lookupRes.json()) as {
    users?: Array<{ localId?: string; email?: string; emailVerified?: boolean }>;
  };
  const account = lookupData.users?.[0];
  if (!account || !account.localId || !account.email || account.emailVerified !== true) {
    return null;
  }

  if (account.email === BOOTSTRAPPED_ADMIN_EMAIL) {
    return { uid: account.localId, email: account.email };
  }

  // Verify uid exists in /admins/{uid}
  const adminDocRes = await fetch(
    `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      cfg.projectId
    )}/databases/${encodeURIComponent(cfg.firestoreDatabaseId)}/documents/admins/${encodeURIComponent(
      account.localId
    )}`,
    {
      headers: { Authorization: `Bearer ${idToken}` },
    }
  );
  if (!adminDocRes.ok) {
    return null;
  }

  return { uid: account.localId, email: account.email };
}

function validateImageMagicBytes(buf: Buffer, mimeSubtype: string): 'jpg' | 'png' | 'webp' | null {
  if (buf.length < 12) return null;
  if (mimeSubtype === 'jpeg' || mimeSubtype === 'jpg') {
    if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
      return 'jpg';
    }
  } else if (mimeSubtype === 'png') {
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
      return 'png';
    }
  } else if (mimeSubtype === 'webp') {
    if (
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    ) {
      return 'webp';
    }
  }
  return null;
}

async function startServer() {
  const firebaseCfg = loadFirebaseConfig();
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });

  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '6mb' }));

  // Serve uploaded media cleanly with MIME sniffing disabled
  app.use(
    '/uploads',
    (_req, res, next) => {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      next();
    },
    express.static(UPLOAD_DIR, { maxAge: '7d' })
  );

  // Authenticated admin photo upload endpoint
  app.post('/api/upload', async (req: Request, res: Response) => {
    try {
      const admin = await verifyAdminFromBearer(req.headers.authorization, firebaseCfg);
      if (!admin) {
        res.status(403).json({ error: 'Verified KVK Pulwama admin authentication required.' });
        return;
      }

      const body = req.body as { dataUrl?: unknown; kind?: unknown } | undefined;
      if (!body || typeof body.dataUrl !== 'string') {
        res.status(400).json({ error: 'Missing image payload.' });
        return;
      }

      const match = /^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(
        body.dataUrl
      );
      if (!match) {
        res.status(400).json({ error: 'Only JPG, PNG, or WebP images are supported.' });
        return;
      }

      const subtype = match[1];
      const base64Payload = match[2];
      const buffer = Buffer.from(base64Payload, 'base64');

      if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
        res.status(413).json({ error: 'Image size must be under 4 MB.' });
        return;
      }

      const ext = validateImageMagicBytes(buffer, subtype);
      if (!ext) {
        res.status(400).json({ error: 'Uploaded file does not match a valid image signature.' });
        return;
      }

      const prefix = body.kind === 'event' ? 'event' : 'hero';
      const safeName = `${prefix}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
      const targetPath = path.resolve(UPLOAD_DIR, safeName);

      if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
        res.status(400).json({ error: 'Invalid target path.' });
        return;
      }

      fs.writeFileSync(targetPath, buffer);
      res.status(201).json({ url: `/uploads/${safeName}` });
    } catch {
      res.status(500).json({ error: 'Could not save uploaded photo.' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KVK Pulwama Portal running on port ${PORT}`);
  });
}

void startServer();
