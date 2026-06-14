import { useState, useRef, useCallback, useEffect } from 'react'

// Human-readable messages for SpeechRecognition error codes
const SPEECH_ERROR_MESSAGES = {
  'no-speech':          'No speech detected. Please try again.',
  'audio-capture':      'Microphone not found. Check your device settings.',
  'not-allowed':        'Microphone access denied. Allow it in browser settings.',
  'network':            'Network error during voice recognition.',
  'aborted':            null, // User-initiated abort — no message needed
  'service-not-allowed': 'Voice input is not allowed in this context.',
}

export function useSpeechInput(onResult, onError) {
  const [listening, setListening] = useState(false)
  const [supported] = useState(
    () => typeof window !== 'undefined' &&
      ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)
  )
  const recRef      = useRef(null)
  const onResultRef = useRef(onResult)
  const onErrorRef  = useRef(onError)

  useEffect(() => { onResultRef.current = onResult }, [onResult])
  useEffect(() => { onErrorRef.current  = onError  }, [onError])

  const start = useCallback((lang = 'en-US') => {
    if (!supported) return
    const SR  = window.SpeechRecognition || window.webkitSpeechRecognition
    const rec = new SR()

    rec.lang           = lang
    rec.interimResults = false
    rec.maxAlternatives = 1

    rec.onstart = () => setListening(true)
    rec.onend   = () => setListening(false)

    rec.onerror = (e) => {
      setListening(false)
      const msg = SPEECH_ERROR_MESSAGES[e.error]
      // null means intentional / silent (e.g. 'aborted')
      if (msg !== undefined && msg !== null) {
        onErrorRef.current?.(msg)
      }
    }

    rec.onresult = (e) => {
      let transcript = ''
      for (let i = 0; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript
      }
      onResultRef.current?.(transcript)
    }

    recRef.current = rec
    rec.start()
  }, [supported])

  const stop = useCallback(() => {
    recRef.current?.stop()
    setListening(false)
  }, [])

  return { listening, supported, start, stop }
}
