const frustrationWords = ['angry', 'frustrated', 'annoyed', 'terrible', 'horrible', 'worst', 'hate', 'useless', 'stupid', 'ridiculous', 'unacceptable', 'pathetic', 'disgusting', 'furious', 'outraged', 'scam', 'fraud', 'waste', 'garbage', 'trash', 'awful', 'dumb', 'incompetent'];
const urgencyWords = ['urgent', 'emergency', 'asap', 'immediately', 'critical', 'important', 'now', 'hurry', 'deadline', 'stuck'];
const positiveWords = ['thanks', 'thank', 'great', 'awesome', 'perfect', 'excellent', 'good', 'helpful', 'appreciate', 'wonderful', 'amazing', 'nice', 'love', 'solved', 'resolved', 'fixed', 'works'];
const negativeWords = ['not', 'no', 'dont', "don't", 'doesnt', "doesn't", 'didnt', "didn't", 'cant', "can't", 'wont', "won't", 'never', 'nothing', 'nobody', 'unhelpful', 'wrong', 'bad', 'poor', 'fail', 'failed'];
const escalationPhrases = ['speak to', 'talk to', 'human', 'agent', 'manager', 'supervisor', 'real person', 'someone else', 'escalate', 'transfer'];

export function analyzeSentiment(text) {
  const lower = text.toLowerCase();
  const words = lower.replace(/[^\w\s']/g, '').split(/\s+/);

  let frustration = 0, urgency = 0, positive = 0, negative = 0;
  let wantsEscalation = false;

  words.forEach(w => {
    if (frustrationWords.includes(w)) frustration++;
    if (urgencyWords.includes(w)) urgency++;
    if (positiveWords.includes(w)) positive++;
    if (negativeWords.includes(w)) negative++;
  });

  escalationPhrases.forEach(phrase => {
    if (lower.includes(phrase)) wantsEscalation = true;
  });

  const sentiment = positive > (negative + frustration)
    ? 'positive'
    : frustration >= 2 || (negative >= 2 && frustration >= 1)
      ? 'frustrated'
      : negative > positive
        ? 'negative'
        : 'neutral';

  return { sentiment, frustration, urgency, positive, negative, wantsEscalation };
}
