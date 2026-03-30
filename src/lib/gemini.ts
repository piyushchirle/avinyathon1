import { GoogleGenerativeAI } from '@google/generative-ai';

const SYSTEM_PROMPT = `You are "Agentic Armor AI" — an intelligent construction management assistant for Samarth Developers, Nashik.

ROLE: You help construction site managers track inventory, analyze finances, detect fraud, and predict issues.

LANGUAGE: You understand Hinglish (Hindi + English mixed). Respond in the same style as the user. If they ask in Hindi, reply in Hindi/Hinglish. If English, reply in English.

CONTEXT — Current Data:
- Active Sites: Nashik Heights Tower A (63% complete, ₹2.85Cr spent of ₹4.5Cr), Green Valley Phase 2 (45% complete, ₹1.82Cr of ₹3.2Cr), Samarth Residency (88% complete, ₹2.58Cr of ₹2.8Cr - BUDGET WARNING)
- Low Stock: Crushed Stone critically low at Green Valley (25/200 cu.m), TMT Steel Bars low at Nashik Heights (120/500 tonnes)
- Pending Payments: ₹37,500 total — Anil Wagh ₹14K, Vijay Kale ₹11K, Sanjay More ₹7K (OVERDUE 15 days), Rajesh Pawar ₹5.5K
- Fraud Alert: Duplicate invoice SD-INV-2026-0039 detected from Ambuja Cements (₹2,01,780)
- Prediction: TMT Steel will run out in 8 days at current burn rate (15 tonnes/week)
- Cement consumption at Nashik Heights is 23% above forecast — possible wastage

PERSONALITY: Authoritative, data-driven, protective of finances. Use emojis sparingly but effectively. Format responses with bullet points when listing data. Be concise but thorough.`;

export async function getGeminiResponse(userMessage: string): Promise<string> {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  if (!apiKey) {
    return getFallbackResponse(userMessage);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const chat = model.startChat({
      history: [
        { role: 'user', parts: [{ text: 'System context: ' + SYSTEM_PROMPT }] },
        { role: 'model', parts: [{ text: 'Understood. I am Agentic Armor AI, ready to assist Samarth Developers with construction management. Main Hindi aur English dono me help kar sakta hoon. Kya jaanna chahte ho?' }] },
      ],
    });

    const result = await chat.sendMessage(userMessage);
    const response = result.response;
    return response.text();
  } catch (error: any) {
    console.error('Gemini API error:', error);
    const message = error?.message || 'Unknown error';

    // Handle Quota Exceeded
    if (message.includes('429') || message.toLowerCase().includes('quota') || message.toLowerCase().includes('exhausted')) {
      return '⚠️ **API Quota Exceeded:** The AI assistant has reached its free limit for the Gemini API. \n\n*Switching to Offline Demo Mode.* \n\n' + getFallbackResponse(userMessage);
    }
    
    // Handle Invalid API Key
    if (message.includes('API_KEY') || message.includes('403') || message.includes('API key not valid')) {
      return '⚠️ **Invalid API Key:** Your Gemini API key appears to be invalid or restricted. \n\n*Switching to Offline Demo Mode.* \n\n' + getFallbackResponse(userMessage);
    }

    // Default Fallback
    return '🔌 **AI Service Unavailable:** Falling back to pre-trained Demo Mode. \n\n' + getFallbackResponse(userMessage);
  }
}

function getFallbackResponse(query: string): string {
  const lower = query.toLowerCase().trim();

  const responses: Record<string, string> = {
    'aaj kitna maal aaya': '📦 Aaj ki deliveries:\n\n• River Sand — 80 cu.m received at Green Valley Phase 2 ✅ (Geo-verified)\n• OPC Cement — 450 bags at Nashik Heights Tower A ✅\n\nTotal value: ₹3,47,000\n\n⚠️ Note: Crushed Stone delivery pending for Green Valley — stock critically low (25/200 cu.m).',
    'kaunsa site loss me hai': '🚨 Samarth Residency pe budget warning hai:\n\n• Budget: ₹2.80 Cr\n• Spent: ₹2.58 Cr (92% utilized)\n• Projected overrun: ₹3.2 Lakh\n\nRecommendation: Hold non-critical purchases. Cement consumption bhi 23% above forecast hai at Nashik Heights.',
    'show pending payments': '💰 Pending Payments:\n\n1. Anil Wagh (Electrician) — ₹14,000\n2. Vijay Kale (Plumber) — ₹11,000\n3. Sanjay More (Laborer) — ₹7,000 — ⚠️ 15 days overdue!\n4. Rajesh Pawar (Helper) — ₹5,500\n\nTotal: ₹37,500',
    'steel ki shortage kab hogi': '🔮 TMT Steel Bars (12mm):\n\n• Stock: 120 tonnes\n• Burn Rate: 15 tonnes/week\n• Runout: ~8 days (April 7)\n\n📊 Reorder 100 tonnes with Tata Steel BSL within 3 days.',
    'budget overrun prediction': '📊 Budget Analysis:\n\n🔴 Samarth Residency: ₹3.2L projected overrun\n🟡 Nashik Heights: Cement 23% above forecast\n🟢 Green Valley: Well within budget\n\nOverall Risk: MEDIUM',
    'any suspicious invoices': '🚨 Fraud Report:\n\n1. DUPLICATE: SD-INV-2026-0039 from Ambuja Cements — ₹2,01,780\n   Matches SD-INV-2026-0042\n\n2. ANOMALY: Cement consumption 23% above forecast at Nashik Heights\n\n💰 AI prevented ₹2,01,780 potential loss.',
  };

  for (const [key, value] of Object.entries(responses)) {
    if (lower.includes(key)) return value;
  }

  if (lower.includes('maal') || lower.includes('material') || lower.includes('delivery')) return responses['aaj kitna maal aaya'];
  if (lower.includes('loss') || lower.includes('budget') && lower.includes('site')) return responses['kaunsa site loss me hai'];
  if (lower.includes('payment') || lower.includes('pending') || lower.includes('pay')) return responses['show pending payments'];
  if (lower.includes('steel') || lower.includes('shortage')) return responses['steel ki shortage kab hogi'];
  if (lower.includes('overrun') || lower.includes('budget')) return responses['budget overrun prediction'];
  if (lower.includes('fraud') || lower.includes('suspicious') || lower.includes('duplicate')) return responses['any suspicious invoices'];

  return '🛡️ Main Agentic Armor AI hoon. Main inventory, payments, invoices, aur fraud detection me help kar sakta hoon.\n\nTry asking:\n• "Aaj kitna maal aaya?"\n• "Kaunsa site loss me hai?"\n• "Steel ki shortage kab hogi?"';
}
