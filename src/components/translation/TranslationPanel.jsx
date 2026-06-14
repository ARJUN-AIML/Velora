import Badge from '../ui/Badge'
import LanguageSelector from './LanguageSelector'
import SwapButton from './SwapButton'
import TextInputArea from './TextInputArea'
import TextOutputArea from './TextOutputArea'
import ActionBar from './ActionBar'
import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from '../../utils/languages'

export default function TranslationPanel({
  // text state
  sourceText, setSourceText,
  sourceLang, setSourceLang,
  targetLang, setTargetLang,
  // results
  translation, detectedLang,
  // loading
  loadingTranslate, loadingExplain, loadingContext,
  // errors
  errorTranslate,
  // actions
  translate, explain, getContext, swapLanguages, reset,
  // ui
  onToast,
}) {
  return (
    <div style={{ overflow: 'visible' }}>

      {/* ── Language Row ────────────────────────────────────── */}
      <div className="language-row">
        <LanguageSelector
          value={sourceLang}
          options={SOURCE_LANGUAGES}
          onChange={setSourceLang}
          label="From"
        />
        <div style={{ paddingBottom: 0, flexShrink: 0 }}>
          <SwapButton
            onClick={swapLanguages}
            disabled={sourceLang === 'auto'}
          />
        </div>
        <LanguageSelector
          value={targetLang}
          options={TARGET_LANGUAGES}
          onChange={setTargetLang}
          label="To"
        />

        {/* Detected language badge */}
        {detectedLang && sourceLang === 'auto' && (
          <div style={{ flexShrink: 0, paddingBottom: 0 }}>
            <Badge label={`Detected: ${detectedLang}`} icon="🔍" />
          </div>
        )}
      </div>

      {/* ── Text Areas ──────────────────────────────────────── */}
      <div className="translation-text-row" style={{ borderTop: '1px solid var(--border)', marginTop: 14 }}>
        <TextInputArea
          value={sourceText}
          onChange={setSourceText}
          sourceLang={sourceLang}
          onClear={reset}
          onToast={onToast}
        />
        <TextOutputArea
          translation={translation}
          loading={loadingTranslate}
          error={errorTranslate}
          targetLang={targetLang}
          onToast={onToast}
        />
      </div>

      {/* ── Action Bar ──────────────────────────────────────── */}
      <ActionBar
        onTranslate={translate}
        onExplain={explain}
        onContext={getContext}
        loadingTranslate={loadingTranslate}
        loadingExplain={loadingExplain}
        loadingContext={loadingContext}
        canExplain={!!translation}
        sourceText={sourceText}
      />
    </div>
  )
}
