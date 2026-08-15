/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleAuth } from 'google-auth-library';
import { createServer as createViteServer } from 'vite';

function isValidHttpUrl(stringUrl?: string | null): boolean {
  if (!stringUrl || typeof stringUrl !== 'string') return false;
  const trimmed = stringUrl.trim();
  if (trimmed.includes('?') || trimmed === '' || (!trimmed.startsWith('http://') && !trimmed.startsWith('https://'))) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  app.post('/api/maps-grounding', async (req: Request, res: Response): Promise<any> => {
    try {
      const { useVertexAI, model, requestBody } = req.body;
      const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;

      const configuredProxy = process.env.DOWNSTREAM_PROXY_URL;
      const candidateProxy = isValidHttpUrl(configuredProxy)
        ? configuredProxy!.trim()
        : "https://chat-with-maps-proxy-302254163709.us-central1.run.app";

      const downstreamProxy = isValidHttpUrl(candidateProxy) ? candidateProxy : null;

      if (downstreamProxy) {
        try {
          // Strip trailing slash if present so URLs never have double slashes (//api)
          const cleanProxyUrl = downstreamProxy.replace(/\/+$/, '');
          let headers: Record<string, string> = {
            'Content-Type': 'application/json',
          };

          try {
            const auth = new GoogleAuth();
            const client = await auth.getIdTokenClient(cleanProxyUrl);
            const idTokenHeaders = await client.getRequestHeaders();
            if (idTokenHeaders['Authorization']) {
              headers['Authorization'] = idTokenHeaders['Authorization'];
            }
          } catch (authError: any) {
            // Optional token auth, proceed if public
          }

          const apiResponse = await fetch(`${cleanProxyUrl}/api/maps-grounding`, {
            method: 'POST',
            headers,
            body: JSON.stringify({ useVertexAI, model, requestBody: req.body.requestBody || req.body }),
          });

          if (apiResponse.ok) {
            const contentType = apiResponse.headers.get('content-type') || '';
            if (contentType.includes('application/json')) {
              const data = await apiResponse.json();
              return res.status(apiResponse.status).json(data);
            }
          }
          console.warn(`Downstream proxy failed with status ${apiResponse.status}, falling back to direct API.`);
        } catch (proxyError: any) {
          console.warn('Downstream proxy call error, falling back to direct API:', proxyError.message);
        }
      }

      let endpoint: string;
      let headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      let bodyToSend = JSON.parse(JSON.stringify(req.body.requestBody || req.body));

      let useDirectVertex = false;
      let accessToken = '';

      if (useVertexAI) {
        try {
          const auth = new GoogleAuth({
            scopes: 'https://www.googleapis.com/auth/cloud-platform',
          });
          const client = await auth.getClient();
          const tokenResponse = await client.getAccessToken();
          accessToken = tokenResponse.token || '';
          if (accessToken) {
            useDirectVertex = true;
          }
        } catch (adcErr: any) {
          // ADC not available in current sandbox
        }
      }

      if (useDirectVertex && accessToken) {
        // 1. Direct Gemini Enterprise (aiplatform.googleapis.com)
        const activeModel = model || 'gemini-2.5-pro';
        const projectId = req.body.projectId || process.env.GCP_PROJECT_ID || 'maps-grounding-001';
        const rawLocation = req.body.location || process.env.GCP_LOCATION || 'us-central1';
        const location = rawLocation;

        const host = location === 'global' ? 'aiplatform.googleapis.com' : `${location}-aiplatform.googleapis.com`;
        endpoint = `https://${host}/v1beta1/projects/${projectId}/locations/${location}/publishers/google/models/${activeModel}:generateContent`;
        headers['Authorization'] = `Bearer ${accessToken}`;
      } else {
        // 2. Google AI Studio (Gemini Developer API Key fallback)
        if (!apiKey) {
          return res.status(400).json({ error: 'Gemini API Key is not configured on the server.' });
        }

        const activeModel = model ? (model.includes('live') ? 'gemini-3.5-flash' : model) : 'gemini-3.5-flash';
        endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${activeModel}:generateContent`;
        headers['x-goog-api-key'] = apiKey;

        if (bodyToSend.tools && Array.isArray(bodyToSend.tools)) {
          bodyToSend.tools = bodyToSend.tools.map((t: any) => {
            if (t.googleMaps || t.google_maps) {
              return { googleMaps: {} };
            }
            return t;
          });
        }
      }

      const apiResponse = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(bodyToSend),
      });

      const contentType = apiResponse.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        const rawText = await apiResponse.text();
        console.error(`❌ Non-JSON response (${apiResponse.status}):`, rawText.substring(0, 500));
        return res.status(apiResponse.status).json({
          error: `API returned non-JSON response (status ${apiResponse.status}): ${rawText.substring(0, 400)}` 
        });
      }

      const data = await apiResponse.json();
      return res.status(apiResponse.status).json(data);
    } catch (error: any) {
      console.error('Proxy Server Error:', error);
      return res.status(500).json({ error: error.message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
