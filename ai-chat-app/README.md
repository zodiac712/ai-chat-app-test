# Verba AI Chat Interface

A simple, elegant AI chat interface with a React frontend and Node.js/Express backend. This project demonstrates a full-stack web application with a mocked AI backend that can easily be extended to integrate with real AI services.

![Verba AI Chat](https://via.placeholder.com/800x500/12121a/8b5cf6?text=Verba+AI+Chat)

## Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **CSS3** - Custom styling with CSS variables, animations, and responsive design
- **Fetch API** - For HTTP requests to the backend

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for the REST API
- **CORS** - Cross-origin resource sharing middleware

## Features

- ✅ Clean, modern chat UI with dark theme
- ✅ User message input with real-time updates
- ✅ Message history display
- ✅ Typing indicator / loading state
- ✅ Message timestamps
- ✅ Basic error handling with toast notifications
- ✅ Mobile-responsive design
- ✅ Smooth animations and transitions
- ✅ Mock AI responses with rule-based logic

## Project Structure

```
ai-chat-app/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js          # Main chat component
│   │   ├── App.css         # Component styles
│   │   ├── index.js        # React entry point
│   │   └── index.css       # Global styles
│   └── package.json
├── backend/
│   ├── server.js           # Express server with mock AI
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Running the Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

The backend will start on `http://localhost:3001`

### Running the Frontend

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will start on `http://localhost:3000`

### Environment Variables

You can configure the frontend API URL by setting:

```bash
REACT_APP_API_URL=http://localhost:3001
```

## API Endpoints

### POST /api/chat

Send a message to the AI assistant.

**Request:**
```json
{
  "message": "Hello, how are you?"
}
```

**Response:**
```json
{
  "id": "1703001234567",
  "message": "Hello! How can I assist you today?",
  "timestamp": "2024-12-19T12:00:00.000Z"
}
```

### GET /api/health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-12-19T12:00:00.000Z"
}
```

## Integrating with a Real AI Agent

To replace the mock AI with a real AI service (like OpenAI, Anthropic Claude, or a custom model), modify the `server.js` file:

### Example: OpenAI Integration

```javascript
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful customer support assistant." },
        { role: "user", content: message }
      ]
    });
    
    res.json({
      id: completion.id,
      message: completion.choices[0].message.content,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process message' });
  }
});
```

### Example: Anthropic Claude Integration

```javascript
const Anthropic = require('@anthropic-ai/sdk');

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    const response = await anthropic.messages.create({
      model: "claude-3-sonnet-20240229",
      max_tokens: 1024,
      system: "You are a helpful customer support assistant.",
      messages: [{ role: "user", content: message }]
    });
    
    res.json({
      id: response.id,
      message: response.content[0].text,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process message' });
  }
});
```

### Key Integration Points

1. **Authentication**: Store API keys securely in environment variables
2. **Context Management**: For multi-turn conversations, maintain conversation history
3. **Rate Limiting**: Implement rate limiting to prevent abuse
4. **Error Handling**: Handle API errors gracefully and provide user feedback
5. **Streaming**: For better UX, consider implementing streaming responses

## Design Decisions

- **Dark Theme**: Chosen for reduced eye strain and modern aesthetic
- **Minimal Dependencies**: Keeps the project lightweight and easy to understand
- **CSS Variables**: Enables easy theme customization
- **Mobile-First**: Responsive design that works across all device sizes
- **Accessibility**: Proper ARIA labels and keyboard navigation support

## Future Enhancements

- [ ] Message persistence (database integration)
- [ ] User authentication
- [ ] Conversation history
- [ ] File upload support
- [ ] Voice input/output
- [ ] Markdown rendering in messages
- [ ] WebSocket for real-time updates

## License

MIT License - feel free to use this project as a starting point for your own applications.
