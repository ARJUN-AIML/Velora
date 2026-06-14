import { motion } from 'framer-motion'
import TranslationPanel from '../translation/TranslationPanel'
import InsightsPanel from '../insights/InsightsPanel'

/**
 * WorkspaceCard
 *
 * Architectural wrapper that presents TranslationPanel and InsightsPanel
 * as one cohesive visual workspace while keeping them as separate components.
 *
 * Structure:
 *   WorkspaceCard
 *    ├── TranslationPanel   (language selection, text areas, action bar)
 *    └── InsightsPanel      (explanation / context tabs — conditional)
 */
export default function WorkspaceCard({
  // Translation panel props
  sourceText, setSourceText,
  sourceLang, setSourceLang,
  targetLang, setTargetLang,
  translation, detectedLang,
  loadingTranslate, loadingExplain, loadingContext,
  errorTranslate,
  translate, explain, getContext, swapLanguages, reset,
  onToast,
  // Insights props
  explanation, loadingExplain: loadingExp, errorExplain,
  context, loadingContext: loadingCtx, errorContext,
  activeInsight, setActiveInsight,
}) {
  const hasInsights = explanation || loadingExp || errorExplain ||
                      context     || loadingCtx || errorContext

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card-bright glow-node workspace-card"
    >
      {/* Translation Panel — no wrapper, renders directly inside the card */}
      <TranslationPanel
        sourceText={sourceText}
        setSourceText={setSourceText}
        sourceLang={sourceLang}
        setSourceLang={setSourceLang}
        targetLang={targetLang}
        setTargetLang={setTargetLang}
        translation={translation}
        detectedLang={detectedLang}
        loadingTranslate={loadingTranslate}
        loadingExplain={loadingExplain}
        loadingContext={loadingContext}
        errorTranslate={errorTranslate}
        translate={translate}
        explain={explain}
        getContext={getContext}
        swapLanguages={swapLanguages}
        reset={reset}
        onToast={onToast}
      />

      {/* Insights Panel — conditionally shown below, no visual gap */}
      {hasInsights && (
        <InsightsPanel
          explanation={explanation}
          loadingExplain={loadingExp}
          errorExplain={errorExplain}
          context={context}
          loadingContext={loadingCtx}
          errorContext={errorContext}
          activeTab={activeInsight}
          onTabChange={setActiveInsight}
        />
      )}
    </motion.div>
  )
}
