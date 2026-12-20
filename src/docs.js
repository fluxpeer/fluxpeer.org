export const docs = {
  en: {
    quickstart: `
      <h2>Quickstart</h2>
      <ol>
        <li>Install the <code>fluxpeer</code> CLI via the one-line installer, Homebrew, Scoop, or native packages.</li>
        <li>Run your own control plane and relay, or join an existing network.</li>
        <li>Create a network and invite in the admin console or with <code>fluxpeer ctl</code>.</li>
        <li>Join a device with <code>sudo fluxpeer join "fp://join/..."</code>.</li>
        <li>Start the daemon with <code>sudo fluxpeer up</code>.</li>
        <li>Inspect peers with <code>fluxpeer show</code> (or <code>fluxpeer status</code>).</li>
      </ol>
    `,
    install: `
      <h2>Install (v0.9.0-beta.3)</h2>
      <p>fluxpeer ships prebuilt static Linux (musl), macOS, and Windows binaries, plus native <code>.deb</code>, <code>.rpm</code>, <code>.dmg</code>, and Windows installers. Default node configuration lives in <code>/etc/fluxpeer</code>.</p>
      <p><strong>Linux / macOS one-line install:</strong></p>
      <pre><code>curl -fsSL https://raw.githubusercontent.com/fluxpeer/fluxpeer/next/scripts/install.sh | sh</code></pre>
      <p><strong>Windows (PowerShell):</strong></p>
      <pre><code>irm https://raw.githubusercontent.com/fluxpeer/fluxpeer/next/scripts/install.ps1 | iex</code></pre>
      <p><strong>Homebrew (macOS / Linux) &amp; Scoop (Windows):</strong></p>
      <pre><code>brew install fluxpeer/tap/fluxpeer
scoop bucket add fluxpeer https://github.com/fluxpeer/scoop-bucket
scoop install fluxpeer</code></pre>
      <h2>Self-update &amp; uninstall</h2>
      <p>Keep the CLI current or remove it cleanly with built-in commands:</p>
      <pre><code>fluxpeer update --check
fluxpeer update
fluxpeer uninstall</code></pre>
      <h2>Licensing</h2>
      <p>The engine, CLI, OpenWrt package, and SDK are BSD-3-Clause. The mobile and desktop GUI clients are AGPL-3.0.</p>
    `,
    join: `
      <h2>Join a network</h2>
      <p>Use an invite token to enroll this device and write its node configuration:</p>
      <pre><code>sudo fluxpeer join "fp://join/&lt;token&gt;" --out /etc/fluxpeer/node.json</code></pre>
      <p>Enrollment uses proof-of-possession and a per-device token. After the config is written, start the daemon:</p>
      <pre><code>sudo fluxpeer up</code></pre>
    `,
    cli: `
      <h2>CLI reference</h2>
      <p>The unified <code>fluxpeer</code> binary exposes these command groups:</p>
      <ul>
        <li><code>fluxpeer control</code> — control plane server</li>
        <li><code>fluxpeer relay</code> — STUN / TCP / Bond / AnyTLS relay</li>
        <li><code>fluxpeer node run &lt;cfg&gt;</code> — run a single node directly</li>
        <li><code>fluxpeer node keygen</code> — generate a WireGuard keypair</li>
        <li><code>fluxpeer join</code> — enroll a device with an invite token</li>
        <li><code>fluxpeer up</code> — start the local daemon</li>
        <li><code>fluxpeer show</code> / <code>fluxpeer status</code> — inspect active tunnels and peers</li>
        <li><code>fluxpeer update [--check]</code> — self-update against releases.json</li>
        <li><code>fluxpeer uninstall [--purge]</code> — remove service and binary</li>
        <li><code>fluxpeer ctl &lt;network|device|invite|route ...&gt;</code> — administer control plane</li>
      </ul>
    `,
    openwrt: `
      <h2>OpenWrt</h2>
      <p>Install the OpenWrt package with <code>opkg install</code>. Configuration lives in <code>/etc/config/fluxpeer</code>.</p>
      <p>In LuCI, open Network → fluxpeer, paste an invite token to join, select LAN subnets to advertise, and approve routes in admin tooling before remote peers can reach those subnets.</p>
      <p>To make the router an exit node, set the node config with <code>fluxpeer node set-exit on</code>.</p>
    `,
    exit: `
      <h2>Exit node and split tunnel</h2>
      <p>fluxpeer defaults to split tunnel. It routes only <code>allowed_ips</code>, such as LAN subnets you explicitly advertise or approve.</p>
      <p>An exit node is an explicit full-tunnel gateway and is opt-in. fluxpeer never defaults to <code>0.0.0.0/0</code> global routing.</p>
      <p>A kill-switch is available as an optional leak-prevention rule for full-tunnel Linux and router deployments.</p>
    `,
    selfhost: `
      <h2>Self-hosting control and relay</h2>
      <p>One <code>fluxpeer</code> binary can run the control plane and relay. The control plane defaults to local SQLite; set <code>DATABASE_URL</code> to use PostgreSQL.</p>
      <p>Relevant environment variables include <code>FLUXPEER_CONTROL_ADDR</code>, <code>FLUXPEER_RELAY_ADDR</code>, and <code>FLUXPEER_ADMIN_PASSWORD</code>.</p>
      <p>To enforce TLS 1.3 or hybrid post-quantum TLS (<code>X25519MLKEM768</code>) on control-plane links, bind <code>control-server</code> to loopback and terminate TLS at a reverse proxy. See <a href="#/docs/usage/security">Hybrid post-quantum TLS</a> for policy modes and verification.</p>
      <p>Use <code>fluxpeer ctl</code> or the self-hosted Admin console to manage networks, devices, invites, and routes.</p>
    `,
    security: `
      <h2>Scope</h2>
      <p>Fluxpeer supports optional post-quantum hybrid TLS 1.3 using RFC 10024 <code>X25519MLKEM768</code> on two transport hops, configured independently in a versioned network security policy (<code>schema_version = 1</code>, monotonic <code>policy_revision</code>):</p>
      <ul>
        <li><code>control_tls</code> — HTTPS/WSS links between nodes or clients and the control plane.</li>
        <li><code>relay_tls_when_used</code> — AnyTLS transport links between nodes and a relay server when a relay path is used.</li>
      </ul>
      <p>Hybrid key exchange uses <code>rustls</code> with <code>aws-lc-rs</code> behind the opt-in <code>tls-hybrid</code> build feature. Default builds use classical <code>ring</code> so constrained targets such as static musl and OpenWrt remain portable; requesting <code>hybrid-required</code> on a build without <code>tls-hybrid</code> fails closed with <code>provider_unavailable</code>.</p>
      <h2>Policy modes</h2>
      <p>Both <code>control_tls</code> and <code>relay_tls_when_used</code> accept four ordered modes (merging network policy and a device's local floor always takes the stricter rank):</p>
      <ul>
        <li><code>legacy</code> — classical TLS behavior; default for networks without an explicit security policy.</li>
        <li><code>verified-tls13</code> — requires verified TLS 1.3 with certificate chain and hostname checks; disables 0-RTT early data and TLS session resumption so every connection runs a fresh handshake.</li>
        <li><code>hybrid-preferred</code> — prefers verified TLS 1.3 <code>X25519MLKEM768</code>; classical fallback is permitted only under an explicit, unexpired <code>legacy_exceptions</code> entry and is never auto-created on timeouts, errors, or missing capability.</li>
        <li><code>hybrid-required</code> — requires verified TLS 1.3 <code>X25519MLKEM768</code> on every fresh handshake. Both endpoints inspect the negotiated group before sending any application bytes and close non-compliant links immediately (<code>tls_group_mismatch</code>, <code>identity_unverified</code>, or <code>provider_unavailable</code>).</li>
      </ul>
      <h2>Control-plane termination and verification</h2>
      <p><code>control-server</code> serves <code>/api/v1</code> over HTTP on loopback or a private address. Deployments using <code>verified-tls13</code>, <code>hybrid-preferred</code>, or <code>hybrid-required</code> terminate TLS 1.3 at an edge reverse proxy supporting <code>X25519MLKEM768</code> with TLS 1.2 and 0-RTT disabled, preserving <code>If-Match</code>, <code>ETag</code>, <code>Authorization</code>, and WebSocket upgrades.</p>
      <pre><code>openssl s_client -connect control.example.org:443 -servername control.example.org -tls1_3 -groups X25519MLKEM768 &lt;/dev/null</code></pre>
      <p>Confirm the handshake reports <code>Protocol: TLSv1.3</code>, <code>Server Temp Key: X25519MLKEM768</code>, and <code>Verify return code: 0 (ok)</code>.</p>
      <h2>Explicit boundary: peer-to-peer confidentiality</h2>
      <p>End-to-end peer-to-peer hybrid post-quantum confidentiality is <strong>not yet enabled in production</strong>. Peer-to-peer tunnel sessions continue using classical WireGuard-compatible Noise cryptography.</p>
      <p>Control-plane TLS and relay AnyTLS protect only the outer transport hop to the control proxy or relay server; relay-link hybrid TLS does not provide end-to-end post-quantum protection between peers, and relay authentication remains pinned to the relay's Noise X25519 public key. Setting <code>peer_confidentiality</code> to <code>hybrid-required</code> fails closed (<code>blocked</code> / <code>peer_channel_unsupported</code>) and forwards zero unqualified business packets.</p>
    `,
    arch: `
      <h2>Architecture</h2>
      <p>Development documentation is maintained with the source. See the GitHub repositories and README files for current architecture notes.</p>
    `,
    protocol: `
      <h2>Protocol</h2>
      <p>The mesh data plane uses a WireGuard-compatible Noise session for peer-to-peer tunnels. Control-plane HTTPS/WSS links (<code>control_tls</code>) and AnyTLS relay links (<code>relay_tls_when_used</code>) can independently enforce optional TLS 1.3 <code>X25519MLKEM768</code> under versioned security policies; see <a href="#/docs/usage/security">Hybrid post-quantum TLS</a>.</p>
      <p>End-to-end peer-to-peer hybrid confidentiality is not yet enabled in production and fails closed if required. Implementation details live in the engine and node repositories on GitHub.</p>
    `,
    build: `
      <h2>Build from source</h2>
      <p>Use the GitHub repositories linked from the download page. The CLI, OpenWrt packaging, mobile client, and desktop client each have their own source tree.</p>
    `,
    api: `
      <h2>Control API</h2>
      <p>See the control server source and README on GitHub for API details.</p>
    `,
    sdk: `
      <h2>SDK</h2>
      <p>See the SDK source and README in the fluxpeer repository.</p>
    `,
    contrib: `
      <h2>Contributing</h2>
      <p>Use GitHub issues and the source repositories for contributions, bug reports, and security reports.</p>
    `,
  },
  zh: {
    quickstart: `
      <h2>快速开始</h2>
      <ol>
        <li>通过一行安装命令、Homebrew、Scoop 或原生安装包安装 <code>fluxpeer</code> CLI。</li>
        <li>运行自托管 control 与 relay，或接入已有网络。</li>
        <li>在管理后台或 <code>fluxpeer ctl</code> 中创建网络并生成邀请。</li>
        <li>运行 <code>sudo fluxpeer join "fp://join/..."</code> 加入客户端。</li>
        <li>运行 <code>sudo fluxpeer up</code> 启动守护进程。</li>
        <li>运行 <code>fluxpeer show</code>（或 <code>fluxpeer status</code>）查看节点与对端状态。</li>
      </ol>
    `,
    install: `
      <h2>安装（v0.9.0-beta.3）</h2>
      <p>fluxpeer 提供 Linux（musl 静态构建）、macOS、Windows 预编译二进制，以及原生 <code>.deb</code>、<code>.rpm</code>、<code>.dmg</code> 与 Windows 安装器。默认节点配置目录为 <code>/etc/fluxpeer</code>。</p>
      <p><strong>Linux / macOS 一键安装：</strong></p>
      <pre><code>curl -fsSL https://raw.githubusercontent.com/fluxpeer/fluxpeer/next/scripts/install.sh | sh</code></pre>
      <p><strong>Windows（PowerShell）：</strong></p>
      <pre><code>irm https://raw.githubusercontent.com/fluxpeer/fluxpeer/next/scripts/install.ps1 | iex</code></pre>
      <p><strong>Homebrew（macOS / Linux）与 Scoop（Windows）：</strong></p>
      <pre><code>brew install fluxpeer/tap/fluxpeer
scoop bucket add fluxpeer https://github.com/fluxpeer/scoop-bucket
scoop install fluxpeer</code></pre>
      <h2>自更新与卸载</h2>
      <p>内置 CLI 更新与卸载命令，支持完整清理：</p>
      <pre><code>fluxpeer update --check
fluxpeer update
fluxpeer uninstall</code></pre>
      <h2>许可证</h2>
      <p>引擎、CLI、OpenWrt 软件包和 SDK 使用 BSD-3-Clause。移动与桌面 GUI 客户端使用 AGPL-3.0。</p>
    `,
    join: `
      <h2>加入网络</h2>
      <p>使用邀请 token 注册设备并写出节点配置：</p>
      <pre><code>sudo fluxpeer join "fp://join/&lt;token&gt;" --out /etc/fluxpeer/node.json</code></pre>
      <p>注册过程使用 proof-of-possession 与单设备凭证。配置写出后启动守护进程：</p>
      <pre><code>sudo fluxpeer up</code></pre>
    `,
    cli: `
      <h2>CLI 参考</h2>
      <p>统一的 <code>fluxpeer</code> 二进制提供以下命令组：</p>
      <ul>
        <li><code>fluxpeer control</code> — 控制面服务</li>
        <li><code>fluxpeer relay</code> — STUN / TCP / Bond / AnyTLS 中继</li>
        <li><code>fluxpeer node run &lt;cfg&gt;</code> — 直接运行单节点</li>
        <li><code>fluxpeer node keygen</code> — 生成 WireGuard 密钥对</li>
        <li><code>fluxpeer join</code> — 使用邀请令牌入网</li>
        <li><code>fluxpeer up</code> — 启动本地守护进程</li>
        <li><code>fluxpeer show</code> / <code>fluxpeer status</code> — 查看活跃隧道与对端</li>
        <li><code>fluxpeer update [--check]</code> — 基于 releases.json 检查并自更新</li>
        <li><code>fluxpeer uninstall [--purge]</code> — 停止并卸载服务与二进制</li>
        <li><code>fluxpeer ctl &lt;network|device|invite|route ...&gt;</code> — 管理控制面</li>
      </ul>
    `,
    openwrt: `
      <h2>OpenWrt</h2>
      <p>使用 <code>opkg install</code> 安装 OpenWrt 软件包。配置位于 <code>/etc/config/fluxpeer</code>。</p>
      <p>在 LuCI 的 Network → fluxpeer 中粘贴 invite token 入网，选择要播发的 LAN 子网；admin 审批路由后，远端 peer 才能访问这些子网。</p>
      <p>要把路由器作为出口节点，使用 <code>fluxpeer node set-exit on</code> 写入节点配置。</p>
    `,
    exit: `
      <h2>出口节点与分流</h2>
      <p>fluxpeer 默认是 split tunnel，只路由 <code>allowed_ips</code>，例如你显式播发或审批的 LAN 网段。</p>
      <p>exit-node 是显式的 full-tunnel 出口，需要主动开启。fluxpeer 绝不默认 <code>0.0.0.0/0</code> 全局路由。</p>
      <p>kill-switch 可作为全隧道 Linux 与路由器场景的可选防泄漏规则。</p>
    `,
    selfhost: `
      <h2>自托管控制面与中继</h2>
      <p>一个 <code>fluxpeer</code> 二进制即可运行控制面和中继。控制面默认使用本地 SQLite；设置 <code>DATABASE_URL</code> 可切换 PostgreSQL。</p>
      <p>相关环境变量包括 <code>FLUXPEER_CONTROL_ADDR</code>、<code>FLUXPEER_RELAY_ADDR</code>、<code>FLUXPEER_ADMIN_PASSWORD</code>。</p>
      <p>若要在控制面链路强制启用 TLS 1.3 或后量子混合 TLS（<code>X25519MLKEM768</code>），请将 <code>control-server</code> 绑定到回环地址并在前置反向代理处终止 TLS。策略模式与验证方法见<a href="#/docs/usage/security">后量子混合 TLS</a>。</p>
      <p>使用 <code>fluxpeer ctl</code> 或自托管管理后台管理网络、设备、邀请和路由。</p>
    `,
    security: `
      <h2>适用范围</h2>
      <p>Fluxpeer 支持通过版本化网络安全策略（<code>schema_version = 1</code>、单调递增的 <code>policy_revision</code>）在两条传输跳上独立启用基于 RFC 10024 <code>X25519MLKEM768</code> 的可选后量子混合 TLS 1.3：</p>
      <ul>
        <li><code>control_tls</code> — 节点/客户端与控制面之间的 HTTPS/WSS 链路。</li>
        <li><code>relay_tls_when_used</code> — 使用中继路径时，节点与中继服务器之间的 AnyTLS 链路。</li>
      </ul>
      <p>混合密钥交换通过可选构建特性 <code>tls-hybrid</code>（<code>rustls</code> + <code>aws-lc-rs</code>）启用；默认构建使用经典 <code>ring</code>，以保持静态 musl 与 OpenWrt 等受限目标的可移植性。在未编译 <code>tls-hybrid</code> 的构建上要求 <code>hybrid-required</code> 时，会直接 fail-closed 报错 <code>provider_unavailable</code>，不会静默降级。</p>
      <h2>策略模式</h2>
      <p><code>control_tls</code> 与 <code>relay_tls_when_used</code> 均支持以下四种由宽到严的模式（网络策略与设备本地下限合并时始终取更严格级别）：</p>
      <ul>
        <li><code>legacy</code> — 经典 TLS 行为；未显式配置安全策略的网络默认采用此模式。</li>
        <li><code>verified-tls13</code> — 要求经证书链与主机名校验的 TLS 1.3；禁用 0-RTT early data 与 TLS 会话恢复，确保每次连接均执行完整新握手。</li>
        <li><code>hybrid-preferred</code> — 优先协商经校验的 TLS 1.3 <code>X25519MLKEM768</code>；仅在存在显式、未过期的 <code>legacy_exceptions</code> 条目时允许经典回退，超时、错误或能力缺失均不会自动生成例外。</li>
        <li><code>hybrid-required</code> — 每次新握手必须协商经校验的 TLS 1.3 <code>X25519MLKEM768</code>。双方在发送任何业务字节前检查协商结果，不合规连接立即关闭（<code>tls_group_mismatch</code>、<code>identity_unverified</code> 或 <code>provider_unavailable</code>）。</li>
      </ul>
      <h2>控制面 TLS 终止与验证</h2>
      <p><code>control-server</code> 在回环或内网地址上通过 HTTP 提供 <code>/api/v1</code>。启用 <code>verified-tls13</code>、<code>hybrid-preferred</code> 或 <code>hybrid-required</code> 的部署应在前置边缘反向代理处终止 TLS 1.3（启用 <code>X25519MLKEM768</code>，禁用 TLS 1.2 与 0-RTT），并保留 <code>If-Match</code>、<code>ETag</code>、<code>Authorization</code> 与 WebSocket 升级头。</p>
      <pre><code>openssl s_client -connect control.example.org:443 -servername control.example.org -tls1_3 -groups X25519MLKEM768 &lt;/dev/null</code></pre>
      <p>确认握手输出包含 <code>Protocol: TLSv1.3</code>、<code>Server Temp Key: X25519MLKEM768</code> 及 <code>Verify return code: 0 (ok)</code>。</p>
      <h2>明确边界：节点间端到端保密性</h2>
      <p>端到端节点间后量子混合保密性<strong>尚未在生产环境启用</strong>。节点间隧道会话继续使用兼容 WireGuard 的经典 Noise 加密。</p>
      <p>控制面 TLS 与中继 AnyTLS 仅保护节点到控制面代理或中继服务器的外层传输跳；中继链路混合 TLS 不构成节点间端到端后量子保护，中继身份认证也仍固定绑定至中继的 Noise X25519 公钥。将 <code>peer_confidentiality</code> 设为 <code>hybrid-required</code> 时会按 fail-closed 阻断（<code>blocked</code> / <code>peer_channel_unsupported</code>），转发 0 个不合规业务数据包。</p>
    `,
    arch: `
      <h2>架构</h2>
      <p>开发文档随源码维护。请查看 GitHub 仓库和 README 获取当前架构说明。</p>
    `,
    protocol: `
      <h2>协议</h2>
      <p>网状数据面使用兼容 WireGuard 的 Noise 会话建立节点间隧道。控制面 HTTPS/WSS 链路（<code>control_tls</code>）与 AnyTLS 中继链路（<code>relay_tls_when_used</code>）可通过版本化安全策略独立启用可选的 TLS 1.3 <code>X25519MLKEM768</code>，详见<a href="#/docs/usage/security">后量子混合 TLS</a>。</p>
      <p>端到端节点间后量子混合保密性尚未在生产环境启用，若强制要求会按 fail-closed 阻断。具体实现细节见 GitHub 上的 engine 与 node 源码。</p>
    `,
    build: `
      <h2>从源码构建</h2>
      <p>请使用下载页链接到的 GitHub 仓库。CLI、OpenWrt 打包、移动客户端、桌面客户端分别有自己的源码树。</p>
    `,
    api: `
      <h2>控制 API</h2>
      <p>控制 API 细节请查看 GitHub 上的 control server 源码和 README。</p>
    `,
    sdk: `
      <h2>SDK</h2>
      <p>SDK 请查看 fluxpeer 仓库里的 SDK 源码和 README。</p>
    `,
    contrib: `
      <h2>贡献指南</h2>
      <p>贡献、问题反馈和安全报告请使用 GitHub issues 与源码仓库。</p>
    `,
  },
}
