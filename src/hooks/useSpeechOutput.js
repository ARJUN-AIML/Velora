import { useState, useCallback, useEffect, useRef } from 'react'

export function useSpeechOutput() {
  const [speaking, setSpeaking] = useState(false)
  const [loadingVoice, setLoadingVoice] = useState(false)
  const [voiceWarning, setVoiceWarning] = useState(null)
  const [supported] = useState(() => typeof window !== 'undefined' && 'speechSynthesis' in window)
  
  const voicesRef = useRef([])
  const queueRef = useRef(null)

  const findBestVoice = useCallback((lang) => {
    const voices = voicesRef.current
    if (!voices.length) return null

    // 1. Exact match (e.g. ta-IN)
    let voice = voices.find(v => v.lang.replace('_', '-') === lang)
    if (voice) return { voice, warning: null }

    // 2. Broad language match
    const baseLang = lang.split('-')[0]
    voice = voices.find(v => v.lang.startsWith(baseLang))
    if (voice) return { voice, warning: null }

    // 3. Regional fallback for Tamil
    if (lang === 'ta-IN') {
      voice = voices.find(v => v.lang === 'en-IN' || v.lang === 'hi-IN')
      if (voice) return { voice, warning: 'Native Tamil voice not available on this device. Using fallback voice.' }
    }

    // 4. Default system voice
    voice = voices.find(v => v.default) || voices[0]
    return { voice, warning: 'Native voice not available on this device. Using default system voice.' }
  }, [])

  const speak = useCallback((text, lang = 'en-US') => {
    if (!supported || !text) return

    setVoiceWarning(null)

    if (voicesRef.current.length === 0) {
      setLoadingVoice(true)
      queueRef.current = { text, lang }
      
      // Fallback timeout if voices never load
      setTimeout(() => {
        if (queueRef.current) {
          queueRef.current = null
          setLoadingVoice(false)
          setVoiceWarning('Could not load browser voices.')
        }
      }, 3000)
      return
    }

    setLoadingVoice(false)
    window.speechSynthesis.cancel()

    const { voice, warning } = findBestVoice(lang) || {}
    if (warning) setVoiceWarning(warning)

    const utt = new SpeechSynthesisUtterance(text)
    if (voice) utt.voice = voice
    utt.lang = voice ? voice.lang : lang
    utt.rate = 0.95
    utt.pitch = 1

    utt.onstart = () => setSpeaking(true)
    utt.onend   = () => setSpeaking(false)
    utt.onerror = () => setSpeaking(false)
    
    window.speechSynthesis.speak(utt)
  }, [supported, findBestVoice])

  // Load voices securely
  useEffect(() => {
    if (!supported) return
    
    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices()
      if (v.length > 0) {
        voicesRef.current = v
        if (queueRef.current) {
          const { text, lang } = queueRef.current
          queueRef.current = null
          speak(text, lang)
        }
      }
    }
    
    loadVoices()
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices
    }
  }, [supported, speak])

  const stop = useCallback(() => {
    queueRef.current = null
    setLoadingVoice(false)
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [])

  return { speaking, loadingVoice, voiceWarning, supported, speak, stop }
}
