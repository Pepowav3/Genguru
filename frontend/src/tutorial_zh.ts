import type { Step } from './tutorial';

export const STEPS_PHASE1_ZH: Step[] = [
  {
    title: "欢迎！",
    gengarSpeech: "哇！我是 Gengar 👻 你在 Four.meme 发行 meme 币的向导。让我们一起冲向月球！🚀",
    content: `
      <div class="highlight-box">
        <strong>🎯 今天我们要做什么：</strong>
        <p style="margin-top:6px">接下来几步，我将带你从<strong>零基础 → 在 BNB Chain 上发行代币</strong>。无需编程！</p>
      </div>
      <h3>计划</h3>
      <div class="step-action"><div class="action-num">1</div><div>设置你的加密钱包</div></div>
      <div class="step-action"><div class="action-num">2</div><div>获取 BNB 支付 Gas 费</div></div>
      <div class="step-action"><div class="action-num">3</div><div>了解 Four.meme 的运作方式</div></div>
      <div class="step-action"><div class="action-num">4</div><div>创建并发行你的代币</div></div>
      <div class="step-action"><div class="action-num">5</div><div>建立你的社区</div></div>
      <p style="margin-top:12px;font-size:11px;color:#9461c5">⚠️ 非财务建议。Meme 币风险极高。请只使用你能承受损失的资金。</p>
    `,
  },
  {
    title: "什么是 Four.meme？",
    gengarSpeech: "Four.meme 是 BNB Chain 上最顶级的 meme 币发射台。每日超过 812,000 名用户！那可是很多 degen... 👻",
    content: `
      <p><strong>Four.meme</strong> 是建立在 BNB Chain 上的公平发射 meme 币平台——从创意到上线代币的最快方式。</p>
      <h3>为什么选择 Four.meme？</h3>
      <div class="stat-row"><span>日活用户</span><span class="stat-val">812,000+</span></div>
      <div class="stat-row"><span>网络</span><span class="stat-val">BNB Chain (BSC)</span></div>
      <div class="stat-row"><span>发行费用</span><span class="stat-val">~0.005 BNB</span></div>
      <div class="stat-row"><span>DEX 上线</span><span class="stat-val">自动上 PancakeSwap</span></div>
      <h3>运作方式</h3>
      <div class="highlight-box">
        <p>🔵 代币以<strong>联合曲线</strong>方式发行——买入越多，价格越高。</p>
        <p>🟢 当曲线填满（募集约 24 BNB），代币将<strong>自动在 PancakeSwap 上线</strong>并锁定流动性。</p>
        <p>🔥 无预售。无内部分配。<strong>人人起点平等。</strong></p>
      </div>
    `,
  },
  {
    title: "设置你的钱包",
    gengarSpeech: "你首先需要一个加密钱包！MetaMask 是最简单的。不要把助记词分享给任何人——包括我！👻",
    content: `
      <h3>安装 MetaMask</h3>
      <div class="step-action"><div class="action-num">1</div><div>前往 <strong>metamask.io</strong>，安装浏览器扩展（Chrome/Firefox）</div></div>
      <div class="step-action"><div class="action-num">2</div><div>点击<strong>"创建新钱包"</strong>并设置强密码</div></div>
      <div class="step-action"><div class="action-num">3</div><div>将你的<strong>12个助记词</strong>写在纸上，离线妥善保存。</div></div>
      <div class="step-action"><div class="action-num">4</div><div>确认助记词以完成设置</div></div>
      <h3>添加 BNB Chain</h3>
      <div class="highlight-box">
        <p>MetaMask 默认使用以太坊网络。你需要添加 <strong>BNB Smart Chain</strong>：</p>
        <p>→ 打开 MetaMask → 网络下拉菜单 → <strong>"添加网络"</strong></p>
        <p>→ 搜索 <strong>"BNB Smart Chain"</strong> → 点击添加</p>
      </div>
<div id="wallet-connect-area" style="margin-top:14px">
        <button id="btn-connect-wallet" class="wallet-btn">
          🦊 Connect Wallet to Continue
        </button>
        <div id="wallet-status"></div>
      </div>
    `,
  },
  {
    title: "获取 BNB 支付 Gas",
    gengarSpeech: "你需要 BNB 来支付交易费用。别担心，BNB Chain 上的 Gas 非常便宜——只需几分钱！👻",
    content: `
      <p>与 BNB Chain 交互需要在钱包中持有 <strong>BNB</strong> 支付 Gas 费。</p>
      <h3>如何获取 BNB</h3>
      <div class="step-action"><div class="action-num">1</div><div>在 <strong>Binance、Bybit、Coinbase</strong> 或任何主流交易所购买 BNB</div></div>
      <div class="step-action"><div class="action-num">2</div><div>提现到你的 MetaMask 地址，选择 <strong>BNB Smart Chain (BSC)</strong> 网络</div></div>
      <div class="step-action"><div class="action-num">3</div><div>至少准备 <strong>0.05 BNB</strong>（约 $30），以覆盖发行费和 Gas</div></div>
      <h3>Four.meme 上的 Gas 费用</h3>
      <div class="stat-row"><span>代币创建费</span><span class="stat-val">~0.005 BNB</span></div>
      <div class="stat-row"><span>每笔交易 Gas</span><span class="stat-val">~$0.05 - $0.20</span></div>
      <div class="highlight-box">
        <p>💡 BNB Chain 是主流区块链中 Gas 费最低之一——非常适合 meme 币。</p>
      </div>
    `,
  },
  {
    title: "联合曲线",
    gengarSpeech: "这就是魔法发生的地方！联合曲线决定价格。早期买家获得最优价格。这就是为什么大家都蜂拥而入！👻",
    content: `
      <h3>什么是联合曲线？</h3>
      <p>这是一个根据供应量设定代币价格的<strong>数学公式</strong>。购买的代币越多，价格越高。</p>
      <div class="highlight-box">
        <p>🪙 <strong>购买 1,000 个代币</strong> → 价格为 X</p>
        <p>🪙 <strong>购买 500,000 个代币</strong> → 价格为 10X</p>
        <p>🚀 <strong>曲线填满（募集 24 BNB）</strong> → 上线 PancakeSwap！</p>
      </div>
      <h3>策略技巧</h3>
      <div class="step-action"><div class="action-num">🟢</div><div><strong>尽早买入</strong>——价格更低，若代币腾飞则涨幅更大</div></div>
      <div class="step-action"><div class="action-num">⚠️</div><div><strong>检查进度</strong>——联合曲线目前到哪里了？（0% = 刚刚发行）</div></div>
      <div class="step-action"><div class="action-num">🔴</div><div><strong>接近 100%？</strong>——风险较高，买入价接近 DEX 上线价格</div></div>
      <div class="stat-row"><span>曲线进度</span><span class="stat-val">0% → 100%</span></div>
      <div class="stat-row"><span>自动上线于</span><span class="stat-val">~24 BNB 募集后</span></div>
    `,
  },
  {
    title: "创建你的代币",
    gengarSpeech: "填写下面的表单，我现在就帮你在 Four.meme 上发行代币！无需编程！👻✨",
    content: `
      <div class="highlight-box" style="margin-bottom:10px">
        <p>🚀 直接从这里在 <strong>Four.meme</strong> 上发行你的代币。填写字段并点击发行！</p>
      </div>
      <div class="launch-form" id="launch-form">
        <div class="lf-field">
          <label class="lf-label">Token Name *</label>
          <input class="lf-input" id="lf-name" type="text" placeholder="e.g. Ghost Pepe" maxlength="32" />
        </div>
        <div class="lf-field">
          <label class="lf-label">Ticker Symbol *</label>
          <input class="lf-input" id="lf-symbol" type="text" placeholder="e.g. GPEPE" maxlength="10" style="text-transform:uppercase" />
        </div>
        <div class="lf-field">
          <label class="lf-label">Description *</label>
          <textarea class="lf-input" id="lf-desc" rows="2" placeholder="What is your token about?" maxlength="200"></textarea>
        </div>
        <div class="lf-field">
          <label class="lf-label">Logo *</label>
          <label class="lf-file-label" id="lf-file-label" for="lf-img-file">
            <span id="lf-file-text">📁 Choose image from your files</span>
          </label>
          <input class="lf-file-hidden" id="lf-img-file" type="file" accept="image/png,image/jpeg,image/gif,image/webp" />
          <div id="lf-img-preview"></div>
        </div>
        <div class="lf-field">
          <label class="lf-label">Category</label>
          <select class="lf-input" id="lf-label">
            <option value="Meme">Meme</option>
            <option value="AI">AI</option>
            <option value="Defi">Defi</option>
            <option value="Games">Games</option>
            <option value="Social">Social</option>
            <option value="Others">Others</option>
          </select>
        </div>
        <div class="lf-field">
          <label class="lf-label">Dev Buy (optional) — BNB amount to buy at launch</label>
          <input class="lf-input" id="lf-devbuy" type="number" placeholder="0" min="0" step="0.001" />
        </div>
        <div class="lf-row">
          <div class="lf-field">
            <label class="lf-label">Twitter/X</label>
            <input class="lf-input" id="lf-twitter" type="url" placeholder="https://x.com/..." />
          </div>
          <div class="lf-field">
            <label class="lf-label">Telegram</label>
            <input class="lf-input" id="lf-telegram" type="url" placeholder="https://t.me/..." />
          </div>
        </div>
        <div id="lf-status"></div>
        <button class="launch-btn" id="btn-launch-token">
          🚀 Launch on Four.meme
        </button>
        <div id="lf-result"></div>
      </div>
      <p style="font-size:10px;color:var(--muted);margin-top:8px;text-align:center">费用约 0.005 BNB · 你的钱包必须已连接</p>
    `,
  },
  {
    title: "发行策略",
    gengarSpeech: "创建代币只是工作的 10%。社区才是 meme 币的一切！👻🔥",
    content: `
      <h3>发行前</h3>
      <div class="step-action"><div class="action-num">1</div><div>创建一个 <strong>Telegram 群组</strong>——这是你的社区中心</div></div>
      <div class="step-action"><div class="action-num">2</div><div>在 <strong>Twitter/X</strong> 上发布你的代币概念，使用 BNB Chain 标签</div></div>
      <div class="step-action"><div class="action-num">3</div><div>在发行<strong>前</strong>制造热度——放出提示和预告</div></div>
      <h3>发行后</h3>
      <div class="step-action"><div class="action-num">4</div><div>将你的 <strong>Four.meme 链接</strong>发布到各处——Twitter、加密推特（CT）、Telegram 群组</div></div>
      <div class="step-action"><div class="action-num">5</div><div>活跃于你的 <strong>Telegram</strong>——回答问题，发布更新</div></div>
      <div class="step-action"><div class="action-num">6</div><div>在 <strong>DEX 聚合器</strong>上登记——Dexscreener、GeckoTerminal</div></div>
      <div class="highlight-box">
        <p>💡 成功的代币都有<strong>每天积极与持有者互动的创始人</strong>。消失就等于代币死亡。</p>
      </div>
    `,
  },
  {
    title: "保持安全 🛡️",
    gengarSpeech: "我是鬼魂，但跑路盘比我更可怕！让我教你如何识别它们 👻🛡️",
    content: `
      <h3>红旗信号——避开这些代币</h3>
      <div class="step-action"><div class="action-num">🔴</div><div>匿名团队，没有社交媒体存在</div></div>
      <div class="step-action"><div class="action-num">🔴</div><div>开发者持有大量供应</div></div>
      <div class="step-action"><div class="action-num">🔴</div><div>没有 Telegram 或 Telegram 已死</div></div>
      <div class="step-action"><div class="action-num">🔴</div><div>价格在几分钟内暴涨 1000% 后崩溃</div></div>
      <h3>如何检查代币</h3>
      <div class="step-action"><div class="action-num">✅</div><div>在 <strong>BscScan</strong> 上查看持有者分布</div></div>
      <div class="step-action"><div class="action-num">✅</div><div>使用 <strong>Token Sniffer</strong> 或 <strong>De.fi scanner</strong> 审计</div></div>
      <div class="step-action"><div class="action-num">✅</div><div>检查 LP 是否在 PancakeSwap 上线后<strong>已销毁或锁定</strong></div></div>
      <div class="highlight-box">
        <p>💸 <strong>第一条规则：</strong>永远不要投入超过你能完全承受损失的金额。Meme 币风险极高。</p>
        <p>💸 <strong>第二条规则：</strong>在上涨途中获利了结。不要贪心。</p>
      </div>
      <p style="text-align:center;margin-top:12px;font-size:13px;color:#a855f7;font-weight:700">🎉 你已准备好发行！有任何问题随时问我。</p>
    `,
  },
];

export const STEPS_PHASE2_ZH: Step[] = [
  {
    title: "壮大你的社区",
    gengarSpeech: "第二阶段激活！👻🔥 现在我们要把你的代币变成一场运动。社区就是一切——让我们正确地构建它！",
    content: `
      <div class="highlight-box">
        <strong>🎯 第二阶段目标：</strong>
        <p style="margin-top:6px">你已有一个已发行的代币。现在让我们把它从<strong>0 个持有者 → 在 BNB Chain 上登上热门</strong>。</p>
      </div>
      <h3>Telegram 设置</h3>
      <div class="step-action"><div class="action-num">1</div><div>置顶一条欢迎消息，包含你的<strong>代币名称、合约地址（CA）和 Four.meme 链接</strong></div></div>
      <div class="step-action"><div class="action-num">2</div><div>设置 <strong>Telegram 机器人</strong>（Rose 或 Combot）自动欢迎新成员</div></div>
      <div class="step-action"><div class="action-num">3</div><div>每天发布 <strong>3-5 条</strong>——价格更新、表情包、持有者里程碑</div></div>
      <div id="tg-check-area"></div>
      <h3>Twitter/X 设置</h3>
      <div class="step-action"><div class="action-num">4</div><div>发布你的<strong>合约地址</strong>和 Four.meme 链接，并附上 BNB/BSC 标签</div></div>
      <div class="step-action"><div class="action-num">5</div><div>围绕代币主题创作<strong>表情包内容</strong>——越有趣越容易病毒传播</div></div>
      <div class="highlight-box">
        <p>💡 目标：第一周获得 <strong>100 名 Telegram 成员</strong>。这是你的社会信任基础。</p>
      </div>
    `,
  },
  {
    title: "Dexscreener 资料",
    gengarSpeech: "Dexscreener 是交易者发现代币的地方。你的代币在那里必须看起来正规。让我来告诉你！👻📊",
    content: `
      <p><strong>Dexscreener</strong> 是交易者发现新代币的第一工具。完整的资料 = 更多买家。</p>
      <h3>更新你的代币信息</h3>
      <div class="step-action"><div class="action-num">1</div><div>前往 <strong>dexscreener.com</strong> → 搜索你的合约地址</div></div>
      <div class="step-action"><div class="action-num">2</div><div>点击<strong>"更新代币信息"</strong>——添加 Logo、描述、社交媒体</div></div>
      <div class="step-action"><div class="action-num">3</div><div>通过支付 DEXT 代币（约 $50）获取<strong>蓝色认证标志</strong></div></div>
      <h3>同时在以下平台登记</h3>
      <div class="stat-row"><span>GeckoTerminal</span><span class="stat-val">免费登记</span></div>
      <div class="stat-row"><span>CoinMarketCap</span><span class="stat-val">发行后申请</span></div>
      <div class="stat-row"><span>CoinGecko</span><span class="stat-val">发行后申请</span></div>
      <div class="highlight-box">
        <p>🔥 拥有完整 Dexscreener 资料的代币比空白资料的代币获得<strong>多 3 倍的自然点击量</strong>。</p>
      </div>
    `,
  },
  {
    title: "Twitter 营销",
    gengarSpeech: "加密 Twitter（CT）是代币从 1 万市值涨到 100 万市值的地方。这就是公式！👻🚀",
    content: `
      <h3>病毒推文公式</h3>
      <div class="highlight-box">
        <p>📌 <strong>钩子</strong>（第一行）→ 惊人的声明或问题</p>
        <p>📌 <strong>故事</strong> → 你的代币有何不同</p>
        <p>📌 <strong>行动号召</strong> → "CA: 0x... | four.meme 链接"</p>
      </div>
      <h3>有效的内容类型</h3>
      <div class="step-action"><div class="action-num">🔥</div><div><strong>表情包</strong>——越有共鸣越好。对加密热点新闻作出反应</div></div>
      <div class="step-action"><div class="action-num">📊</div><div><strong>图表更新</strong>——"我们刚刚突破 X 市值 🚀"类型的帖子表现很好</div></div>
      <div class="step-action"><div class="action-num">🤝</div><div><strong>社区帖子</strong>——"1000 名持有者！🎉"里程碑获得高互动</div></div>
      <h3>推荐使用的标签</h3>
      <div class="stat-row"><span>#BNBChain</span><span class="stat-val">#BSC #FourMeme</span></div>
      <div class="stat-row"><span>#memecoin</span><span class="stat-val">#crypto #100x</span></div>
    `,
  },
  {
    title: "寻找 KOL 和推荐人",
    gengarSpeech: "一个好的推荐人可以在一夜之间让你的持有者增加 10 倍。但要谨慎选择——假网红只会砸盘！👻⚠️",
    content: `
      <p><strong>KOL</strong>（关键意见领袖）= 向其受众"推荐"（宣传）代币的加密影响者。</p>
      <h3>推荐人类型</h3>
      <div class="stat-row"><span>微型 KOL</span><span class="stat-val">1k-10k 粉丝</span></div>
      <div class="stat-row"><span>中型 KOL</span><span class="stat-val">10k-100k 粉丝</span></div>
      <div class="stat-row"><span>大型 KOL</span><span class="stat-val">100k+ 粉丝</span></div>
      <h3>如何接触他们</h3>
      <div class="step-action"><div class="action-num">1</div><div>在 Twitter/Telegram 上私信他们，附上你的<strong>代币合约地址 + Four.meme 链接</strong></div></div>
      <div class="step-action"><div class="action-num">2</div><div>提供<strong>免费分配</strong>或以 BNB/USDT 支付</div></div>
      <div class="step-action"><div class="action-num">3</div><div>从<strong>微型 KOL</strong> 开始——费用更低，社区更真实</div></div>
      <div class="highlight-box">
        <p>⚠️ 红旗：要求先付款且没有历史记录的 KOL。先查看他们的推荐历史。</p>
      </div>
    `,
  },
  {
    title: "交易量与曝光度",
    gengarSpeech: "交易量在 Four.meme 上是王道。更多买入 = 更高排名 = 更多关注 = 更多买入。飞轮效应！👻💰",
    content: `
      <h3>Four.meme 如何排名代币</h3>
      <p>代币按<strong>交易量</strong>排序。更多交易量 = 列表顶部 = 更多自然买家。</p>
      <div class="highlight-box">
        <p>🔄 循环：<strong>交易量 → 曝光度 → 买家 → 交易量</strong></p>
        <p>你的目标是尽早进入这个飞轮。</p>
      </div>
      <h3>提升交易量的方法</h3>
      <div class="step-action"><div class="action-num">1</div><div><strong>开发者买卖循环</strong>——制造真实的交易活动（注意刷量交易规则）</div></div>
      <div class="step-action"><div class="action-num">2</div><div><strong>比赛活动</strong>——在你的 Telegram 里发"持有 1 小时赢 0.1 BNB！"</div></div>
      <div class="step-action"><div class="action-num">3</div><div><strong>召集社区</strong>——在特定时间协调集体买入以提升交易量</div></div>
      <div class="stat-row"><span>目标：日交易量</span><span class="stat-val">>5 BNB 以登上排行</span></div>
      <div class="stat-row"><span>最佳状态</span><span class="stat-val">稳定 &gt; 忽高忽低</span></div>
    `,
  },
  {
    title: "上热门策略",
    gengarSpeech: "登上热门就像给你的代币免费打广告。每个 degen 都能看到它！以下是如何实现 👻📈",
    content: `
      <h3>在哪里登上热门</h3>
      <div class="stat-row"><span>Four.meme 热门</span><span class="stat-val">基于交易量</span></div>
      <div class="stat-row"><span>Dexscreener 热门</span><span class="stat-val">$DEXT 加速</span></div>
      <div class="stat-row"><span>CoinMarketCap</span><span class="stat-val">付费热门</span></div>
      <h3>Four.meme 上热门战术</h3>
      <div class="step-action"><div class="action-num">1</div><div>在 1 小时窗口内维持 <strong>>10 BNB 交易量</strong>以出现在热门代币中</div></div>
      <div class="step-action"><div class="action-num">2</div><div>使用 <strong>Dexscreener 加速</strong>——付费功能，获得热门徽章</div></div>
      <div class="step-action"><div class="action-num">3</div><div>在 Twitter 发布<strong>热门截图</strong>制造 FOMO——"我们在热门榜上 🔥"</div></div>
      <div class="highlight-box">
        <p>💡 时机很重要。在<strong>美国傍晚时段</strong>（UTC 22:00-02:00）发帖，那时大多数 CT degen 最活跃。</p>
      </div>
    `,
  },
  {
    title: "持有者留存",
    gengarSpeech: "纸手是你的敌人。以下是如何把买家变成钻石手信徒 💎👻",
    content: `
      <h3>为什么持有者会卖出</h3>
      <div class="step-action"><div class="action-num">🔴</div><div>开发者没有沟通——沉默 = 恐慌性卖出</div></div>
      <div class="step-action"><div class="action-num">🔴</div><div>没有路线图或未来效用——"只是个表情包"且没有愿景</div></div>
      <div class="step-action"><div class="action-num">🔴</div><div>没有社区——孤独的持有者不会长久</div></div>
      <h3>如何留住持有者</h3>
      <div class="step-action"><div class="action-num">✅</div><div><strong>每日更新</strong>——哪怕只是"稳住 💎"这样的帖子也有意义</div></div>
      <div class="step-action"><div class="action-num">✅</div><div><strong>里程碑公告</strong>——庆祝每 100 名持有者、每 0.1 BNB 市值里程碑</div></div>
      <div class="step-action"><div class="action-num">✅</div><div><strong>持有者比赛</strong>——用 BNB 奖励顶级持有者</div></div>
      <div class="step-action"><div class="action-num">✅</div><div><strong>销毁活动</strong>——开发者将代币发送到死亡钱包，制造 FOMO</div></div>
      <div class="highlight-box">
        <p>🎯 目标：将平均持有时间保持在 <strong>48 小时以上</strong>。这是你的留存指标。</p>
      </div>
    `,
  },
  {
    title: "通往 PancakeSwap 之路",
    gengarSpeech: "终极目标：填满联合曲线，上线 PancakeSwap，成为真正的代币。你已经很近了！👻🏆",
    content: `
      <div class="highlight-box">
        <p>🏆 当你的代币在联合曲线上募集到约 <strong>24 BNB</strong>，它将自动在 <strong>PancakeSwap</strong> 上线并永久锁定流动性。</p>
      </div>
      <h3>最终冲刺策略</h3>
      <div class="step-action"><div class="action-num">1</div><div>每天在 Four.meme 上追踪你的<strong>联合曲线进度</strong></div></div>
      <div class="step-action"><div class="action-num">2</div><div>曲线到 <strong>50%</strong>——在所有社交媒体宣布"距离 PANCAKESWAP 还有一半 🥞"</div></div>
      <div class="step-action"><div class="action-num">3</div><div>曲线到 <strong>80%</strong>——最后 FOMO 冲刺，召集 KOL，举办比赛</div></div>
      <div class="step-action"><div class="action-num">4</div><div><strong>上线时</strong>——到处宣布，展示锁定 LP 证明，申请 CMC/CG 收录</div></div>
      <h3>PancakeSwap 上线后</h3>
      <div class="stat-row"><span>锁定 LP</span><span class="stat-val">使用 PinkLock/Unicrypt</span></div>
      <div class="stat-row"><span>申请收录</span><span class="stat-val">CMC + CoinGecko</span></div>
      <div class="stat-row"><span>CEX 目标</span><span class="stat-val">MEXC, Gate.io</span></div>
      <p style="text-align:center;margin-top:14px;font-size:13px;color:#a855f7;font-weight:700">🚀 你做到了。继续建设！</p>
    `,
  },
];

export const STEPS_PHASE3_ZH: Step[] = [
  {
    title: "读取你的链上数据",
    gengarSpeech: "你有了代币。现在要像医生读心电图一样读懂它的健康状况。BSCScan 是你的听诊器！👻🔬",
    content: `
      <div class="highlight-box">
        <strong>🎯 第三阶段目标：</strong>
        <p style="margin-top:6px">从发行者晋升为<strong>专业开发者</strong>。掌握数据、策略和长期增长。</p>
      </div>
      <h3>在 BSCScan 上追踪什么</h3>
      <div class="step-action"><div class="action-num">1</div><div>前往 <strong>bscscan.com</strong> → 粘贴你的合约地址</div></div>
      <div class="step-action"><div class="action-num">2</div><div>查看<strong>持有者标签</strong>——有多少钱包持有你的代币，集中度如何</div></div>
      <div class="step-action"><div class="action-num">3</div><div>查看<strong>交易记录</strong>——真实买卖活动 vs 刷量</div></div>
      <h3>每日追踪的关键指标</h3>
      <div class="stat-row"><span>唯一持有者数</span><span class="stat-val">目标：500+ 为健康</span></div>
      <div class="stat-row"><span>前 10 持有者占比</span><span class="stat-val">低于 40% = 安全</span></div>
      <div class="stat-row"><span>24 小时交易笔数</span><span class="stat-val">稳定性最重要</span></div>
      <div class="highlight-box">
        <p>💡 前 3 个钱包持有 60% 以上供应量的代币对买家来说是红旗。保持健康的分布。</p>
      </div>
    `,
  },
  {
    title: "开发者钱包策略",
    gengarSpeech: "你的开发者钱包的每一步都在链上公开。持有者在看着。以下是如何不让他们担心！👻💼",
    content: `
      <p>你的开发者钱包是项目中被最多人盯着的钱包。透明建立信任——沉默滋生恐惧。</p>
      <h3>开发者分配最佳实践</h3>
      <div class="step-action"><div class="action-num">✅</div><div>将开发者持仓控制在<strong>供应量的 5% 以内</strong>——超过这个数字看起来像跑路准备</div></div>
      <div class="step-action"><div class="action-num">✅</div><div>如需卖出，<strong>先在 Telegram 宣布</strong>——"开发者卖出 X% 用于资助营销"</div></div>
      <div class="step-action"><div class="action-num">✅</div><div>考虑使用 PinkLock 将<strong>开发者代币锁定</strong> 30-90 天——截图并发布</div></div>
      <h3>发出承诺信号</h3>
      <div class="step-action"><div class="action-num">🔥</div><div><strong>销毁开发者代币</strong>——发送到死亡钱包（0x000...dead）。发布交易记录。立即建立信任。</div></div>
      <div class="step-action"><div class="action-num">📌</div><div>在 Telegram 置顶你的<strong>开发者钱包地址</strong>，让持有者自己验证你的操作</div></div>
      <div class="highlight-box">
        <p>🎯 最优秀的开发者故意让自己的钱包无聊透顶。没有意外卖出 = 持有者信心 = 代币成长。</p>
      </div>
    `,
  },
  {
    title: "代币销毁活动",
    gengarSpeech: "销毁活动就像为你的持有者表演魔术。每个人都喜欢看供应量消失！🔥👻",
    content: `
      <h3>什么是代币销毁？</h3>
      <p>将代币发送到<strong>死亡钱包</strong>（0x000...dead）可永久从供应中移除它们——减少流通供应，创造向上价格压力。</p>
      <h3>如何举办销毁活动</h3>
      <div class="step-action"><div class="action-num">1</div><div><strong>提前 48 小时宣布</strong>——在所有频道发布"我们将在周五销毁 X% 的供应量！"</div></div>
      <div class="step-action"><div class="action-num">2</div><div><strong>实时进行</strong>——分享你的屏幕，或在 Telegram 实时发布 MetaMask 交易记录</div></div>
      <div class="step-action"><div class="action-num">3</div><div><strong>分享 BSCScan 证明</strong>——链接显示代币已发送到死亡钱包的交易记录</div></div>
      <div class="step-action"><div class="action-num">4</div><div><strong>更新总供应量</strong>——在你的 Dexscreener 资料和社交媒体上更新</div></div>
      <h3>有效的销毁触发条件</h3>
      <div class="stat-row"><span>里程碑销毁</span><span class="stat-val">每 100 名持有者</span></div>
      <div class="stat-row"><span>定期销毁</span><span class="stat-val">每周/每月</span></div>
      <div class="stat-row"><span>社区投票销毁</span><span class="stat-val">持有者决定比例</span></div>
    `,
  },
  {
    title: "持有者奖励与激励",
    gengarSpeech: "钻石手需要钻石奖励！让你的持有者开心，他们就永远不会卖出。💎👻",
    content: `
      <h3>低成本奖励系统</h3>
      <div class="step-action"><div class="action-num">🏆</div><div><strong>表情包比赛</strong>——最佳表情包赢得 0.05 BNB。产生内容 + 互动</div></div>
      <div class="step-action"><div class="action-num">🎲</div><div><strong>持有者抽奖</strong>——拍取钱包快照，随机抽取 3 名获奖者。工具：Telegram 机器人</div></div>
      <div class="step-action"><div class="action-num">👑</div><div><strong>顶级持有者排行榜</strong>——每周发布，@提及前 10 名钱包。人们会竞相上榜</div></div>
      <h3>Discord/Telegram 角色奖励</h3>
      <div class="stat-row"><span>100+ 代币</span><span class="stat-val">持有者角色 🪙</span></div>
      <div class="stat-row"><span>10,000+ 代币</span><span class="stat-val">巨鲸角色 🐳</span></div>
      <div class="stat-row"><span>OG 持有者</span><span class="stat-val">特殊徽章 👑</span></div>
      <div class="highlight-box">
        <p>💡 使用 <strong>Collab.Land</strong> 或 <strong>Guild.xyz</strong> 按代币余额设置 Discord 角色门控——完全自动化，无需手动操作。</p>
      </div>
    `,
  },
  {
    title: "为你的代币添加实用功能",
    gengarSpeech: "纯粹的表情包会死。有实用功能的代币才能存活。哪怕很小的实用功能也能让持有者三思而后卖！👻🔧",
    content: `
      <p>实用功能不意味着要建一个 DeFi 协议。它意味着给持有者<strong>一个保留代币的理由。</strong></p>
      <h3>简单实用功能创意（无需编程）</h3>
      <div class="step-action"><div class="action-num">🔐</div><div><strong>门控内容</strong>——仅限持有者的 Telegram 频道，提供 alpha、喊单或专属表情包</div></div>
      <div class="step-action"><div class="action-num">🛒</div><div><strong>周边商品</strong>——通过手动转账接受你自己的代币购买卫衣/贴纸</div></div>
      <div class="step-action"><div class="action-num">🤝</div><div><strong>合作实用功能</strong>——与另一个代币合作，两个社区互相接受对方的代币</div></div>
      <div class="step-action"><div class="action-num">🎮</div><div><strong>小游戏</strong>——简单的 Telegram 机器人游戏，获胜 = 开发者资助的代币奖励</div></div>
      <h3>需要开发工作的实用功能</h3>
      <div class="stat-row"><span>质押合约</span><span class="stat-val">锁定代币，赚取奖励</span></div>
      <div class="stat-row"><span>NFT 白名单</span><span class="stat-val">持有 X 代币 = WL 资格</span></div>
      <div class="stat-row"><span>收益分享</span><span class="stat-val">手续费的 % 分给持有者</span></div>
    `,
  },
  {
    title: "申请 CEX 上线",
    gengarSpeech: "在 CEX 上线是重大突破。突然之间，数百万用户无需使用 Web3 就能看到你的代币！👻🏦",
    content: `
      <h3>CEX 上线级别</h3>
      <div class="stat-row"><span>第三级（最容易）</span><span class="stat-val">MEXC, BitMart, LBank</span></div>
      <div class="stat-row"><span>第二级</span><span class="stat-val">Gate.io, Bybit, KuCoin</span></div>
      <div class="stat-row"><span>第一级（最难）</span><span class="stat-val">Binance, OKX, Coinbase</span></div>
      <h3>交易所关注什么</h3>
      <div class="step-action"><div class="action-num">📊</div><div><strong>交易量</strong>——大多数第三级 CEX 要求日交易量稳定超过 $50k</div></div>
      <div class="step-action"><div class="action-num">👥</div><div><strong>社区</strong>——1,000+ Telegram 成员，活跃的 Twitter</div></div>
      <div class="step-action"><div class="action-num">📄</div><div><strong>文档</strong>——白皮书或单页说明书、代币经济学、团队信息</div></div>
      <h3>如何申请</h3>
      <div class="step-action"><div class="action-num">1</div><div>前往交易所官网 → 找到<strong>"上币申请"</strong>或<strong>"代币上线申请"</strong></div></div>
      <div class="step-action"><div class="action-num">2</div><div>填写表格：合约地址、代币经济学、社交媒体、交易量证明</div></div>
      <div class="step-action"><div class="action-num">3</div><div>每 2 周跟进一次——坚持比你想象的更重要</div></div>
    `,
  },
  {
    title: "建立代币页面",
    gengarSpeech: "你的代币值得在互联网上拥有一个家。哪怕只是一个单页网站也能让你看起来正规 10 倍！👻🌐",
    content: `
      <p>一个简单的代币网站建立可信度，并为你提供一个汇集项目所有信息的地方。</p>
      <h3>无代码选项（最快）</h3>
      <div class="step-action"><div class="action-num">⚡</div><div><strong>Carrd.co</strong>——免费单页网站，30 分钟内部署完成。完美适合代币落地页</div></div>
      <div class="step-action"><div class="action-num">⚡</div><div><strong>Framer</strong>——设计更精美，有免费版，非常适合加密美学</div></div>
      <div class="step-action"><div class="action-num">⚡</div><div><strong>GitHub Pages</strong>——免费托管，上传一个 HTML 文件即可上线</div></div>
      <h3>必须包含的内容</h3>
      <div class="stat-row"><span>代币名称 + Logo</span><span class="stat-val">首屏展示</span></div>
      <div class="stat-row"><span>合约地址</span><span class="stat-val">一键复制按钮</span></div>
      <div class="stat-row"><span>购买教程</span><span class="stat-val">分步说明</span></div>
      <div class="stat-row"><span>代币经济学</span><span class="stat-val">供应量、销毁信息</span></div>
      <div class="stat-row"><span>社交链接</span><span class="stat-val">TG + Twitter</span></div>
      <div class="highlight-box">
        <p>💡 添加 Dexscreener 的实时价格组件——一行嵌入代码即可在你的网站上显示实时数据。</p>
      </div>
    `,
  },
  {
    title: "维持炒作周期",
    gengarSpeech: "大多数代币死亡不是因为跑路，而是因为无聊。以下是让你的代币存活数月的内容日历！👻📅",
    content: `
      <h3>开发者内容日历</h3>
      <div class="step-action"><div class="action-num">📅</div><div><strong>每日</strong>——价格更新帖子、一个表情包、回复社区问题</div></div>
      <div class="step-action"><div class="action-num">📅</div><div><strong>每周</strong>——持有者排行榜、进度更新、AMA 或语音聊天</div></div>
      <div class="step-action"><div class="action-num">📅</div><div><strong>每月</strong>——销毁活动、里程碑庆典、路线图更新</div></div>
      <h3>制造 FOMO 的活动</h3>
      <div class="stat-row"><span>代币周年纪念</span><span class="stat-val">1 个月、3 个月、1 年</span></div>
      <div class="stat-row"><span>持有者里程碑</span><span class="stat-val">100、500、1000、5000</span></div>
      <div class="stat-row"><span>价格里程碑</span><span class="stat-val">历史新高提醒、反弹拉升</span></div>
      <h3>长期心态</h3>
      <div class="step-action"><div class="action-num">💎</div><div>能存活 6 个月以上的代币都有一个共同点：<strong>从未停止出现的开发者</strong></div></div>
      <div class="highlight-box" style="margin-top:12px;text-align:center">
        <p style="font-weight:700;color:var(--purple-glow)">你现在不只是代币发行者了。<br/>你是开发者。认可它。👻</p>
      </div>
    `,
  },
];

export const STEPS_PHASE4_ZH: Step[] = [
  {
    title: "30 天之墙",
    gengarSpeech: "大多数代币在第 30 天死亡。但不是你的。让我告诉你为什么会这样，以及如何度过难关。👻",
    content: `
      <h3>为什么大多数代币在第 30 天死亡</h3>
      <p>最初的热度消退，早期买家套利离场，没有计划的话图表就会变成坟场。这就是 30 天之墙——跨越它将真实项目与跑路盘区分开来。</p>
      <div class="highlight-box">
        <strong>发行后的 3 大杀手：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>开发者消失 → 社区失去信任</li>
          <li>没有新叙事 → 没有理由买入</li>
          <li>巨鲸砸盘 → 恐慌性抛售级联</li>
        </ul>
      </div>
      <h3>你的生存计划</h3>
      <div class="step-action"><div class="action-num">1</div><div>至少每 3 天发布一次公开更新——即使没有大事可说</div></div>
      <div class="step-action"><div class="action-num">2</div><div>在你的 Telegram 置顶"下一个里程碑"，让持有者始终有所期待</div></div>
      <div class="step-action"><div class="action-num">3</div><div>找出你的前 5 名持有者，让他们感到特别——他们是你的锚</div></div>
    `,
  },
  {
    title: "持有者留存",
    gengarSpeech: "获得持有者很容易。留住他们才是真正的游戏。💎",
    content: `
      <h3>为什么持有者会离开</h3>
      <p>价格下跌并不是人们卖出的唯一原因。无聊、沉默和缺乏归属感驱动的卖出比熊市还多。</p>
      <div class="highlight-box">
        <strong>留存公式：</strong>
        <p style="margin-top:6px;font-size:12px;line-height:1.8">归属感 + 期待感 + 奖励 = 不卖出的持有者</p>
      </div>
      <h3>有效的策略</h3>
      <div class="step-action"><div class="action-num">💎</div><div><strong>钻石手角色</strong>——为持有量超过 X 的用户授予特殊 Telegram 角色。他们永远不会为了保住徽章而卖出</div></div>
      <div class="step-action"><div class="action-num">🎯</div><div><strong>持有者专属 alpha</strong>——创建私人频道，率先分享信息。让持有变得有专属感</div></div>
      <div class="step-action"><div class="action-num">🏆</div><div><strong>顶级持有者排行榜</strong>——每周发布排名。竞争保持高度参与</div></div>
      <div class="step-action"><div class="action-num">🗳️</div><div><strong>让他们投票</strong>——请持有者就下一步行动投票（活动名称、下一个合作）。参与感 = 忠诚度</div></div>
    `,
  },
  {
    title: "重燃热度",
    gengarSpeech: "热度已死？没问题。我见过代币从坟墓里回来。是时候大干一场了。🔥",
    content: `
      <h3>第二波浪潮</h3>
      <p>每个成功的代币都有第二次拉升。这不是随机的——而是经过精心设计的。关键是在旧叙事耗尽时创造新叙事。</p>
      <div class="highlight-box">
        <strong>新叙事创意：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>有明确日期的销毁活动</li>
          <li>与更大项目的合作公告</li>
          <li>实用功能发布（机器人、工具、NFT）</li>
          <li>配合市场趋势的病毒式表情包活动</li>
        </ul>
      </div>
      <h3>执行方式</h3>
      <div class="step-action"><div class="action-num">1</div><div>在发布前 5–7 天预热叙事。滴水透露提示，不要一次全盘托出</div></div>
      <div class="step-action"><div class="action-num">2</div><div>协调 2–3 个 KOL 在公告当天同时发帖</div></div>
      <div class="step-action"><div class="action-num">3</div><div>准备好在公告期间触发回购，以支撑图表</div></div>
    `,
  },
  {
    title: "内容日历",
    gengarSpeech: "一致性永远胜过病毒式传播。死气沉沉的 Telegram 比糟糕的代币经济学更能杀死代币。📅",
    content: `
      <h3>为什么你需要日历</h3>
      <p>在"感觉对了"才随机发帖是社区死亡的方式。每周固定节奏让持有者保持参与，让你的项目看起来专业。</p>
      <div class="highlight-box">
        <strong>每周节奏模板：</strong>
        <div style="margin-top:8px;font-size:11px;line-height:2.2">
          <div>📌 <strong>周一</strong> — 每周更新帖（发生了什么，下一步是什么）</div>
          <div>🎭 <strong>周二/周四</strong> — 表情包或社区内容</div>
          <div>📊 <strong>周三</strong> — 图表/持有者里程碑更新</div>
          <div>🎯 <strong>周五</strong> — 社区游戏、投票或赠品</div>
          <div>👻 <strong>周末</strong> — 突袭协调或合作帖子</div>
        </div>
      </div>
      <h3>使用的工具</h3>
      <div class="step-action"><div class="action-num">🛠️</div><div>Buffer 或 Typefully 提前安排 Twitter/X 发帖</div></div>
      <div class="step-action"><div class="action-num">🛠️</div><div>Telegram 定时消息功能用于社区帖子</div></div>
      <div class="step-action"><div class="action-num">🛠️</div><div>Notion 或 Google Sheets 提前规划 2 周内容</div></div>
    `,
  },
  {
    title: "熊市生存",
    gengarSpeech: "市场在流血。每个人都在恐慌。这正是真正的开发者与其他人区分开来的时刻。🧠",
    content: `
      <h3>当市场崩溃时</h3>
      <p>熊市不是死刑——而是一个过滤器。能存活下来的代币，是那些开发者在事情变难时<em>更加</em>积极出现的项目。</p>
      <div class="highlight-box">
        <strong>熊市中不能做的事：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>沉默——这会让人以为是跑路</li>
          <li>为了拉升价格而承诺无法兑现的事情</li>
          <li>公开愤怒发帖或责怪市场</li>
        </ul>
      </div>
      <h3>应该做的事</h3>
      <div class="step-action"><div class="action-num">💬</div><div>发布一条冷静、诚实的消息承认市场现状。持有者尊重诚实胜过炒作</div></div>
      <div class="step-action"><div class="action-num">🔒</div><div>锁定更多 LP 或销毁代币——可在链上验证的行动，证明你没有离开</div></div>
      <div class="step-action"><div class="action-num">🏗️</div><div>利用空闲时间建设：更新网站、添加实用功能、规划下一个叙事</div></div>
      <div class="step-action"><div class="action-num">💎</div><div>奖励坚持下来的持有者——认可不需要任何成本，却能换来忠诚</div></div>
    `,
  },
  {
    title: "代币实用功能进化",
    gengarSpeech: "拥有实用功能的 meme 币不再只是 meme 币。这就是升级。🚀",
    content: `
      <h3>发行后添加真实实用功能</h3>
      <p>你不需要构建完整的 dApp。小而真实的实用功能永远胜过大而虚假的承诺。哪怕一个有用的 Telegram 机器人也能改变人们对你代币的看法。</p>
      <div class="highlight-box">
        <strong>按难度排列的实用功能创意：</strong>
        <div style="margin-top:8px;font-size:11px;line-height:2.2">
          <div>🟢 <strong>简单</strong> — 持有者验证机器人、代币门控 Telegram 频道</div>
          <div>🟡 <strong>中等</strong> — 为顶级持有者发放 NFT、在发射台上质押</div>
          <div>🔴 <strong>困难</strong> — 链上治理、自定义 dApp、DEX 集成</div>
        </div>
      </div>
      <h3>如何公告实用功能</h3>
      <div class="step-action"><div class="action-num">1</div><div>在构建完成之前不要公告——先交付，再宣传</div></div>
      <div class="step-action"><div class="action-num">2</div><div>在公告中展示演示视频/截图以获得最大冲击力</div></div>
      <div class="step-action"><div class="action-num">3</div><div>标记报道 BNB Chain 实用功能项目的相关账户</div></div>
    `,
  },
  {
    title: "里程碑与路线图",
    gengarSpeech: "路线图是一种承诺。做出你能兑现的承诺——并兑现你做出的每一个承诺。📍",
    content: `
      <h3>设计可信的路线图</h3>
      <p>大多数路线图失败是因为它们是为了让人印象深刻而写的，而不是为了交付。会让你项目死亡的路线图："第一季度 CEX 上线，第二季度质押，第三季度元宇宙"。没人相信。</p>
      <div class="highlight-box">
        <strong>良好路线图原则：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>只包含你<em>确信</em>能做到的事情</li>
          <li>使用持有者里程碑（1k、5k、10k 持有者）而非日期——你无法控制时间，但可以控制努力</li>
          <li>当情况改变时公开更新路线图</li>
        </ul>
      </div>
      <h3>基于里程碑的路线图模板</h3>
      <div class="step-action"><div class="action-num">🎯</div><div><strong>500 名持有者</strong> — 网站 v2 + 销毁活动</div></div>
      <div class="step-action"><div class="action-num">🎯</div><div><strong>1,000 名持有者</strong> — 首次 KOL 活动 + Telegram 机器人</div></div>
      <div class="step-action"><div class="action-num">🎯</div><div><strong>5,000 名持有者</strong> — CEX 申请 + 质押合作</div></div>
      <div class="step-action"><div class="action-num">🎯</div><div><strong>10,000 名持有者</strong> — DAO 投票决定下一个实用功能</div></div>
    `,
  },
  {
    title: "何时转型 vs 坚持",
    gengarSpeech: "加密圈最难的决定：你是继续还是改变方向？让我给你一个框架。🧭",
    content: `
      <h3>读懂信号</h3>
      <p>大多数开发者要么放弃得太早，要么对死亡策略坚持太久。知道何时转型——以及何时坚持——是优秀开发者与卓越开发者的区别。</p>
      <div class="highlight-box">
        <strong>应该转型的信号：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>尽管持续努力，社区已下滑超过 60 天</li>
          <li>原有叙事不再与市场产生共鸣</li>
          <li>流动性严重不足且无法恢复</li>
        </ul>
      </div>
      <div class="highlight-box" style="margin-top:10px">
        <strong>应该坚持的信号：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>即使价格低迷，持有者仍然活跃</li>
          <li>你已准备好新叙事准备发布</li>
          <li>更广泛的市场处于下行期（不仅仅是你的代币）</li>
        </ul>
      </div>
      <div class="step-action"><div class="action-num">👻</div><div>当你转型时，要透明。"我们正在进化策略"永远好过默默消失</div></div>
    `,
  },
];

export const STEPS_PHASE5_ZH: Step[] = [
  {
    title: "寻找合适的合作伙伴",
    gengarSpeech: "并非每次合作都值得你的时间。让我告诉你如何找到真正能带来改变的合作伙伴。👻🤝",
    content: `
      <h3>什么是好的合作伙伴</h3>
      <p>最好的合作发生在<strong>持有者重叠、叙事一致</strong>的项目之间。与一个持有者完全不重叠的大项目随机合作毫无意义。</p>
      <div class="highlight-box">
        <strong>接触前的检查清单：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>你们的社区有共同兴趣吗？（相同的表情包领域、相同的链、相同的氛围）</li>
          <li>他们的持有者会买你的代币吗？</li>
          <li>他们的开发者活跃并能及时回应吗？</li>
          <li>他们的图表足够健康，以免合作反而损害你？</li>
        </ul>
      </div>
      <h3>在哪里寻找合作伙伴</h3>
      <div class="step-action"><div class="action-num">🔍</div><div>Dexscreener BNB 热门榜——寻找市值相似且社区活跃的代币</div></div>
      <div class="step-action"><div class="action-num">🐦</div><div>Twitter/X——搜索你代币所在的细分领域 + "BNB" 或 "Four.meme" 以找到活跃项目</div></div>
      <div class="step-action"><div class="action-num">💬</div><div>Telegram 群组——加入 BSC 开发者聊天和 Four.meme 社区，先观察再推介</div></div>
    `,
  },
  {
    title: "冷触达开发者",
    gengarSpeech: "冷私信是一门艺术。做错了你就是垃圾信息。做对了你会拿下一次让社区扩大 10 倍的合作。📨",
    content: `
      <h3>错误方式 vs 正确方式</h3>
      <div class="highlight-box">
        <strong>❌ 错误：</strong>
        <p style="margin-top:6px;font-size:12px;font-style:italic">"兄弟合作？我们的代币超火 🔥 看看吧 [链接]"</p>
      </div>
      <div class="highlight-box" style="margin-top:8px;border-color:rgba(34,197,94,0.3)">
        <strong>✅ 正确：</strong>
        <p style="margin-top:6px;font-size:12px;font-style:italic">"你好，我关注 [代币] 已有一周——非常喜欢你们在做的事。我们的社区有很多重叠（都是 BNB meme 币，持有者数量相近）。交叉突袭或 AMA 是否有意义？没有压力，只是想提出来。"</p>
      </div>
      <h3>公式</h3>
      <div class="step-action"><div class="action-num">1</div><div><strong>展示你了解他们</strong>——提及他们项目的具体细节</div></div>
      <div class="step-action"><div class="action-num">2</div><div><strong>说明对他们的价值</strong>——他们从合作中能得到什么？</div></div>
      <div class="step-action"><div class="action-num">3</div><div><strong>降低承诺门槛</strong>——突袭比完整 AMA 更容易得到"好的"</div></div>
      <div class="step-action"><div class="action-num">4</div><div><strong>只跟进一次</strong>——48 小时后礼貌地催一次。绝不超过这个次数</div></div>
    `,
  },
  {
    title: "跨社区突袭",
    gengarSpeech: "突袭是让你的代币进入新眼球的最快方式。两个社区一起突袭，人人受益。⚔️",
    content: `
      <h3>突袭如何运作</h3>
      <p>突袭是指你的社区用大量评论和互动刷某个帖子、视频或推文——通过纯粹的数量使其病毒传播。</p>
      <div class="highlight-box">
        <strong>突袭形式：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li><strong>Twitter/X 突袭</strong>——两个社区同时回复置顶帖子</li>
          <li><strong>YouTube 突袭</strong>——在加密影响者最新视频下大量评论</li>
          <li><strong>热门突袭</strong>——一起刷某个话题标签或热门话题</li>
        </ul>
      </div>
      <h3>成功运行突袭</h3>
      <div class="step-action"><div class="action-num">📌</div><div>同时在两个 Telegram 群中置顶突袭目标——协调是一切</div></div>
      <div class="step-action"><div class="action-num">⏰</div><div>安排在高峰时段（欧洲下午/美国上午重叠时段）</div></div>
      <div class="step-action"><div class="action-num">🎁</div><div>用小额 BNB 或代币奖励最佳评论——截图证明参与</div></div>
      <div class="step-action"><div class="action-num">📊</div><div>事后在两个社区分享结果——"我们在 30 分钟内获得了 200 条评论"能建立自豪感</div></div>
    `,
  },
  {
    title: "联合营销活动",
    gengarSpeech: "在加密领域，如果你做好联合营销，一加一等于十。让我们一起构建任何一方单独都无法做到的事情。🎯",
    content: `
      <h3>活动类型</h3>
      <div class="step-action"><div class="action-num">🎙️</div><div><strong>联合 AMA</strong>——两位开发者在一个 Telegram 语音聊天室。每个社区邀请自己的受众。易于组织，价值高</div></div>
      <div class="step-action"><div class="action-num">🎁</div><div><strong>交叉赠品</strong>——你向你的持有者赠送他们的代币，他们向持有者赠送你的代币。零成本，最大覆盖</div></div>
      <div class="step-action"><div class="action-num">🖼️</div><div><strong>联名 NFT 发行</strong>——结合两个品牌的限量 NFT。可分享的内容自动传播营销</div></div>
      <div class="step-action"><div class="action-num">📢</div><div><strong>置顶交叉帖子</strong>——两个项目互相置顶对方的帖子 24 小时。简单、可见、有效</div></div>
      <div class="highlight-box" style="margin-top:10px">
        <strong>任何活动前，以书面形式（私信）商定：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>确切的日期和时间</li>
          <li>各方发布什么内容及在哪里发布</li>
          <li>谁先发（最佳方式永远是同时发布）</li>
        </ul>
      </div>
    `,
  },
  {
    title: "KOL 合作结构",
    gengarSpeech: "KOL 可以一夜之间将你的影响力扩大 10 倍——或者在拿到报酬的那一刻就砸盘。了解其中的区别。👻📊",
    content: `
      <h3>KOL 合作类型</h3>
      <div class="step-action"><div class="action-num">💰</div><div><strong>付费喊单</strong>——预先以 ETH/BNB 支付一篇帖子。速度快但如果 KOL 事后砸盘则风险高</div></div>
      <div class="step-action"><div class="action-num">🪙</div><div><strong>代币协议</strong>——以你自己的代币支付，设置归属计划。激励一致——他们持有代币所以会去拉盘</div></div>
      <div class="step-action"><div class="action-num">🤝</div><div><strong>收益分成</strong>——KOL 从其推荐链接产生的交易量中获得百分比。追踪真实结果</div></div>
      <div class="highlight-box" style="margin-top:10px">
        <strong>始终提前商定最低指标：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>保证的浏览量/曝光量</li>
          <li>不删除条款（帖子保留 X 天）</li>
          <li>归属：代币在 30–90 天内解锁，而非一次性全部解锁</li>
        </ul>
      </div>
      <div class="step-action"><div class="action-num">⚠️</div><div>永远不要 100% 预付。50% 在前，50% 在确认指标后</div></div>
    `,
  },
  {
    title: "发射台合作",
    gengarSpeech: "被发射台收录是巨大的信誉提升。以下是如何敲开那扇门的方法。🚀",
    content: `
      <h3>发射台看重什么</h3>
      <p>发射台希望合作的项目能让他们看起来很好。他们关心你的社区规模、你的开发者声誉，以及你的代币是否有真实的吸引力。</p>
      <div class="highlight-box">
        <strong>申请前你需要准备：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>500+ 活跃 Telegram 成员（不只是持有者）</li>
          <li>一个有健康历史图表的上线代币</li>
          <li>简单的一页简介：代币是什么、社区数据、路线图</li>
          <li>实名认证或至少完成 KYC——许多发射台要求此项</li>
        </ul>
      </div>
      <h3>如何接触他们</h3>
      <div class="step-action"><div class="action-num">1</div><div>加入他们的 Telegram，在推介前真诚互动 1–2 周</div></div>
      <div class="step-action"><div class="action-num">2</div><div>找到他们的"上线"或"合作"联系方式——通常置顶在群组中</div></div>
      <div class="step-action"><div class="action-num">3</div><div>发送简短简介：代币名称、链、持有者数量、交易量，以及为什么你的社区适合他们</div></div>
      <div class="step-action"><div class="action-num">4</div><div>如果 5 天内没有回应，礼貌地跟进一次</div></div>
    `,
  },
  {
    title: "CEX 关系建立",
    gengarSpeech: "CEX 上线不会一夜之间发生——但它从在正确时机的正确对话开始。让我告诉你。📈",
    content: `
      <h3>CEX 级别现实检查</h3>
      <div class="highlight-box">
        <div style="font-size:11px;line-height:2.2">
          <div>🔴 <strong>第一级</strong>（Binance, Coinbase）——需要数百万交易量、机构支持。还不是时候。</div>
          <div>🟡 <strong>第二级</strong>（Gate, MEXC, Bitget）——拥有 1k+ 持有者和稳定交易量即可触及</div>
          <div>🟢 <strong>第三级</strong>（LBank, CoinW, Hotcoin）——500+ 持有者即可实现。从这里开始。</div>
        </div>
      </div>
      <h3>如何获得上线资格</h3>
      <div class="step-action"><div class="action-num">📝</div><div>填写他们的自助上线表格——大多数第三级 CEX 在官网上都有</div></div>
      <div class="step-action"><div class="action-num">📊</div><div>附上你的数据：持有者、日交易量、Dexscreener 链接、Telegram 成员数量</div></div>
      <div class="step-action"><div class="action-num">💬</div><div>在 Twitter/X 上私信他们的 BD（业务发展）账户——通常是公开的</div></div>
      <div class="step-action"><div class="action-num">💰</div><div>预留上线费用：第三级通常 $2k–$10k。资金紧张时可用代币分配谈判</div></div>
    `,
  },
  {
    title: "合作红旗",
    gengarSpeech: "不是每次合作都是真正的合作。有些只是其他人的退出策略。以下是如何识别它们。🚩",
    content: `
      <h3>签任何协议前的红旗</h3>
      <div class="step-action"><div class="action-num">🚩</div><div><strong>他们想要所有代币预付</strong>，没有归属计划。他们计划立即砸盘</div></div>
      <div class="step-action"><div class="action-num">🚩</div><div><strong>他们无法展示过往合作案例</strong>，或者他们之前的"合作伙伴"在交易后图表立即死亡</div></div>
      <div class="step-action"><div class="action-num">🚩</div><div><strong>他们施压让你快速行动</strong>——"我们还有 3 个其他项目在等"。紧迫感 = 操控</div></div>
      <div class="step-action"><div class="action-num">🚩</div><div><strong>他们的社区是假的</strong>——成员众多但零互动。刷来的粉丝 = 毫无用处的突袭伙伴</div></div>
      <div class="step-action"><div class="action-num">🚩</div><div><strong>他们以任何理由要求 LP 访问或合约所有权</strong>。绝不。</div></div>
      <div class="highlight-box" style="margin-top:10px">
        <strong>经验法则：</strong>
        <p style="margin-top:6px;font-size:12px">如果一次合作听起来好得难以置信，那是因为已经有人想好了如何从中获利——以你为代价。</p>
      </div>
    `,
  },
];

export const STEPS_PHASE6_ZH: Step[] = [
  {
    title: "大使计划",
    gengarSpeech: "你最好的持有者可以成为你最好的营销人员。建立一个系统，他们会替你推动代币成长。👻🏆",
    content: `
      <h3>什么是大使计划？</h3>
      <p>大使是为你的代币宣传以换取奖励的社区成员。做好了，这是你能做的最具可扩展性的营销。</p>
      <div class="highlight-box">
        <strong>大使层级：</strong>
        <div style="margin-top:8px;font-size:11px;line-height:2.2">
          <div>🥉 <strong>侦察员</strong> — 分享帖子、邀请人。奖励：专属角色 + 小额代币奖励</div>
          <div>🥈 <strong>建设者</strong> — 创作内容（表情包、视频）。奖励：每周代币分配</div>
          <div>🥇 <strong>队长</strong> — 运营子社区、组织突袭。奖励：每月 BNB + 直接接触开发者</div>
        </div>
      </div>
      <h3>如何启动</h3>
      <div class="step-action"><div class="action-num">1</div><div>在你的 Telegram 发布公开招募——询问他们为什么想加入以及他们会做什么</div></div>
      <div class="step-action"><div class="action-num">2</div><div>最多从 3–5 名大使开始。质量优先于数量</div></div>
      <div class="step-action"><div class="action-num">3</div><div>创建一个私人大使聊天室——专属感让这个角色感觉有价值</div></div>
      <div class="step-action"><div class="action-num">4</div><div>设置有明确可交付成果的每周任务——没有可交付成果，就没有奖励</div></div>
    `,
  },
  {
    title: "社区治理",
    gengarSpeech: "当持有者感觉他们拥有决策权时，他们永远不想卖出。给他们投票权。🗳️",
    content: `
      <h3>为什么治理有效</h3>
      <p>投票的持有者不会卖出。就这么简单。当某人参与一个决策时，他们对结果有情感投入。</p>
      <div class="highlight-box">
        <strong>你可以让社区投票的事项：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>下次销毁活动的日期和百分比</li>
          <li>下一次社区活动或活动名称</li>
          <li>下一个合作的项目</li>
          <li>如何使用社区国库</li>
        </ul>
      </div>
      <h3>工具（无需编程）</h3>
      <div class="step-action"><div class="action-num">🗳️</div><div><strong>Telegram 投票</strong>——内置功能，即时，所有人可见。最适合快速决策</div></div>
      <div class="step-action"><div class="action-num">🗳️</div><div><strong>Snapshot.org</strong>——按代币余额加权的链上治理投票。免费使用</div></div>
      <div class="step-action"><div class="action-num">📢</div><div>始终公开宣布结果并展示采取了什么行动——透明度形成完整的闭环</div></div>
    `,
  },
  {
    title: "用户生成内容",
    gengarSpeech: "最好的表情包不是开发者制作的——而是社区制作的。你的工作是点燃那个火花。🔥🎨",
    content: `
      <h3>为什么 UGC 是你最强大的工具</h3>
      <p>用户生成内容传播得比你自己发布的任何内容都更远，感觉也更真实。一个病毒式社区表情包能做到 10 篇付费 KOL 帖子都做不到的事。</p>
      <h3>如何让社区开始创作</h3>
      <div class="step-action"><div class="action-num">🏆</div><div><strong>表情包比赛</strong>——每周最佳表情包奖励。0.05–0.1 BNB 足以获得 20+ 个参赛作品</div></div>
      <div class="step-action"><div class="action-num">🎨</div><div><strong>粉丝艺术赏金</strong>——发布简介（角色、风格、主题），用代币奖励最佳艺术作品</div></div>
      <div class="step-action"><div class="action-num">🎬</div><div><strong>视频挑战</strong>——请持有者制作 15 秒 TikTok/Reel。最佳作品获得展示和奖励</div></div>
      <div class="step-action"><div class="action-num">📦</div><div><strong>表情包包</strong>——分享一个品牌模板文件夹，让任何人都能轻松创作品牌内容</div></div>
      <div class="highlight-box" style="margin-top:10px">
        <p>💡 始终注明来源地转发 UGC。被开发者展示是继续创作的动力。</p>
      </div>
    `,
  },
  {
    title: "按地区划分子社区",
    gengarSpeech: "加密是全球性的。如果你只说英语，你就把 80% 的市场留在了桌子上。🌍",
    content: `
      <h3>为什么地区社区有效</h3>
      <p>人们用自己的语言互动效果远远更好。由本地大使运营的西班牙语或中文 Telegram 群可能比你的主要英语群增长更快。</p>
      <div class="highlight-box">
        <strong>按地区划分的顶级加密市场：</strong>
        <div style="margin-top:8px;font-size:11px;line-height:2.2">
          <div>🇨🇳 中国 — WeChat、本地 Telegram 群组、浓厚的 meme 币文化</div>
          <div>🇧🇷 巴西/拉美 — 在 Twitter/X 和 Telegram 上非常活跃</div>
          <div>🇰🇷 韩国 — Kakao Talk，交易量极高的交易者</div>
          <div>🇹🇷 土耳其 — 全球加密采用率最高的国家之一</div>
          <div>🇮🇳 印度 — 庞大的零售基础，在 BSC 项目中非常活跃</div>
        </div>
      </div>
      <h3>如何启动地区群组</h3>
      <div class="step-action"><div class="action-num">1</div><div>找一个会说该语言的可信社区成员——提升他们为地区大使</div></div>
      <div class="step-action"><div class="action-num">2</div><div>创建 Telegram 群组：" [代币] 🇧🇷 Brasil"——简单命名，易于找到</div></div>
      <div class="step-action"><div class="action-num">3</div><div>翻译你的关键帖子并置顶。不需要完美——开始时用谷歌翻译就可以</div></div>
    `,
  },
  {
    title: "比赛与黑客松",
    gengarSpeech: "竞争驱动参与。当人们竞争时，他们每天都会出现。利用这一点。🎮",
    content: `
      <h3>有效的比赛形式</h3>
      <div class="step-action"><div class="action-num">📈</div><div><strong>交易比赛</strong>——7 天内你代币涨幅最大的人获胜。驱动交易量并保持关注</div></div>
      <div class="step-action"><div class="action-num">🧠</div><div><strong>知识竞赛</strong>——在 Telegram 里出加密知识题。快速、有趣、零成本运营</div></div>
      <div class="step-action"><div class="action-num">🎨</div><div><strong>月度最佳表情包</strong>——社区投票，获胜者获得展示 + 奖励</div></div>
      <div class="step-action"><div class="action-num">🤝</div><div><strong>推荐比赛</strong>——2 周内带来最多新成员的人赢得奖品。追踪邀请链接</div></div>
      <div class="highlight-box" style="margin-top:10px">
        <strong>成功比赛的关键：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>开始前发布明确规则</li>
          <li>提前公布奖品——没有神秘奖励</li>
          <li>如果可能的话提供实时排行榜——当人们能看到排名时竞争会更激烈</li>
          <li>公开宣布获奖者，配以仪式感</li>
        </ul>
      </div>
    `,
  },
  {
    title: "代币门控访问",
    gengarSpeech: "持有代币，获得特权。这就是如何让钻石手感觉像 VIP。💎🔐",
    content: `
      <h3>什么是代币门控？</h3>
      <p>代币门控意味着某些内容、频道或体验只有持有最少量你代币的人才能访问。它直接激励买入和持有。</p>
      <div class="highlight-box">
        <strong>你可以门控的内容：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>Telegram alpha 频道——早于公众的新闻和开发者更新</li>
          <li>Discord 服务器或特定角色</li>
          <li>与开发者的私人 AMA 通话</li>
          <li>未来 NFT 发行或 v2 的白名单资格</li>
          <li>周边折扣或免费配送</li>
        </ul>
      </div>
      <h3>实施工具</h3>
      <div class="step-action"><div class="action-num">🛠️</div><div><strong>Collab.Land</strong>——将钱包连接到 Telegram/Discord，按代币余额设门控。有免费版</div></div>
      <div class="step-action"><div class="action-num">🛠️</div><div><strong>Guild.xyz</strong>——更高级的规则（持有 X 代币且拥有 Y 角色）。非常适合多层级门控</div></div>
      <div class="step-action"><div class="action-num">🛠️</div><div><strong>手动快照</strong>——对于一次性活动，拍取 BSCScan 快照并手动验证钱包</div></div>
    `,
  },
  {
    title: "社区基金（迷你 DAO）",
    gengarSpeech: "给你的社区钱让他们花，他们会把它用于推动代币成长。这就是迷你 DAO。👻🏛️",
    content: `
      <h3>什么是社区基金？</h3>
      <p>社区基金是国库的一部分，由持有者投票决定如何使用。哪怕是一个小额基金（$200–$500）也能创造巨大的参与感，并表明你信任社区。</p>
      <div class="highlight-box">
        <strong>如何设立：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>将开发者钱包的 5–10% 分配到单独的"社区基金"钱包</li>
          <li>公开发布钱包地址——完全透明</li>
          <li>每月就如何使用它进行投票（突袭奖励、KOL 费用、周边）</li>
          <li>每次支出后发布每笔交易的证明</li>
        </ul>
      </div>
      <div class="step-action"><div class="action-num">💡</div><div>即使基金很小，赋予持有者控制权这一行为本身比钱更有价值</div></div>
      <div class="step-action"><div class="action-num">📢</div><div>将每轮支出作为活动宣布——"社区基金第三轮开放提案！"</div></div>
      <div class="step-action"><div class="action-num">🔒</div><div>永远不要让单个人独自控制基金——金额超过 $1k 时使用多签钱包（Safe.global）</div></div>
    `,
  },
  {
    title: "生态系统扩张",
    gengarSpeech: "你从一个 meme 币起步。现在你在建设一个生态系统。这就是项目从 7 位数到 8 位数的方式。🚀",
    content: `
      <h3>从 Meme 币到生态系统</h3>
      <p>最成功的 meme 项目不只停留在 meme 币层面。他们添加了各种层次——工具、NFT、机器人、游戏——直到代币成为更大事物的中心。</p>
      <div class="highlight-box">
        <strong>生态系统扩张创意：</strong>
        <div style="margin-top:8px;font-size:11px;line-height:2.2">
          <div>🤖 <strong>Telegram 实用机器人</strong> — 价格查询、投资组合追踪器、提醒，以你的代币品牌打造</div>
          <div>🖼️ <strong>NFT 系列</strong> — 为顶级持有者或 OG 发行的限量版。增加文化层次</div>
          <div>🎮 <strong>小游戏</strong> — 简单的浏览器游戏，代币在游戏中具有实用功能</div>
          <div>📊 <strong>数据分析仪表盘</strong> — 显示你代币实时数据的自定义页面</div>
          <div>🏪 <strong>周边商店</strong> — 与品牌绑定的实体商品，可用代币支付</div>
        </div>
      </div>
      <div class="step-action"><div class="action-num">⚡</div><div>从一个扩张项目开始，做好它，再添加更多。铺太开什么都做不成</div></div>
      <div class="step-action"><div class="action-num">📣</div><div>每个新的生态系统组件都是一个营销事件——宣布它，发布前制造热度，发布后庆祝</div></div>
    `,
  },
];

export const STEPS_PHASE7_ZH: Step[] = [
  {
    title: "税收策略",
    gengarSpeech: "代币上的税不是恶的——而是一种工具。用对了，它能资助一切。👻💰",
    content: `
      <h3>买入/卖出税基础知识</h3>
      <p>买卖税让你自动收集用于营销、开发和回购的资金。但每一个税率百分比都是人们不买入的理由——找到平衡点。</p>
      <div class="highlight-box">
        <strong>Meme 币税率甜区：</strong>
        <div style="margin-top:8px;font-size:11px;line-height:2.2">
          <div>✅ <strong>0–3%</strong> — 几乎感觉不到，几乎没有阻力</div>
          <div>⚠️ <strong>3–5%</strong> — 如果有明确理由则可接受</div>
          <div>🔴 <strong>5%+</strong> — 显著阻力，必须有非常明确的实用功能</div>
        </div>
      </div>
      <h3>如何沟通税率</h3>
      <div class="step-action"><div class="action-num">📢</div><div>始终解释每个百分比去向："2% 营销，1% 回购，1% LP"——模糊的税收会摧毁信任</div></div>
      <div class="step-action"><div class="action-num">📊</div><div>每月发布报告，显示税收钱包收集了多少以及如何使用</div></div>
      <div class="step-action"><div class="action-num">⬇️</div><div>考虑随着项目成熟逐渐降低税率——"减税"活动会产生积极热度</div></div>
    `,
  },
  {
    title: "回购机制",
    gengarSpeech: "时机恰当的回购可以在几分钟内将熊市图表翻转为牛市图表。时机就是一切。📈",
    content: `
      <h3>什么是回购？</h3>
      <p>回购是指开发者使用收集的资金在公开市场购买代币——提高价格并减少供应。这表明信心并奖励持有者。</p>
      <div class="highlight-box">
        <strong>何时执行回购：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>在下跌趋势一段时间后止血</li>
          <li>在重大公告前建立势头</li>
          <li>作为定期活动的一部分（每周/每月回购）</li>
          <li>回应巨鲸砸盘以保护图表</li>
        </ul>
      </div>
      <h3>如何公告</h3>
      <div class="step-action"><div class="action-num">1</div><div>不要提前公告——这会抢跑你自己的回购并拉高你的购买价格</div></div>
      <div class="step-action"><div class="action-num">2</div><div>执行，然后立即以交易哈希作为证明宣布</div></div>
      <div class="step-action"><div class="action-num">3</div><div>分享显示那根蜡烛的图表截图——视觉证明比文字更能建立信心</div></div>
    `,
  },
  {
    title: "国库管理",
    gengarSpeech: "大多数开发者钱包管理混乱或被跑路。像 CFO 一样运营你的钱包，你的社区永远不会质疑你。🏦",
    content: `
      <h3>如何构建你的国库</h3>
      <div class="highlight-box">
        <strong>税收/开发者钱包的推荐分配：</strong>
        <div style="margin-top:8px;font-size:11px;line-height:2.2">
          <div>📢 <strong>40%</strong> — 营销（KOL、突袭、付费推广）</div>
          <div>📈 <strong>25%</strong> — 回购（价格支撑和信心）</div>
          <div>🏗️ <strong>20%</strong> — 开发（网站、工具、实用功能）</div>
          <div>🔒 <strong>15%</strong> — 储备（紧急资金，永远不动）</div>
        </div>
      </div>
      <h3>透明实践</h3>
      <div class="step-action"><div class="action-num">🔍</div><div>将所有国库资金保存在标注好的钱包中——公开发布地址，让持有者在 BSCScan 上验证</div></div>
      <div class="step-action"><div class="action-num">📊</div><div>每月发布国库报告：收入、支出、当前余额</div></div>
      <div class="step-action"><div class="action-num">🔒</div><div>金额超过 $5k 时，使用多签钱包（Safe.global）——单人控制的钱包对认真的投资者来说是红旗</div></div>
    `,
  },
  {
    title: "收入来源",
    gengarSpeech: "最好的项目不只依赖代币价格。他们建立收入。让我告诉你怎么做。💸",
    content: `
      <h3>Meme 币的收入创意</h3>
      <div class="step-action"><div class="action-num">🖼️</div><div><strong>NFT 系列</strong>——铸造费用进入国库。500 个 NFT @ 0.05 BNB = 为项目带来 25 BNB</div></div>
      <div class="step-action"><div class="action-num">👕</div><div><strong>周边商店</strong>——Printful 或 Printify 集成。无预付成本，每笔销售的百分比进入开发者钱包</div></div>
      <div class="step-action"><div class="action-num">🎯</div><div><strong>付费大使位置</strong>——收取小额费用加入高级大使层级。筛选认真的贡献者</div></div>
      <div class="step-action"><div class="action-num">🤝</div><div><strong>赞助帖子</strong>——一旦你拥有 1k+ 持有者，其他项目会付费在你的 Telegram 中展示</div></div>
      <div class="step-action"><div class="action-num">🎮</div><div><strong>游戏内购买</strong>——如果你构建了小游戏，可以为高级功能收取小额 BNB 费用</div></div>
      <div class="highlight-box" style="margin-top:10px">
        <p>💡 每条收入来源都减少了你对代币价格的依赖——使项目在熊市中更具韧性。</p>
      </div>
    `,
  },
  {
    title: "代币经济学重设计",
    gengarSpeech: "有时原始的代币经济学就是行不通。知道何时重新设计——以及如何在不摧毁信心的情况下做到——是一项真正的技能。🔧",
    content: `
      <h3>需要重新设计的信号</h3>
      <div class="step-action"><div class="action-num">🚩</div><div>持有者在买入后立即卖出——税可能太高或供应量太大</div></div>
      <div class="step-action"><div class="action-num">🚩</div><div>巨鲸控制过多供应——前 10 个钱包持有 60%+ 是危险的</div></div>
      <div class="step-action"><div class="action-num">🚩</div><div>代币价格太低（很多零），以至于散户不觉得自己在购买真实的东西</div></div>
      <div class="highlight-box" style="margin-top:10px">
        <strong>V2 迁移检查清单：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>至少提前 2 周宣布，附完整解释</li>
          <li>给持有者明确的迁移比率（1 旧 = X 新）</li>
          <li>设置迁移截止日期——紧迫感驱动参与</li>
          <li>截止日期后销毁旧合约以防止混乱</li>
        </ul>
      </div>
      <div class="step-action"><div class="action-num">⚠️</div><div>做好的 V2 可以让死亡项目重生。做差了会摧毁所有剩余的信任。彻底规划。</div></div>
    `,
  },
  {
    title: "LP 管理",
    gengarSpeech: "你的流动性池是代币的心跳。管理错误，整件事会在一夜之间死亡。💧",
    content: `
      <h3>LP 基础知识</h3>
      <p>流动性池（LP）决定了人们买卖时你的代币价格有多稳定。LP 太少 = 巨大滑点，容易被操控。</p>
      <div class="highlight-box">
        <strong>LP 健康基准：</strong>
        <div style="margin-top:8px;font-size:11px;line-height:2.2">
          <div>🔴 LP &lt; $1k — 极度薄弱，一条巨鲸就能崩溃它</div>
          <div>🟡 LP $1k–$10k — 早期阶段可以，密切观察</div>
          <div>🟢 LP $10k+ — 健康，抵抗操控</div>
        </div>
      </div>
      <h3>LP 策略</h3>
      <div class="step-action"><div class="action-num">🔒</div><div><strong>锁定你的 LP</strong>——使用 Team.Finance 或 PinkLock。最少 6 个月。公开发布锁定交易记录</div></div>
      <div class="step-action"><div class="action-num">➕</div><div><strong>逐步添加 LP</strong>——使用营销钱包收益逐步增加 LP。表明长期承诺</div></div>
      <div class="step-action"><div class="action-num">📊</div><div><strong>监控 LP 比率</strong>——如果代币价格快速上涨，LP 的 BNB 一侧会缩小。必要时重新平衡</div></div>
      <div class="step-action"><div class="action-num">⚠️</div><div>未经公开宣布和社区投票永远不要移除 LP——悄悄移除 LP = 立即被指控跑路</div></div>
    `,
  },
  {
    title: "销毁活动",
    gengarSpeech: "销毁是免费的营销。它们减少供应、拉升图表，并给社区一个庆祝的理由。🔥",
    content: `
      <h3>为什么销毁有效</h3>
      <p>永久销毁代币减少总供应量，这增加了稀缺性——如果需求保持不变——就会提高价格。但真正的价值在于<strong>活动</strong>本身。</p>
      <div class="highlight-box">
        <strong>销毁活动类型：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li><strong>里程碑销毁</strong>——达到 1k、2k、5k 持有者时销毁 X%...</li>
          <li><strong>定期销毁</strong>——每周或每月，建立社区期待的仪式</li>
          <li><strong>社区投票销毁</strong>——持有者投票决定比例和日期。最大参与度</li>
          <li><strong>突袭销毁</strong>——未公告，在下跌后进行。震撼效果</li>
        </ul>
      </div>
      <h3>如何执行</h3>
      <div class="step-action"><div class="action-num">🔥</div><div>将代币发送到 <code style="font-size:10px">0x000...dead</code>——BNB Chain 上的标准销毁地址</div></div>
      <div class="step-action"><div class="action-num">📢</div><div>立即发布交易哈希——链上证明不可商量</div></div>
      <div class="step-action"><div class="action-num">📊</div><div>在你的 Dexscreener 资料和社交媒体上更新新的总供应量</div></div>
    `,
  },
  {
    title: "开发者钱包透明度",
    gengarSpeech: "失去社区最快的方式是在没有警告的情况下转移开发者钱包资金。透明度是你的盔甲。🛡️",
    content: `
      <h3>为什么透明度重要</h3>
      <p>在加密领域，每次开发者钱包操作都在链上可见。持有者会注意到。问题是他们是从你这里得知——还是从一个在聊天室指控你的可疑巨鲸那里得知。</p>
      <div class="highlight-box">
        <strong>开发者钱包最佳实践：</strong>
        <ul style="margin-top:8px;padding-left:16px;line-height:2">
          <li>公开发布你的开发者钱包地址，并在 BSCScan 上保持标注</li>
          <li>未经预先公告永远不要转移大额资金</li>
          <li>在发生当天解释每笔重大出账交易</li>
          <li>保持一个公开的"国库日志"——每月更新的置顶 Telegram 帖子</li>
        </ul>
      </div>
      <div class="step-action"><div class="action-num">🔍</div><div>设置 BSCScan 钱包提醒并分享——"你可以在这里追踪我的每一步操作：[链接]"</div></div>
      <div class="step-action"><div class="action-num">💬</div><div>如果你需要卖出开发者代币，在卖出前宣布——永远不要在之后。"之前" = 透明，"之后" = 危机公关</div></div>
      <div class="step-action"><div class="action-num">🔒</div><div>考虑为你自己的代币设置归属合约——在链上锁定开发者分配是最高形式的信任信号</div></div>
    `,
  },
];

export const STEPS_PHASE8_ZH: Step[] = [
  {
    title: "感谢你",
    gengarSpeech: "你完成了所有内容！👻 我为你感到骄傲。现在去打造下一个大型 meme 币吧——我会一直关注你的！",
    content: `
      <div class="highlight-box" style="text-align:center;padding:20px 16px">
        <p style="font-size:22px;font-weight:800;color:var(--purple-glow);margin-bottom:12px">感谢你使用<br/>Genguru</p>
        <p style="font-size:13px;color:var(--text);line-height:1.7;margin-bottom:16px">
          你已经从零开始，拥有了一个完全发行的代币，配备社区策略、曝光手册和作为开发者成长的技能。<br/><br/>
          这不是小事——大多数人甚至从未开始。
        </p>
        <div class="stat-row"><span>已完成阶段</span><span class="stat-val" style="color:var(--green)">7 / 7 ✓</span></div>
        <div class="stat-row"><span>已完成步骤</span><span class="stat-val" style="color:var(--green)">56 / 56 ✓</span></div>
      </div>
      <h3>接下来</h3>
      <div class="step-action"><div class="action-num">🚀</div><div>每天持续建设你的社区</div></div>
      <div class="step-action"><div class="action-num">💎</div><div>对你的持有者保持透明——信任就是一切</div></div>
      <div class="step-action"><div class="action-num">👻</div><div>随时回来回顾第 1 到第 7 阶段的任何步骤</div></div>
      <div class="highlight-box" style="margin-top:14px;text-align:center">
        <p style="font-size:12px;color:var(--muted)">以 💜 构建于 BNB Chain · 由 Four.meme & Unibase 提供支持</p>
      </div>
    `,
  },
];
