import { searchKnowledgeBase } from './knowledgeBase';
import { analyzeSentiment } from './sentimentAnalyzer';

const greetingPatterns = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'greetings', 'sup', 'yo'];
const goodbyePatterns = ['bye', 'goodbye', 'see you', 'take care', 'thanks bye', 'thank you bye', 'cya'];
const thankPatterns = ['thanks', 'thank you', 'thx', 'appreciate', 'ty'];

function detectIntent(text) {
  const lower = text.toLowerCase().trim();
  if (greetingPatterns.some(g => lower.startsWith(g) || lower === g)) return 'greeting';
  if (goodbyePatterns.some(g => lower.includes(g))) return 'goodbye';
  if (thankPatterns.some(t => lower.startsWith(t)) && lower.split(/\s+/).length <= 4) return 'thanks';
  if (lower.includes('yes') && lower.split(/\s+/).length <= 3) return 'affirmative';
  if ((lower.includes('no') || lower.includes('not really') || lower.includes('nope')) && lower.split(/\s+/).length <= 4) return 'negative';
  return 'query';
}

const greetingResponses = [
  "Hello! 👋 Welcome to QuickBot. How can I help you today?",
  "Hi there! 😊 I'm your AI support assistant. What can I help you with?",
  "Hey! Welcome! I'm here to help with any questions. What do you need?"
];
const goodbyeResponses = [
  "Goodbye! 👋 Thanks for chatting with us. Have a great day!",
  "Take care! Feel free to reach out anytime you need help. 😊",
  "Bye! Hope I was able to help. We're always here if you need us!"
];
const thankResponses = [
  "You're welcome! 😊 Is there anything else I can help with?",
  "Happy to help! Let me know if you have any other questions.",
  "Glad I could assist! Anything else you need?"
];

function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

export function processMessage(text, kbArticles, conversationHistory = []) {
  const sentiment = analyzeSentiment(text);
  const intent = detectIntent(text);

  // Emergency triggers
  const emergencyKeywords = ['fraud', 'scam', 'scammed', 'police', 'stolen', 'medical', 'urgent', 'death', 'hospital', 'emergency', 'dying', 'accident'];
  const hasEmergency = emergencyKeywords.some(keyword => text.toLowerCase().includes(keyword));
  
  if (hasEmergency) {
    return {
      response: "This sounds like an emergency. I am escalating this immediately to our highest priority live queue. An agent will be with you right now.",
      confidence: 100, intent: 'emergency', shouldEscalate: true, sentiment,
      category: 'emergency', priority: 'critical'
    };
  }

  // Escalation request
  if (sentiment.wantsEscalation) {
    return {
      response: "I understand you'd like to speak with a human agent. Let me transfer you right away. 🔄\n\nA support agent will be with you shortly.",
      confidence: 100, intent: 'escalation', shouldEscalate: true, sentiment,
      category: 'general'
    };
  }

  // Greeting
  if (intent === 'greeting') {
    return {
      response: pickRandom(greetingResponses),
      confidence: 100, intent, shouldEscalate: false, sentiment,
      category: 'general',
      quickReplies: ['Billing issue', 'Technical problem', 'Account help', 'Track my order']
    };
  }

  // Goodbye
  if (intent === 'goodbye') {
    return {
      response: pickRandom(goodbyeResponses),
      confidence: 100, intent, shouldEscalate: false, sentiment,
      category: 'general', shouldResolve: true
    };
  }

  // Thanks
  if (intent === 'thanks') {
    return {
      response: pickRandom(thankResponses),
      confidence: 100, intent, shouldEscalate: false, sentiment,
      category: 'general',
      quickReplies: ['No, that\'s all!', 'Yes, one more question']
    };
  }

  // Frustrated user — lower threshold
  if (sentiment.sentiment === 'frustrated') {
    const result = searchKnowledgeBase(text, kbArticles);
    if (result.confidence >= 50) {
      return {
        response: `I'm really sorry for the frustration. 😔 Let me help you right away.\n\n${result.article.content}\n\nIf this doesn't resolve your issue, I can connect you with a human agent immediately.`,
        confidence: result.confidence, intent: 'query', shouldEscalate: false, sentiment,
        category: result.article.category,
        quickReplies: ['This helped, thanks!', 'Connect me to an agent']
      };
    }
    return {
      response: "I'm sorry you're having trouble. 😔 I want to make sure you get the best help possible. Let me connect you with a human agent right away.",
      confidence: 20, intent: 'query', shouldEscalate: true, sentiment,
      category: 'general'
    };
  }

  // Negative feedback on previous answer
  if (intent === 'negative') {
    return {
      response: "I'm sorry about that. Could you please describe your issue in more detail? I'll try my best to find the right answer for you, or I can connect you to an agent.",
      confidence: 60, intent: 'query', shouldEscalate: false, sentiment,
      category: 'general',
      quickReplies: ['Talk to an agent']
    };
  }

  // Main query — search KB
  const result = searchKnowledgeBase(text, kbArticles);

  // Loop detection — check history for repeated failures or loops
  // Check if the last 5 bot messages had low confidence OR were the same category
  const recentBotMsgs = conversationHistory.filter(m => m.sender === 'bot').slice(-5);
  
  // If we have 5 messages and they are all low confidence, or all the same category without resolving
  if (recentBotMsgs.length === 5) {
    const allLowConf = recentBotMsgs.every(m => m.confidence && m.confidence < 70);
    // If the bot has answered 5 times with low confidence, escalate.
    if (allLowConf) {
      return {
        response: "I'm having trouble finding the exact right answer for you after trying a few times. Let me connect you with a human support agent who can help better. 🔄",
        confidence: 15, intent: 'query', shouldEscalate: true, sentiment,
        category: 'general'
      };
    }
  }

  if (result.confidence >= 70) {
    return {
      response: result.article.content,
      confidence: result.confidence, intent: 'query', shouldEscalate: false, sentiment,
      category: result.article.category,
      matchedArticle: result.article.title,
      quickReplies: ['Thanks, that helped!', 'I need more help', 'Talk to an agent']
    };
  }

  if (result.confidence >= 40) {
    return {
      response: `I found something that might help:\n\n${result.article.content}\n\nDid this answer your question?`,
      confidence: result.confidence, intent: 'query', shouldEscalate: false, sentiment,
      category: result.article.category,
      matchedArticle: result.article.title,
      quickReplies: ['Yes, thanks!', 'No, not quite', 'Talk to an agent']
    };
  }

  return {
    response: "I'm not sure I have the answer to that. Could you rephrase your question or provide more details? You can also ask me about:\n\n• Billing & payments\n• Technical issues\n• Account management\n• General inquiries",
    confidence: 15, intent: 'query', shouldEscalate: false, sentiment,
    category: 'general',
    quickReplies: ['Billing issue', 'Technical problem', 'Talk to an agent']
  };
}
