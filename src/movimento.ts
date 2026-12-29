/** Quem pede menos movimento no sistema não recebe nenhuma animação automática. */
export const poucoMovimento = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
