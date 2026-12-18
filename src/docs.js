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
      <p>Use <code>fluxpeer ctl</code> or the self-hosted Admin console to manage networks, devices, invites, and routes.</p>
    `,
    arch: `
      <h2>Architecture</h2>
      <p>Development documentation is maintained with the source. See the GitHub repositories and README files for current architecture notes.</p>
    `,
    protocol: `
      <h2>Protocol</h2>
      <p>Protocol implementation details live in the open source repositories. Start with the engine and node source on GitHub.</p>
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
      <p>使用 <code>fluxpeer ctl</code> 或自托管管理后台管理网络、设备、邀请和路由。</p>
    `,
    arch: `
      <h2>架构</h2>
      <p>开发文档随源码维护。请查看 GitHub 仓库和 README 获取当前架构说明。</p>
    `,
    protocol: `
      <h2>协议</h2>
      <p>协议实现细节在开源仓库中。可从 GitHub 上的 engine 与 node 源码开始阅读。</p>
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
