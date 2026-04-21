import { triggerTongue } from "./live2d";

declare global {
  interface Window { ethereum?: any; }
}

export let walletConnected = false;
export let walletAddress   = "";

const STORAGE_KEY = "meme-coach-wallet";

function setConnected(address: string, animate = false) {
  walletConnected = true;
  walletAddress   = address.toLowerCase();
  localStorage.setItem(STORAGE_KEY, address.toLowerCase());
  if (animate) triggerTongue();
}

function reflectUI() {
  const btn    = document.getElementById("btn-connect-wallet") as HTMLButtonElement | null;
  const status = document.getElementById("wallet-status");
  if (btn) {
    btn.textContent = "✅ Wallet Connected";
    btn.classList.add("connected");
    btn.disabled = false;
  }
  if (status) {
    const short = `${walletAddress.slice(0, 6)}…${walletAddress.slice(-4)}`;
    status.innerHTML = `<span class="wallet-addr">🔗 ${short}</span>`;
  }
}

/** Silent auto-connect on page load — no popup, no signature */
export async function tryAutoConnect(): Promise<boolean> {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved || !window.ethereum) return false;

  try {
    // eth_accounts returns already-permitted accounts with NO popup
    const accounts: string[] = await window.ethereum.request({ method: "eth_accounts" });
    if (accounts.length && accounts[0].toLowerCase() === saved) {
      setConnected(accounts[0]);
      return true;
    }
  } catch { /* ignore */ }
  return false;
}

export async function connectWallet(): Promise<boolean> {
  const btn    = document.getElementById("btn-connect-wallet") as HTMLButtonElement | null;
  const status = document.getElementById("wallet-status");

  if (!window.ethereum) {
    if (status) status.innerHTML = `<span class="wallet-error">MetaMask not detected. <a href="https://metamask.io" target="_blank" style="color:#a855f7">Install it →</a></span>`;
    return false;
  }

  try {
    if (btn) { btn.disabled = true; btn.textContent = "Connecting…"; }

    const accounts: string[] = await window.ethereum.request({ method: "eth_requestAccounts" });
    walletAddress = accounts[0];

    // Sign only on first-ever connect (not saved yet)
    const alreadySaved = localStorage.getItem(STORAGE_KEY) === accounts[0].toLowerCase();
    if (!alreadySaved) {
      const message = `Welcome to Meme Coach! 👻\nConnect your wallet to save your progress.\n\nAddress: ${walletAddress}`;
      await window.ethereum.request({ method: "personal_sign", params: [message, walletAddress] });
    }

    setConnected(accounts[0], true);
    reflectUI();
    return true;

  } catch (err: any) {
    walletConnected = false;
    if (btn) { btn.disabled = false; btn.textContent = "🦊 Connect Wallet to Continue"; }
    if (status) {
      const msg = err?.code === 4001 ? "Connection cancelled." : (err?.message ?? "Unknown error");
      status.innerHTML = `<span class="wallet-error">⚠️ ${msg}</span>`;
    }
    return false;
  }
}

export function attachWalletButton(): void {
  const btn = document.getElementById("btn-connect-wallet") as HTMLButtonElement | null;
  if (!btn) return;

  if (walletConnected) {
    reflectUI();
    return;
  }

  btn.addEventListener("click", connectWallet);
}
