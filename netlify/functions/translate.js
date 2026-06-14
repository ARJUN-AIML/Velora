import { buildTranslatePrompt, buildExplainPrompt, buildContextPrompt } from '../../src/utils/prompts.js'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

// Whitelist — only these models can be requested by the client
const ALLOWED_MODELS = [
  'llama-3.3-70b-versatile',
  'llama-3.1-8b-instant',
  'mixtral-8x7b-32768',
]

// Consistent headers on every response
const HEADERS = { 'Content-Type': 'application/json' }

const reply = (statusCode, body) => ({
  statusCode,
  headers: HEADERS,
  body: JSON.stringify(body),
})

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return reply(405, { error: 'Method not allowed' })
  }

  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    return reply(500, { error: 'API not configured' })
  }

  let body
  try {
    body = JSON.parse(event.body)
  } catch {
    return reply(400, { error: 'Invalid JSON body' })
  }

  const { text, sourceLang, targetLang, translation, mode, model } = body

  if (!text || !mode || !model) {
    return reply(400, { error: 'Missing required fields: text, mode, model' })
  }

  // Server-side length guard — mirrors client MAX_CHARS, prevents oversized payloads
  if (typeof text !== 'string' || text.length > 2000) {
    return reply(400, { error: 'Text exceeds maximum length of 2000 characters' })
  }

  // Validate model against whitelist
  if (!ALLOWED_MODELS.includes(model)) {
    return reply(400, { error: 'Invalid model' })
  }

  // Build prompt based on mode
  let prompt
  if (mode === 'translate') {
    if (!sourceLang || !targetLang) {
      return reply(400, { error: 'translate mode requires sourceLang and targetLang' })
    }
    prompt = buildTranslatePrompt(text, sourceLang, targetLang)
  } else if (mode === 'explain') {
    if (!translation || !targetLang) {
      return reply(400, { error: 'explain mode requires translation and targetLang' })
    }
    prompt = buildExplainPrompt(text, translation, targetLang)
  } else if (mode === 'context') {
    if (!translation || !targetLang) {
      return reply(400, { error: 'context mode requires translation and targetLang' })
    }
    prompt = buildContextPrompt(text, translation, targetLang)
  } else {
    return reply(400, { error: 'Unknown mode' })
  }

  try {
    const groqRes = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: 1024,
        temperature: 0.3,
        messages: [
          { role: 'system', content: prompt.system },
          { role: 'user',   content: prompt.user   },
        ],
      }),
    })

    if (!groqRes.ok) {
      const err = await groqRes.text()
      console.error('[GROQ API ERROR]:', err)
      return reply(502, { error: 'Translation service error' })
    }

    let groqData
    try {
      const groqText = await groqRes.text()
      groqData = groqText ? JSON.parse(groqText) : {}
    } catch (err) {
      console.error('[GROQ JSON PARSE ERROR]:', err)
      return reply(502, { error: 'Translation service error: Invalid API response' })
    }
    
    const raw = groqData.choices?.[0]?.message?.content || '{}'

    // Robust JSON extraction
    function extractJSON(text) {
      // 1. Direct parse
      try { return JSON.parse(text); } catch { /* ignore */ }
      
      // 2. Clean outer markdown
      let clean = text.replace(/^```json\s*|```\s*$/gi, '').trim();
      try { return JSON.parse(clean); } catch { /* ignore */ }

      // 3. Extract JSON object from within text
      const objectMatch = text.match(/\{[\s\S]*\}/);
      if (objectMatch) {
        try { return JSON.parse(objectMatch[0]); } catch { /* ignore */ }
      }

      return null;
    }

    const parsed = extractJSON(raw);

    if (!parsed) {
      console.error('[JSON PARSE FAILED - UNEXPECTED MODEL RESPONSE]:', { raw });
      return reply(502, { error: 'Unexpected model response' });
    }

    return reply(200, parsed)
  } catch (err) {
    console.error('[NETLIFY FUNCTION ERROR]:', err)
    return reply(500, { error: 'Internal server error' })
  }
}
