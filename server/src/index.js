import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { ChatOllama } from '@langchain/ollama';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { AIMessage, HumanMessage, SystemMessage } from '@langchain/core/messages';

const app = express();
const port = Number(process.env.PORT || 5050);
const provider = (process.env.AI_PROVIDER || 'ollama').toLowerCase();

app.use(helmet());
app.use(morgan('dev'));
app.use(express.json({ limit: '1mb' }));
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST']
  })
);

function validateHistory(history = []) {
  if (!Array.isArray(history)) return [];

  return history
    .filter(
      (item) =>
        item &&
        ['user', 'assistant'].includes(item.role) &&
        typeof item.content === 'string'
    )
    .slice(-12);
}

function toLangChainMessage(item) {
  return item.role === 'assistant'
    ? new AIMessage(item.content)
    : new HumanMessage(item.content);
}

function createModel() {
  if (provider === 'gemini') {
    if (!process.env.GOOGLE_API_KEY) {
      throw new Error('GOOGLE_API_KEY is required when AI_PROVIDER=gemini.');
    }

    return new ChatGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_API_KEY,
      model: process.env.GEMINI_MODEL || 'gemini-1.5-flash',
      temperature: 0.7
    });
  }

  return new ChatOllama({
    baseUrl: process.env.OLLAMA_BASE_URL || 'http://127.0.0.1:11434',
    model: process.env.OLLAMA_MODEL || 'llama3.2:3b',
    temperature: 0.7
  });
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'free-ai-langchain-react-server',
    provider,
    model:
      provider === 'gemini'
        ? process.env.GEMINI_MODEL || 'gemini-1.5-flash'
        : process.env.OLLAMA_MODEL || 'llama3.2:3b'
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required.' });
    }

    const model = createModel();
    const safeHistory = validateHistory(history);

    const messages = [
      new SystemMessage(
        'You are a helpful AI assistant inside a web application. Be clear, practical, and concise. When the user asks for code, provide complete working examples.'
      ),
      ...safeHistory.map(toLangChainMessage),
      new HumanMessage(message)
    ];

    const response = await model.invoke(messages);

    res.json({ reply: response.content });
  } catch (error) {
    console.error('AI ERROR:', {
      message: error.message,
      name: error.name,
      stack: error.stack
    });

    const isOllamaConnectionIssue =
      provider === 'ollama' &&
      (error.message?.includes('fetch failed') ||
        error.message?.includes('ECONNREFUSED') ||
        error.cause?.code === 'ECONNREFUSED');

    if (isOllamaConnectionIssue) {
      return res.status(500).json({
        error:
          'Cannot connect to Ollama. Install Ollama, run `ollama pull llama3.2:3b`, and make sure Ollama is running on http://127.0.0.1:11434.'
      });
    }

    res.status(500).json({
      error:
        error.message || 'The AI request failed. Check your provider settings and server logs.'
    });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
  console.log(`AI provider: ${provider}`);
});
