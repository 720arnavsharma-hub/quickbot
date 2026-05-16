# AI Customer Support Bot

This project is a React-based Artificial Intelligence Customer Support Bot. It features a modern, responsive chat interface designed to simulate handling customer queries through rule-based logic and a local knowledge base.

## Features

- Chat Interface: A real-time chat interface where users can communicate with the AI.
- Knowledge Base: A built-in, local knowledge base for storing articles and FAQs.
- AI Processing Engine: Simulated AI engine that matches user queries to knowledge base articles using keyword analysis, confidence scoring, and intent classification.
- Escalation Protocol: Automatically escalates conversations to human agents if the confidence score is too low or if the user shows frustration.
- Admin Dashboard: Tracks the number of total chats, resolved queries, and escalations.
- Agent Queue: A dedicated panel for human agents to review and handle escalated tickets.

## System Requirements

To run this project locally, ensure you have the following installed on your machine:
- Node.js (v16.0.0 or higher)
- npm (Node Package Manager)

## Installation

1. Navigate to the project directory:
   cd "d:\work folder\chatbot"

2. Install the necessary dependencies:
   npm install

## Running the Application

To start the development server, run the following command in the project directory:

npm run dev

Once the server starts, open your browser and navigate to the local server URL provided in the terminal (typically http://localhost:3000 or http://localhost:5173).

## Building for Production

If you need to build the project for a production environment, run:

npm run build

The built files will be located in the `dist` directory.

## Project Structure

- `src/components`: Contains shared React components such as the sidebar navigation.
- `src/pages`: Contains the main application views (Chat, Dashboard, Escalation, Knowledge Base).
- `src/context`: Contains the AppContext to manage the global application state.
- `src/services`: Contains the core logic services:
  - `aiEngine.js`: Handles intent detection and response generation.
  - `knowledgeBase.js`: Manages the article search and retrieval algorithms.
  - `sentimentAnalyzer.js`: Analyzes user messages for frustration or escalation intent.
- `src/styles`: Contains vanilla CSS files structured modularly.
