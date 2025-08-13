const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const { OpenAI } = require('openai');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.static('public'));

const upload = multer({ dest: 'uploads/' });

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post('/process_audio', upload.single('audio'), async (req, res) => {
  try {
    const filePath = req.file.path;

    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(filePath),
      model: 'whisper-1'
    });

    const userMessage = transcription.text;

    const completion = await openai.chat.completions.create({
      messages: [
        { role: 'system', content: 'You are a helpful AI assistant.' },
        { role: 'user', content: userMessage }
      ],
      model: 'gpt-5'
    });

    const responseText = completion.choices[0].message.content;

    const speech = await openai.audio.speech.create({
      model: 'tts-1',
      voice: 'nova',
      input: responseText
    });

    const buffer = Buffer.from(await speech.arrayBuffer());
    const base64Audio = buffer.toString('base64');

    res.json({ text: responseText, audio: base64Audio });
  } catch (error) {
    console.error('Error processing audio:', error);
    res.status(500).json({ error: 'Error processing audio' });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
