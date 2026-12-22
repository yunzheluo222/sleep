/**
 * Host half of Sleep Tracking and Healing.
 *
 * Records, reports and the page live in the Client entry. The only Host job
 * is the optional "DeepSeek sleep observation": the page posts its own local
 * records here, and this handler asks DSH's configured default model for a
 * short, non-medical reflection. Nothing is stored on the Host.
 */
import { createAnalysisHandler } from './src/analysisServer.js'
import { ANALYSIS_ENDPOINT } from './src/analysis.js'

export function apply(ctx) {
  ctx.inject(['webServer', 'llm', 'agentDefaultModel'], (scope) => {
    const handler = createAnalysisHandler({
      llm: scope.get('llm'),
      agentDefaultModel: scope.get('agentDefaultModel'),
    })
    scope.effect(
      () => scope.webServer.register({
        kind: 'exact',
        path: ANALYSIS_ENDPOINT,
        auth: 'required',
        handler,
      }),
      'sleep-healing: DeepSeek sleep observation route',
    )
  })
}
