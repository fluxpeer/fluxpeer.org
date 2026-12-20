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
      <p>For TLS 1.3 and hybrid post-quantum TLS (<code>X25519MLKEM768</code>), configure native control TLS via <code>FLUXPEER_CONTROL_TLS_CERT</code> / <code>FLUXPEER_CONTROL_TLS_KEY</code> / <code>FLUXPEER_CONTROL_TLS_MODE</code> (or an external TLS 1.3 terminator) and relay AnyTLS via <code>FLUXPEER_RELAY_TLS_*</code>. See <a href="#/docs/usage/security">Post-quantum security</a> for full policy and verification details.</p>
      <p>Use <code>fluxpeer ctl</code> or the self-hosted Admin console to manage networks, devices, invites, and routes.</p>
    `,
    security: `
      <h2>Architecture &amp; standard primitives</h2>
      <p>Fluxpeer provides end-to-end post-quantum security across control-plane links, relay hops, peer-to-peer tunnels, and device authentication using vetted standard primitives (<code>rustls</code> + <code>aws-lc-rs</code>, RFC 10024 <code>X25519MLKEM768</code>, RFC 8446 §7.5 key export, and NIST FIPS 204 <code>ML-DSA-65</code>) with zero custom cryptography. <strong>Fluxpeer does not claim FIPS 140 module certification.</strong></p>
      <p>Default server, desktop, and CLI builds enable both <code>tls-hybrid</code> (<code>X25519MLKEM768</code>) and <code>pq-auth</code> (<code>ML-DSA-65</code>). Builds compiled with <code>--no-default-features</code> retain classical <code>ring</code> support for constrained targets and fail closed (<code>ProviderUnavailable</code>) whenever hybrid TLS or post-quantum authentication is required.</p>
      <h2>Four independent policy dimensions</h2>
      <p>Each network carries a versioned security policy (<code>schema_version = 1</code>, monotonic <code>policy_revision</code> with <code>ETag</code> / <code>If-Match</code> optimistic concurrency) covering four independent dimensions; nodes merge network policy with any local security floor by taking the stricter rank per dimension:</p>
      <ul>
        <li><code>control_tls</code> (<code>legacy</code>, <code>verified-tls13</code>, <code>hybrid-preferred</code>, <code>hybrid-required</code>) — protects control-plane HTTPS/WSS links (native TLS or an external TLS 1.3 proxy). Strict modes enforce certificate/hostname verification and disable 0-RTT and session resumption.</li>
        <li><code>relay_tls_when_used</code> (<code>legacy</code>, <code>verified-tls13</code>, <code>hybrid-preferred</code>, <code>hybrid-required</code>) — protects AnyTLS relay links when a relay path is used, with 0-RTT and session resumption disabled in strict modes.</li>
        <li><code>peer_confidentiality</code> (<code>legacy</code>, <code>hybrid-preferred</code>, <code>hybrid-required</code>) — controls end-to-end peer tunnel hybrid key establishment and Noise IKpsk2 PSK injection. Under <code>hybrid-preferred</code>, explicit time-bounded <code>legacy_exceptions</code> are supported and never auto-minted; exceptions are rejected under <code>hybrid-required</code>.</li>
        <li><code>peer_authentication</code> (<code>authenticated-classical</code>, <code>pq-required</code>) — enforces verified NIST FIPS 204 <code>ML-DSA-65</code> enrollment proof-of-possession and mutual peer attestation under <code>pq-required</code>.</li>
      </ul>
      <h2>End-to-end peer hybrid carrier</h2>
      <p>Peers establish hybrid tunnel confidentiality directly between each other using <code>e2e-tls13-x25519mlkem768-exporter-v1</code>—either over direct TCP or tunneled blindly through <code>relay-server</code> via opaque <code>FPQ1</code> frames (the relay forwards opaque ciphertext only and never terminates peer TLS).</p>
      <p>Both sides enforce mutual TLS 1.3 authentication with ephemeral self-signed X.509 certificates (no external CA required), exchange signed attestations binding <code>(tls_spki_sha256, x25519_pubkey, device_id, generation)</code> with static-DH MAC and <code>ML-DSA-65</code> signatures, export an identical 32-byte key via RFC 8446 §7.5 <code>export_keying_material</code>, and inject it into the WireGuard-compatible Noise IKpsk2 session with bounded TTL rekeying. All data-plane transports (UDP direct, TCP direct, and Relay) inherit this end-to-end hybrid confidentiality.</p>
      <h2>ML-DSA-65 device identity &amp; fail-closed enforcement</h2>
      <p>Each device holds a NIST FIPS 204 <code>ML-DSA-65</code> keypair alongside its Curve25519 key (32-byte seed stored with mode <code>0600</code> and zeroized in memory). Enrollment verifies an <code>ML-DSA-65</code> proof-of-possession signature and distributes the 1952-byte <code>pq_public_key</code> to peers for mutual attestation.</p>
      <p>Any classical-only downgrade under <code>hybrid-required</code>, 1-bit tampered relay-tunneled handshake, missing or invalid <code>ML-DSA-65</code> signature under <code>pq-required</code>, or expired key material aborts admission with zero protected business bytes sent.</p>
      <h2>Runtime configuration &amp; verification</h2>
      <p>Enable native hybrid control TLS with <code>FLUXPEER_CONTROL_TLS_CERT</code>, <code>FLUXPEER_CONTROL_TLS_KEY</code>, and <code>FLUXPEER_CONTROL_TLS_MODE</code> (or terminate TLS 1.3 <code>X25519MLKEM768</code> at an external reverse proxy with TLS 1.2 and 0-RTT disabled), and relay AnyTLS with <code>FLUXPEER_RELAY_ANYTLS_ADDR</code> and <code>FLUXPEER_RELAY_TLS_*</code>. Verify an HTTPS control endpoint independently:</p>
      <pre><code>openssl s_client -connect control.example.org:443 -servername control.example.org -tls1_3 -groups X25519MLKEM768 &lt;/dev/null</code></pre>
      <p>Confirm <code>Protocol: TLSv1.3</code>, <code>Server Temp Key: X25519MLKEM768</code>, and <code>Verify return code: 0 (ok)</code>. Control TLS, relay TLS, peer confidentiality, and peer authentication remain tracked and reported independently.</p>
    `,
    arch: `
      <h2>Architecture</h2>
      <p>Development documentation is maintained with the source. See the GitHub repositories and README files for current architecture notes.</p>
    `,
    protocol: `
      <h2>Protocol</h2>
      <p>The mesh data plane uses a WireGuard-compatible Noise IKpsk2 session across UDP direct, TCP direct, and Relay transports. Under versioned network security policies, peers can establish end-to-end hybrid confidentiality via a mutual TLS 1.3 <code>X25519MLKEM768</code> carrier (over direct TCP or blind opaque <code>FPQ1</code> relay tunnels) with RFC 8446 §7.5 key export into Noise, paired with NIST FIPS 204 <code>ML-DSA-65</code> device authentication and TLS 1.3 <code>X25519MLKEM768</code> on control and relay links.</p>
      <p>See <a href="#/docs/usage/security">Post-quantum security</a> for policy modes and verification (no FIPS 140 module certification is claimed). Implementation details live in the engine and node repositories on GitHub.</p>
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
      <p>如需在控制面与中继链路启用 TLS 1.3 及后量子混合 TLS（<code>X25519MLKEM768</code>），可通过 <code>FLUXPEER_CONTROL_TLS_CERT</code> / <code>FLUXPEER_CONTROL_TLS_KEY</code> / <code>FLUXPEER_CONTROL_TLS_MODE</code> 启用原生控制面 TLS（或使用前置 TLS 1.3 反向代理），并通过 <code>FLUXPEER_RELAY_TLS_*</code> 配置中继 AnyTLS。完整策略与验证见<a href="#/docs/usage/security">后量子安全</a>。</p>
      <p>使用 <code>fluxpeer ctl</code> 或自托管管理后台管理网络、设备、邀请和路由。</p>
    `,
    security: `
      <h2>安全架构与标准原语</h2>
      <p>Fluxpeer 基于经过验证的标准密码原语（<code>rustls</code> + <code>aws-lc-rs</code>、RFC 10024 <code>X25519MLKEM768</code>、RFC 8446 §7.5 密钥导出与 NIST FIPS 204 <code>ML-DSA-65</code>），在控制面链路、中继跳、节点间端到端隧道与设备身份认证四个层面提供后量子保护，零自创密码学。<strong>Fluxpeer 不宣称 FIPS 140 模块认证。</strong></p>
      <p>默认服务器、桌面端与 CLI 构建均已启用 <code>tls-hybrid</code>（<code>X25519MLKEM768</code>）与 <code>pq-auth</code>（<code>ML-DSA-65</code>）。使用 <code>--no-default-features</code> 编译的构建保留经典 <code>ring</code> 以兼容受限平台，并在要求混合 TLS 或后量子认证时按 fail-closed 报错 <code>ProviderUnavailable</code>。</p>
      <h2>四个独立策略维度</h2>
      <p>每个网络携带版本化安全策略（<code>schema_version = 1</code>、配合 <code>ETag</code> / <code>If-Match</code> 乐观并发控制的单调递增 <code>policy_revision</code>），按四个独立维度管理；节点将网络策略与本地安全下限合并时，每个维度始终取更严格级别：</p>
      <ul>
        <li><code>control_tls</code>（<code>legacy</code>、<code>verified-tls13</code>、<code>hybrid-preferred</code>、<code>hybrid-required</code>）— 保护控制面 HTTPS/WSS 链路（原生 TLS 或前置 TLS 1.3 反代）。严格模式强制证书与主机名校验，并禁用 0-RTT 与会话恢复。</li>
        <li><code>relay_tls_when_used</code>（<code>legacy</code>、<code>verified-tls13</code>、<code>hybrid-preferred</code>、<code>hybrid-required</code>）— 使用中继路径时保护 AnyTLS 中继链路，严格模式同样禁用 0-RTT 与会话恢复。</li>
        <li><code>peer_confidentiality</code>（<code>legacy</code>、<code>hybrid-preferred</code>、<code>hybrid-required</code>）— 控制节点间端到端混合密钥协商与 Noise IKpsk2 PSK 注入。<code>hybrid-preferred</code> 下支持显式、有时限的 <code>legacy_exceptions</code> 且绝不自动签发；<code>hybrid-required</code> 下拒绝任何例外。</li>
        <li><code>peer_authentication</code>（<code>authenticated-classical</code>、<code>pq-required</code>）— 在 <code>pq-required</code> 下强制校验 NIST FIPS 204 <code>ML-DSA-65</code> 入网所有权证明与节点间双向鉴证。</li>
      </ul>
      <h2>节点间端到端混合载体</h2>
      <p>节点之间直接通过 <code>e2e-tls13-x25519mlkem768-exporter-v1</code> 建立端到端混合保密——既可经直连 TCP 运行，也可经 <code>relay-server</code> 通过不透明 <code>FPQ1</code> 帧盲转发（中继只转发密文，绝不终止对端 TLS）。</p>
      <p>双方使用临时自签 X.509 证书完成双向 TLS 1.3 握手（无需外部 CA），在隧道内交换绑定 <code>(tls_spki_sha256, x25519_pubkey, device_id, generation)</code> 的静态 DH MAC 与 <code>ML-DSA-65</code> 签名鉴证，随后按 RFC 8446 §7.5 <code>export_keying_material</code> 导出一致的 32 字节密钥并注入兼容 WireGuard 的 Noise IKpsk2 会话（具备有限 TTL 轮换）。所有数据面传输（UDP 直连、TCP 直连与中继）均继承该端到端混合保密性。</p>
      <h2>ML-DSA-65 设备身份与 Fail-Closed 强约束</h2>
      <p>每台设备在 Curve25519 密钥之外持有 NIST FIPS 204 <code>ML-DSA-65</code> 密钥对（32 字节种子以 <code>0600</code> 权限落盘并在内存中清零）。入网过程校验 <code>ML-DSA-65</code> 所有权证明，由控制面分发 1952 字节 <code>pq_public_key</code> 用于对端双向鉴证。</p>
      <p>在 <code>hybrid-required</code> 下遇到仅经典降级、中继盲转发握手被篡改 1 比特、<code>pq-required</code> 下缺失或无效 <code>ML-DSA-65</code> 签名，或密钥材料过期时，准入检查立即中止，零业务字节发送。</p>
      <h2>运行配置与验证</h2>
      <p>可通过 <code>FLUXPEER_CONTROL_TLS_CERT</code>、<code>FLUXPEER_CONTROL_TLS_KEY</code> 与 <code>FLUXPEER_CONTROL_TLS_MODE</code> 启用原生控制面混合 TLS（或在前置边缘反代终止支持 <code>X25519MLKEM768</code> 的 TLS 1.3 并禁用 TLS 1.2 与 0-RTT），并通过 <code>FLUXPEER_RELAY_ANYTLS_ADDR</code> 与 <code>FLUXPEER_RELAY_TLS_*</code> 启用中继混合 AnyTLS。独立校验控制面 HTTPS 端点：</p>
      <pre><code>openssl s_client -connect control.example.org:443 -servername control.example.org -tls1_3 -groups X25519MLKEM768 &lt;/dev/null</code></pre>
      <p>确认输出包含 <code>Protocol: TLSv1.3</code>、<code>Server Temp Key: X25519MLKEM768</code> 与 <code>Verify return code: 0 (ok)</code>。控制面 TLS、中继 TLS、节点间保密性与节点认证始终独立追踪并分别上报。</p>
    `,
    arch: `
      <h2>架构</h2>
      <p>开发文档随源码维护。请查看 GitHub 仓库和 README 获取当前架构说明。</p>
    `,
    protocol: `
      <h2>协议</h2>
      <p>网状数据面在 UDP 直连、TCP 直连与中继传输上运行兼容 WireGuard 的 Noise IKpsk2 会话。在版本化网络安全策略下，节点可通过双向 TLS 1.3 <code>X25519MLKEM768</code> 载体（经直连 TCP 或中继不透明 <code>FPQ1</code> 帧盲转发）结合 RFC 8446 §7.5 密钥导出注入 Noise 获得端到端混合保密，配合 NIST FIPS 204 <code>ML-DSA-65</code> 设备认证以及控制面/中继 TLS 1.3 <code>X25519MLKEM768</code>。</p>
      <p>策略模式与验证方式见<a href="#/docs/usage/security">后量子安全</a>（不宣称 FIPS 140 模块认证）。具体实现细节见 GitHub 上的 engine 与 node 源码。</p>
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
