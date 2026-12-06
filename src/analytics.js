// Envia eventos personalizados ao Plausible (sem cookies, sem banner).
// Funciona só no navegador; no prerender (SSR) e sem o script carregado, não faz nada.
export function track(name, props = {}) {
  if (typeof window === 'undefined' || typeof window.plausible !== 'function') {
    return
  }

  window.plausible(name, { props })
}
