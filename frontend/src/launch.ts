import { BrowserProvider, Contract, parseEther } from "ethers";
import { walletAddress, walletConnected } from "./wallet";
import { getUserId, markStepComplete } from "./main";
import { triggerLaunchCelebration, triggerPhaseCompleteCelebration } from "./live2d";

declare global { interface Window { ethereum?: any } }

const API      = "/api";
const MANAGER  = "0x5c952063c7fc8610FFDB798152D69F0B9550762b";
const MANAGER_ABI = [
  "function createToken(bytes calldata createArg, bytes calldata signature) external payable",
];

function setStatus(msg: string) {
  const el = document.getElementById("lf-status");
  if (el) el.textContent = msg;
}
function setResult(html: string) {
  const el = document.getElementById("lf-result");
  if (el) el.innerHTML = html;
}
function get(id: string): string {
  return (document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement)?.value?.trim() ?? "";
}

// Read a uint256 from a contract via eth_call (no ABI needed)
async function readUint(provider: BrowserProvider, selector: string): Promise<bigint> {
  try {
    const result = await provider.call({ to: MANAGER, data: selector });
    return result && result !== "0x" ? BigInt(result) : 0n;
  } catch { return 0n; }
}

async function fourMemeAuth(): Promise<string> {
  setStatus("Getting nonce from Four.meme…");
  const nonceResp = await fetch(`${API}/launch/nonce`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ address: walletAddress }),
  });
  const nonceData = await nonceResp.json();
  const nonce = nonceData?.data?.nonce ?? nonceData?.data ?? nonceData?.nonce;
  if (!nonce) throw new Error("No nonce: " + JSON.stringify(nonceData));

  setStatus("Sign the message in MetaMask…");
  // Four.meme expects: "You are sign in Meme <nonce>"
  const message = "You are sign in Meme " + nonce;
  const signature: string = await window.ethereum.request({
    method: "personal_sign",
    params: [message, walletAddress],
  });

  setStatus("Logging into Four.meme…");
  const loginResp = await fetch(`${API}/launch/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ address: walletAddress, signature }),
  });
  const loginData = await loginResp.json();
  const token = loginData?.data?.accessToken ?? loginData?.data ?? loginData?.accessToken;
  if (!token) throw new Error("Login failed: " + JSON.stringify(loginData));
  return token;
}

function attachFilePreview(): void {
  const fileInput = document.getElementById("lf-img-file") as HTMLInputElement | null;
  const label     = document.getElementById("lf-file-label");
  const fileText  = document.getElementById("lf-file-text");
  const preview   = document.getElementById("lf-img-preview");
  if (!fileInput) return;

  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    if (fileText) fileText.textContent = `✅ ${file.name}`;
    if (label)   label.classList.add("has-file");
    if (preview) {
      const url = URL.createObjectURL(file);
      preview.innerHTML = `<img src="${url}" alt="preview" />`;
    }
  });
}

async function uploadLocalFile(accessToken: string): Promise<string> {
  const fileInput = document.getElementById("lf-img-file") as HTMLInputElement;
  const file = fileInput?.files?.[0];
  if (!file) throw new Error("No image selected.");

  const form = new FormData();
  form.append("access_token", accessToken);
  form.append("file", file);

  const resp = await fetch(`${API}/launch/upload-file`, { method: "POST", body: form });
  const data = await resp.json();
  const url  = data?.data ?? data?.url;
  if (typeof url !== "string" || !url.startsWith("http")) {
    throw new Error("Image upload failed: " + JSON.stringify(data));
  }
  return url;
}

export function attachLaunchButton(): void {
  attachFilePreview();
  const btn = document.getElementById("btn-launch-token") as HTMLButtonElement | null;
  if (!btn) return;

  btn.addEventListener("click", async () => {
    const name     = get("lf-name");
    const symbol   = get("lf-symbol").toUpperCase();
    const desc     = get("lf-desc");
    const label    = get("lf-label");
    const devbuy   = get("lf-devbuy") || "0";
    const twitter  = get("lf-twitter");
    const telegram = get("lf-telegram");

    const fileInput = document.getElementById("lf-img-file") as HTMLInputElement;
    const hasFile = (fileInput?.files?.length ?? 0) > 0;

    if (!name || !symbol || !desc || !hasFile) {
      setResult(`<div class="lf-error">⚠️ Name, Symbol, Description and Logo are required.</div>`);
      return;
    }
    if (!walletConnected) {
      setResult(`<div class="lf-error">⚠️ Connect your wallet first (Step 3).</div>`);
      return;
    }

    btn.disabled = true;
    btn.textContent = "Working…";
    setResult("");

    try {
      // ── 1. Auth ──────────────────────────────────────────────────────
      const accessToken = await fourMemeAuth();

      // ── 2. Upload image from local file ───────────────────────────────
      setStatus("Uploading logo to Four.meme…");
      const hostedImg = await uploadLocalFile(accessToken);

      // ── 3. Create token via API → get createArg + signature ───────────
      setStatus("Getting token config from Four.meme API…");
      const createResp = await fetch(`${API}/launch/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_token: accessToken,
          name, symbol,
          description:  desc,
          image_url:    hostedImg,
          label,        dev_buy_bnb: devbuy,
          twitter_url:  twitter,
          telegram_url: telegram,
        }),
      });
      const createData = await createResp.json();
      const createArg = createData?.data?.createArg ?? createData?.createArg;
      const sig       = createData?.data?.signature  ?? createData?.signature;

      if (!createArg || !sig) {
        throw new Error("API didn't return createArg/signature: " + JSON.stringify(createData));
      }

      // ── 4. On-chain tx — pay launch fee + call createToken ────────────
      // Ensure wallet is on BNB Smart Chain (chainId 56)
      const chainId = await window.ethereum.request({ method: "eth_chainId" });
      if (parseInt(chainId, 16) !== 56) {
        setStatus("Switching to BNB Smart Chain…");
        try {
          await window.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: "0x38" }],
          });
        } catch (switchErr: any) {
          // Chain not added yet — add it
          if (switchErr?.code === 4902) {
            await window.ethereum.request({
              method: "wallet_addEthereumChain",
              params: [{
                chainId: "0x38",
                chainName: "BNB Smart Chain",
                nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 },
                rpcUrls: ["https://bsc-dataseed.binance.org/"],
                blockExplorerUrls: ["https://bscscan.com"],
              }],
            });
          } else {
            throw new Error("Please switch to BNB Smart Chain in MetaMask and try again.");
          }
        }
      }

      setStatus("Reading launch fee from contract…");
      const provider = new BrowserProvider(window.ethereum);
      const signer   = await provider.getSigner();

      // _launchFee() selector = 0x009523a2, _tradingFeeRate() = 0x3472aee7
      const launchFee = await readUint(provider, "0x009523a2");
      const devBnb    = parseFloat(devbuy) || 0;
      let totalValue  = launchFee;
      let devBuyWei   = 0n;
      if (devBnb > 0) {
        const tradingFeeRate = await readUint(provider, "0x3472aee7");
        devBuyWei  = parseEther(String(devBnb));
        const tradingFee = (devBuyWei * tradingFeeRate) / 10000n;
        totalValue = launchFee + devBuyWei + tradingFee;
      }

      const feeDisplay  = (Number(launchFee) / 1e18).toFixed(4);
      const devDisplay  = devBuyWei > 0n ? ` + ${devbuy} BNB dev buy` : "";
      setStatus(`Confirm in MetaMask… (fee: ${feeDisplay} BNB${devDisplay})`);

      const contract = new Contract(MANAGER, MANAGER_ABI, signer);
      const tx = await (contract as any).createToken(createArg, sig, {
        value:    totalValue,
        gasLimit: 2_000_000n,
      });

      setStatus("Waiting for confirmation…");
      const receipt = await tx.wait();

      // Extract token address from logs (first non-manager log address)
      let tokenAddr = "";
      for (const log of receipt.logs ?? []) {
        if (log.address?.toLowerCase() !== MANAGER.toLowerCase()) {
          tokenAddr = log.address;
          break;
        }
      }

      // Mark "Create Your Token" step (index 5) as complete in Unibase
      markStepComplete(5).catch(() => {});

      // Save launch to Unibase memory
      fetch(`${API}/memory/event`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id:  getUserId(),
          event:    "token_launched",
          data: { name, symbol, token_address: tokenAddr, tx_hash: receipt.hash },
        }),
      }).catch(() => {});

      setStatus("");
      btn.textContent = "✅ Token Launched!";

      // ── Launch celebration overlay ──────────────────────────────────────
      const canvas = document.getElementById("live2d-canvas")!;
      canvas.classList.add("gengar-big");
      triggerPhaseCompleteCelebration();

      const fourMemeUrl = tokenAddr ? `https://four.meme/token/${tokenAddr}` : "";
      const bscscanUrl  = `https://bscscan.com/tx/${receipt.hash}`;

      const overlay = document.createElement("div");
      overlay.id = "phase-complete-overlay";
      overlay.innerHTML = `
        <div class="phase-complete-content">
          <div class="phase-complete-title" style="color:var(--green);text-shadow:0 0 30px #22c55e,0 0 60px rgba(34,197,94,0.4)">
            YOUR TOKEN<br/>IS LIVE!
          </div>
          <div class="phase-complete-sub">
            <strong style="color:var(--green)">${name} ($${symbol})</strong> is now on BNB Chain
          </div>
          <div class="phase-complete-next" style="gap:10px;display:flex;flex-direction:column">
            <div class="phase-next-badge" style="background:linear-gradient(135deg,#22c55e,#16a34a)">TOKEN LAUNCHED</div>
            ${tokenAddr ? `
            <a href="${fourMemeUrl}" target="_blank" class="launch-big-link">
              four.meme/token/${tokenAddr.slice(0,6)}…${tokenAddr.slice(-4)} ↗
            </a>
            <div class="launch-ca-box">
              <span class="launch-ca-label">CONTRACT ADDRESS</span>
              <span class="launch-ca-value" id="launch-ca-copy" title="Click to copy">${tokenAddr}</span>
            </div>` : `
            <a href="${bscscanUrl}" target="_blank" class="launch-big-link">View TX on BscScan ↗</a>`}
            <p class="phase-next-desc" style="margin-top:4px">
              Now let's make it go viral — community, visibility and the path to PancakeSwap are up next.
            </p>
          </div>
          <button class="phase-continue-btn" id="btn-launch-overlay-continue">
            Let's get those gains →
          </button>
        </div>
      `;
      document.getElementById("app")!.appendChild(overlay);

      // Copy CA on click
      document.getElementById("launch-ca-copy")?.addEventListener("click", () => {
        navigator.clipboard.writeText(tokenAddr).then(() => {
          const el = document.getElementById("launch-ca-copy")!;
          el.textContent = "Copied!";
          setTimeout(() => { el.textContent = tokenAddr; }, 1500);
        });
      });

      document.getElementById("btn-launch-overlay-continue")!.addEventListener("click", () => {
        canvas.classList.remove("gengar-big");
        overlay.classList.add("phase-overlay-out");
        setTimeout(() => {
          overlay.remove();
          // Advance to next step
          document.getElementById("btn-next")?.click();
        }, 500);
      });

    } catch (err: any) {
      setStatus("");
      const msg = err?.reason ?? err?.message ?? String(err);
      setResult(`<div class="lf-error">❌ ${msg}</div>`);
      btn.disabled = false;
      btn.textContent = "🚀 Launch on Four.meme";
    }
  });
}
