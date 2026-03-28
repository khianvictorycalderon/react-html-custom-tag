export {};

declare global {
  interface Window {
    Components: {
      renderMyCustomTag: () => void;
    };
  }
}