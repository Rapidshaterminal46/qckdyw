// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ForagerDesktopApi } from "../shared/types";

declare global {
  interface Window {
    forager: ForagerDesktopApi;
  }
}

export {};
