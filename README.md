# Speech‑to‑Speech GPT‑5 Agent

This project implements a simple speech‑to‑speech conversational agent using OpenAI’s APIs. It records audio from your browser, transcribes it with Whisper, sends the transcript to the GPT‑5 chat model for a response, then converts the response back into speech using the text‑to‑speech API.

## Features

- Uses OpenAI’s Whisper model for speech‑to‑text transcription【173042457780549†L639-L645】.
- Sends the transcribed text to OpenAI’s GPT‑5 model, which provides advanced reasoning and coding capabilities【693568996006324†L42-L50】.
- Converts the GPT‑5 response into speech using the `tts-1` voice model【670576829364358†L42-L50】.
- Simple web interface with a start/stop recording button, displays the GPT‑5 response text, and plays back the synthesized speech.

## Setup

1. Clone this repository or download the files.
2. Copy `.env.example` to `.env` and provide your OpenAI API key.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open your browser and navigate to `http://localhost:3000` to use the application.

## Notes

- This is a demo project. The GPT‑5 model was released in August 2025【693568996006324†L42-L50】 and offers improved reasoning and coding support.
- Make sure you have Node.js and npm installed on your system.
- For security, never expose your OpenAI API key in client‑side code.
