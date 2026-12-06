/// <reference types="vite/client" />

declare module 'vanta/dist/vanta.net.min' {
  const netEffect: (options: Record<string, unknown>) => { destroy: () => void };
  export default netEffect;
}
