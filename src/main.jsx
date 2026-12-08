import { PolliProvider } from "@pollinations/sdk/react";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const authStorage = {
    getItem: (key) =>
        key.endsWith(":token") ? null : sessionStorage.getItem(key),
    setItem(key, value) {
        if (!key.endsWith(":token")) sessionStorage.setItem(key, value);
    },
    removeItem(key) {
        if (!key.endsWith(":token")) sessionStorage.removeItem(key);
    },
};

try {
    sessionStorage.removeItem("pollinations_api_key");
} catch {
    // Restricted storage must not prevent the app from loading.
}

// A browser can inherit a legacy OAuth fragment when following a redirect.
const fragment = new URLSearchParams(window.location.hash.slice(1));
if (fragment.has("api_key")) {
    window.history.replaceState({}, "", window.location.pathname + window.location.search);
}

const appKey =
    import.meta.env.VITE_POLLINATIONS_APP_KEY ??
    (window.location.origin + window.location.pathname === "https://virtual-makeup.pollinations.app/"
        ? "pk_6ydAqdFVMYzz8OuH"
        : undefined);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PolliProvider appKey={appKey} storage={authStorage} models={["nanobanana"]}>
        <App />
    </PolliProvider>
  </StrictMode>,
)
