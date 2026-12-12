# ZuesAI — JARVIS-inspired AI website

A responsive, futuristic AI chat interface prepared for Vercel deployment.

## Features
- OpenAI Responses API integration through a server-side function
- API key kept in server environment variables (never in browser code)
- Responsive desktop/mobile interface
- Browser-local chat archive
- Image attachments (up to 5 MB)
- Voice input where browser speech recognition is supported
- Optional spoken AI replies
- Futuristic cyan/blue reactor-inspired UI

## Deploy publicly with Vercel
1. Create a GitHub repository and upload the contents of this folder.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. In **Environment Variables**, add:
   - `OPENAI_API_KEY` = your private API key
   - `OPENAI_MODEL` = `gpt-4.1-mini` (optional; change to a model available to your API account)
5. Deploy. Vercel will provide a public `*.vercel.app` URL.

Never put your API key in `public/index.html`, GitHub, or a message. If a key is ever exposed, revoke it and create a new one.

## Run locally
Requires Node.js 18+.
```bash
npm install
npx vercel dev
```
Then open the local URL shown by Vercel CLI.

## Notes and limitations
- Chat history is stored in this browser only; there is no cloud account system or cross-device sync.
- This starter has no user registration. Do not use it to store sensitive personal information.
- API calls can incur charges according to your OpenAI API account. Set usage limits in your API account.
- Image input depends on the model configured in `OPENAI_MODEL` supporting image input.
- Voice input availability depends on the browser and device.
