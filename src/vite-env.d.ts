/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_MAPTILER_KEY: string;
  readonly VITE_CESIUM_ION_ACCESS_TOKEN: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "*?worker&url" {
  const workerUrl: string;
  export default workerUrl;
}
declare module "*.css";
