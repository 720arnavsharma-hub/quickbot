// Pre-loaded knowledge base articles
export const defaultArticles = [
  {
    id: 'kb-1', title: 'How to Update Payment Method', category: 'billing',
    content: 'Go to Settings → Payment Methods → Click "Add New" or edit existing → Enter card details → Save. Supported: Visa, Mastercard, PayPal, UPI.',
    keywords: ['payment', 'card', 'billing', 'update', 'change', 'method', 'visa', 'mastercard', 'paypal', 'upi']
  },
  {
    id: 'kb-2', title: 'Refund Policy', category: 'billing',
    content: 'Refunds are processed within 5-7 business days. To request: Go to Orders → Select order → Click "Request Refund". Full refund for cancellations within 24 hours.',
    keywords: ['refund', 'money', 'back', 'cancel', 'return', 'order', 'charge']
  },
  {
    id: 'kb-3', title: 'Reset Password', category: 'technical',
    content: 'Click "Forgot Password" on login page → Enter registered email → Check inbox for reset link → Create new password (min 8 chars, 1 uppercase, 1 number).',
    keywords: ['password', 'reset', 'forgot', 'login', 'access', 'locked', 'cant', 'sign']
  },
  {
    id: 'kb-4', title: 'App Not Loading / Crashes', category: 'technical',
    content: 'Try: 1) Clear app cache in Settings 2) Update to latest version 3) Restart device 4) Reinstall app. If issue persists, contact support with device model and OS version.',
    keywords: ['app', 'crash', 'loading', 'error', 'slow', 'bug', 'freeze', 'stuck', 'working', 'open']
  },
  {
    id: 'kb-5', title: 'Update Profile Information', category: 'account',
    content: 'Go to Profile → Edit Profile → Update your name, email, or phone → Click Save. Email changes require verification via a confirmation link.',
    keywords: ['profile', 'name', 'email', 'phone', 'update', 'change', 'edit', 'information']
  },
  {
    id: 'kb-6', title: 'Delete / Deactivate Account', category: 'account',
    content: 'Go to Settings → Account → Delete Account. Note: This is permanent after 30 days. You can reactivate within 30 days by logging in again.',
    keywords: ['delete', 'remove', 'account', 'close', 'deactivate', 'cancel', 'subscription']
  },
  {
    id: 'kb-7', title: 'Business Hours & Availability', category: 'general',
    content: 'Our support team is available Mon-Fri 9AM-6PM IST. AI bot is available 24/7. For urgent issues outside hours, email urgent@support.com.',
    keywords: ['hours', 'open', 'available', 'schedule', 'time', 'when', 'working']
  },
  {
    id: 'kb-8', title: 'Contact Information', category: 'general',
    content: 'Email: help@QuickBot.com | Phone: +91-1800-123-4567 (toll-free) | Live chat: Available on website and app | Office: Mumbai, India.',
    keywords: ['contact', 'phone', 'email', 'reach', 'address', 'call', 'number', 'talk']
  },
  {
    id: 'kb-9', title: 'Shipping & Delivery', category: 'billing',
    content: 'Standard delivery: 5-7 days. Express: 1-2 days. Track orders in Orders → Track. Free shipping on orders above ₹499.',
    keywords: ['shipping', 'delivery', 'track', 'order', 'when', 'arrive', 'dispatch', 'courier']
  },
  {
    id: 'kb-10', title: 'Two-Factor Authentication', category: 'technical',
    content: 'Enable 2FA: Settings → Security → Two-Factor Auth → Choose SMS or Authenticator App → Follow setup. Backup codes are generated — save them securely.',
    keywords: ['2fa', 'two', 'factor', 'authentication', 'security', 'otp', 'verification', 'secure']
  }
];

export function getDefaultArticles() {
  return defaultArticles.map(a => ({ ...a }));
}

export function searchKnowledgeBase(query, articles) {
  if (!query || !articles.length) return { article: null, confidence: 0 };

  const queryWords = query.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/).filter(w => w.length > 2);
  if (!queryWords.length) return { article: null, confidence: 0 };

  const stopWords = new Set(['the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had', 'her', 'was', 'one', 'our', 'out', 'has', 'have', 'been', 'some', 'them', 'than', 'its', 'over', 'such', 'that', 'this', 'with', 'will', 'each', 'make', 'like', 'from', 'just', 'what', 'how', 'does', 'want', 'need', 'help', 'please']);
  const filteredQuery = queryWords.filter(w => !stopWords.has(w));
  const searchTerms = filteredQuery.length ? filteredQuery : queryWords;

  const results = articles.map(article => {
    const allKeywords = [...article.keywords, ...article.title.toLowerCase().split(/\s+/)];
    let score = 0;
    let exactMatches = 0;

    searchTerms.forEach(word => {
      allKeywords.forEach(kw => {
        if (kw === word) { score += 3; exactMatches++; }
        else if (kw.includes(word) || word.includes(kw)) { score += 1; }
      });
    });

    // Bonus for title match
    const titleLower = article.title.toLowerCase();
    searchTerms.forEach(w => { if (titleLower.includes(w)) score += 2; });

    const maxPossible = searchTerms.length * 5;
    const confidence = Math.min(95, Math.round((score / Math.max(maxPossible, 1)) * 100));

    return { article, confidence, exactMatches };
  });

  results.sort((a, b) => b.confidence - a.confidence || b.exactMatches - a.exactMatches);
  return results[0] || { article: null, confidence: 0 };
}
