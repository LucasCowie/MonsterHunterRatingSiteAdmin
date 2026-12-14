/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of MonsterHunterRatingSiteApi, e.g. https://localhost:7267 */
  readonly VITE_API_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
