export function buildTranslatePrompt(text, sourceLang, targetLang) {
  const src = sourceLang === 'auto' ? 'auto-detected' : sourceLang
  return {
    system: `You are LinguaVerse, a precision language translation engine. 
Respond ONLY with valid JSON. No markdown, no explanation outside JSON.`,
    user: `Translate the following text from ${src} to ${targetLang}.

Text: "${text}"

Respond with this exact JSON:
{
  "translation": "<translated text>",
  "detectedLang": "<detected source language name in English>"
}`,
  }
}

export function buildExplainPrompt(text, translation, targetLang) {
  return {
    system: `You are LinguaVerse, a language intelligence engine.
Respond ONLY with valid JSON. No markdown, no explanation outside JSON.`,
    user: `Analyze this translation and explain it linguistically.

Original: "${text}"
Translation (in ${targetLang}): "${translation}"

Respond with this exact JSON:
{
  "explanation": "<3-5 sentences covering: key vocabulary choices, grammatical structures used, any idiomatic expressions, and notable differences between the source and target language structures>"
}`,
  }
}

export function buildContextPrompt(text, translation, targetLang) {
  return {
    system: `You are LinguaVerse, a cultural and contextual language intelligence engine.
Respond ONLY with valid JSON. No markdown, no explanation outside JSON.`,
    user: `Provide cultural and contextual analysis for this translation.

Original: "${text}"
Translation (in ${targetLang}): "${translation}"

Respond with this exact JSON:
{
  "context": "<3-5 sentences covering: cultural nuances, register and tone (formal/informal/neutral), when and where this phrase would be used, any cultural sensitivities or connotations, and alternative phrasings if applicable>"
}`,
  }
}
