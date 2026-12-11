# cindy — dossier de investigación

- **Repo**: https://github.com/makecindy/cindy
- **Web oficial**: https://cindy.app
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 11166 · **Forks**: 1494
- **Último push**: 2026-12-10T23:40:57Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 60/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Agente y equipo de compañeros open source multiplataforma (macOS, Windows, Linux, iOS y Android) con escritorio remoto desde móvil, hosts en la nube, Lead/Workers colaborativos en grupo, memoria sincronizada, automatizaciones por evento/horario y motor de plugins.

> Agente de escritorio y móvil.

## Nota de verificación

Revisión v0.1.141–v0.1.144 y README actual: compañeros con rol y grupos @mención, Lead/Workers con auto-recuperación, memoria, automatizaciones por PR/horario, hosts cloud/Linux y escritorio remoto móvil. Aprobaciones granulares de acciones irreversibles sigue en falso.

## Release revisada

- **Tag**: [v0.1.173-beta](https://github.com/makecindy/cindy/releases/tag/v0.1.173-beta)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v0.1.145–v0.1.173-beta (28 releases): vista de orquestación de equipos, memoria a nivel de cuenta con recibos editables y confirmación antes de escritura de invitados, bots IM (Feishu/Lark/Discord/Telegram) y Cloud Cindy con rutinas, voz en tiempo real + CarPlay, pools de cuentas OpenAI/enrutamiento inteligente y escritorio Linux completo.

**Impacto en la ficha**: Sube a 82.05 S (+6.15) y completa ADN 100/100 (8/8): activa Aprobaciones (Confianza 60→80), Producto 68→75, Memoria 82→88, Equipo 82→88, Capacidad 78→82, Autonomía 74→78 y Rutinas 82→86.

> Desktop release 0.1.173 更新说明 🤖 团队编排登场 新增团队编排视图，可以批量创建成员、开启协同或追加成员，并直接看到创建结果；使用共享供应商的 Worker 在重启后会自动续跑，中断详情里也会保留 Lead 的归档来源。 @fmfsaisai 🧩 插件交互视图跨端可用 插件交互视图代码包现在可以在远程电脑和手机上打开；决策模型支持远程与共享供应商，并提供统一的模型选择器。插件页的图标白屏、进页卡顿和行高错位已修复，实例停止后不再出现过期确认。 @MagicLizi @Shelly-lu-lab @dashhuang @fmfsaisai @xuzini-xzn 📱 移动端更顺手 宽屏 iPhone 的任务栏抽屉更流畅，滑动手势和返回栈恢复正常；离线伙伴换电脑、草稿重连和行内引用不再丢失或错乱。安卓横屏远程桌面的滚轮不再被遮挡，PDF 预览、附件上传和安装包体积也一并优化。 @dashhuang @elfcv @fmfsaisai @xuzini-xzn 💳 智能路由与用量更准确 智能路由遇到受阻或额度耗尽的来源会自动换走，有 credits 的账号不再置灰；来源行显示使用它的任务，关闭来源后对话下一条消息即换源。DeepSeek 余额、Codex 子代理费用和生图地址已修正。 @dashhuang @fmfsaisai @xuzini-xzn 🔄 跨电脑、Host 与审阅更可靠 附件上传在跨境网络变慢时会自动切到加速线路；同账号未开 Agent-Net 的电脑也能看到已接收的供应商分享。Host 模式支持任务标题与输入建议，本机审阅可以独占运

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v0.1.144` · **Nuevas versiones revisadas**: 31

- [`v0.1.172-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.172-beta) (2026-12-10, pre-release) — fix(mobile): fix Kotlin return type mismatch in CindyAgentActivityMod…
- [`v0.1.170-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.170-beta) (2026-12-08, pre-release) — feat(memory): 账号级记忆、项目按仓库归并、索引上限、记忆页与访客确认 将原有记忆改造分支变基至最新 main，并修复法语术语表检查（en cours d'exécution）。 账号级记忆（user:account）与项目记忆按 Git 仓库主工作树归并，一次性对话仅读写账号级并自动并入旧记忆 MEMORY.md 索引软上限 4KB / 硬上限 12KB、新建时带回 savedRecently、明确记忆不代替机制 桌面记忆页、保存回执、跨项目整理...
- [`v0.1.168-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.168-beta) (2026-12-08, pre-release) — Assisted-by: Cindy ( https://cindy.app ) Signed-off-by: xuzini-xzn xuzini@xd.com
- [`v0.1.173-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.173-beta) (2026-12-10, pre-release) — Desktop release 0.1.173 ## 更新说明 ### 🤖 团队编排登场 新增团队编排视图，可以批量创建成员、开启协同或追加成员，并直接看到创建结果；使用共享供应商的 Worker 在重启后会自动续跑，中断详情里也会保留 Lead 的归档来源。 @fmfsaisai ### 🧩 插件交互视图跨端可用 插件交互视图代码包现在可以在远程电脑和手机上打开；决策模型支持远程与共享供应商，并提供统一的模型选择器。插件页的图标白屏、进页卡顿和行高错位已...
- [`v0.1.172`](https://github.com/makecindy/cindy/releases/tag/v0.1.172) (2026-12-10) — Desktop release 0.1.172 ## 更新说明 ### 📱 移动端更好用 Android 16 新增锁屏与状态栏实时更新，任务进度在后台也能同步；弱网首连不再误判离线，新建任务时设备上线会立即出现。登录首屏可直接扫码，中文输入中的引用和失败创建的取消页也不再丢失。 @dashhuang @xdanger @xuzini-xzn ### 🧠 记忆回执可查看和编辑 对话里「读取了 N 条记忆」「已记住」的回执现在可以点开，查看完整内容并直接修改...
- [`v0.1.171-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.171-beta) (2026-12-09, pre-release) — Desktop release 0.1.171 ## 更新说明 ### 🖥️ 电脑组与共享任务更顺畅 任务可以按电脑组分配，失败时一键换到组内另一台电脑继续，切走设备后会清掉旧分组绑定；共享任务最多可邀请 10 位访客，跨电脑续传、草稿图片和未缓存贴图在撤权或断网后也能正确送达，多台设备同时重试不会误清新一轮错误。 @AndrewYuan-XD @MagicLizi @dashhuang @fmfsaisai @xdanger @xuzini-xzn ###...
- [`v0.1.170`](https://github.com/makecindy/cindy/releases/tag/v0.1.170) (2026-12-09) — Desktop release 0.1.170 ## 更新说明 ### 🧠 记忆改为账号级 记忆改为账号级，并按项目所属仓库自动归并；新增记忆页，可查看和整理最近保存的内容，访客轮次写入记忆前会先征求你的确认。 @dashhuang ### 🖥️ 跨电脑协作更顺畅 跨电脑任务改为本机直接校验授权，收不到回复时提示一键授权；草稿、图片和附件可跨设备同步，桌面远控断网也能先写后发、重连按序补发；手机弱网重进时消息不再漏推、顺序恢复正确，本机凭据异常时可备份重置...
- [`v0.1.169-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.169-beta) (2026-12-08, pre-release) — Desktop release 0.1.169 ## 更新说明 ### 🎙️ 语音输入更顺手 桌面端实时语音通话更流畅，静音时也能保持连接；iOS 26 及以上可在输入框按住说话，松手即发送。 @MagicLizi @dashhuang @fmfsaisai ### 🧠 上下文与模型更清楚 上下文容量环可展开查看占用明细，模型设置会显示连接实际生效的上下文上限与 Fast 支持，ACP 任务也会显示参考估值；展开选模菜单时不再误点到相邻模型。 @Andre...
- [`v0.1.168`](https://github.com/makecindy/cindy/releases/tag/v0.1.168) (2026-12-08) — Desktop release 0.1.168 ## 更新说明 ### 🖥️ 另一台电脑上的操作更完整 客户端模式下，远端 Codex 的安装、GitHub PR 与 GitLab MR 读取、SkillHub 技能管理和伙伴资料读写都改由那台电脑完成；远程主机重启后也能重新准备 Codex，模型供应商页和「配置模型」入口也统一到任务所在电脑。 @dashhuang @fmfsaisai @xdanger ### 🤝 跨电脑协同更顺 跨电脑 Worker...
- [`v0.1.167-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.167-beta) (2026-12-07, pre-release) — Desktop release 0.1.167 ## 更新说明 ### 🤖 模型与供应商更顺手 Copilot 支持企业版 GitHub 登录，离线预设新增 MiniMax M4；修复 Grok 读图后反复失败、Copilot 工具调用报错、Antigravity 验证链接打不开等问题。 @FicoHub @Yunkou @dashhuang @huahua-creator @xuzini-xzn ### 💳 退款与用量更清楚 订单记录里可直接申请退款并查...
- [`v0.1.166`](https://github.com/makecindy/cindy/releases/tag/v0.1.166) (2026-12-07) — Desktop release 0.1.166 ## 更新说明 ### 🔗 设备互联连接更稳 修复设备互联偶发卡住的问题：连接在等待确认或长时间无响应时会自动有限次重连恢复，连接过程中的短暂断开也不再让历史消息发不出，无需重启客户端。 @AndrewYuan-XD @FicoHub ## PRs [#15099](https://github.com/makecindy/cindy/pull/15099) [#15138](https://github.co...
- [`v0.1.165-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.165-beta) (2026-12-07, pre-release) — Desktop release 0.1.165 ## 更新说明 ### 💳 套餐与额度更清楚 额度面板新增百度千帆个人版和 GitHub Copilot 余量，Windows 托盘面板与 macOS 对齐；额度浮卡会标出智能路由来源、回退提示和多供应商消耗拆分，短时额度耗尽时只显示恢复水位与倒计时。 @MagicLizi @dashhuang @xuzini-xzn ### 🤖 模型与智能路由更顺 「自定义路由 / 合并的供应商」统一改名为「智能模型 /...
- [`v0.1.164-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.164-beta) (2026-12-06, pre-release) — Desktop release 0.1.164 ## 更新说明 ### 💳 套餐与余量一目了然 模型选择器里可直接查看 GLM、Command Code 与百炼 Coding Plan 的剩余配额，菜单栏的余量面板加回「所有模型」页签；用量表新增缓存命中率与综合单价，多账号下的余量估算也更准确。 @dashhuang @fmfsaisai @xuzini-xzn ### 🧠 模型与智能路由更省心 已归档任务可换模型，失败时会说明真实原因；智能路由在插件任务...
- [`v0.1.163-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.163-beta) (2026-12-06, pre-release) — Desktop release 0.1.163 ## 更新说明 ### 🎙️ 实时语音更稳、更聪明 实时语音支持推荐档位与自定义模型选择，后台事件和断线重连会实时同步回当前对话；语音审批摘要不再把直连工具参数发送给外部语音服务。 @dashhuang @fmfsaisai @xdanger ### 💳 套餐与余量一目了然 各端余量按订阅容量加权统一显示，「快过期」改为「尽情用」；新增小米 MiMo、百炼 Token Plan 用量与恢复时间，阶跃星辰显示到...
- [`v0.1.162-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.162-beta) (2026-12-05, pre-release) — Desktop release 0.1.162 ## 更新说明 ### 🎙️ 语音朗读与通话更完善 手机和桌面的任务历史回复支持按需朗读，只朗读可见正文，并与听写协调；实时语音通话会在握手中传递所选通话语言。语音输入设置页也统一了 Cindy 默认与自定义分组选择。 @FicoHub @dashhuang @fmfsaisai ### 🖥️ 电脑操控与远程连接更顺 电脑操控驱动可在后台自动更新，镜像经三平台安装测试后放行；批量动作遇到无法确认的步骤会继续执...
- [`v0.1.161-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.161-beta) (2026-12-05, pre-release) — Desktop release 0.1.161 ## 更新说明 ### 🎙️ 语音对话全面开放 实时语音与语音合成对话扩展到桌面和手机的普通任务，语音设置统一到一处；通话能识别配额不足与异常断连，手机悬浮条可拖动收起，Linux 也开放了说话人过滤。 @FicoHub @dashhuang ### 📱 手机端能力大升级 手机现在可以完整管理 Worktree、项目和 Orca 协同任务，新增 iOS 快捷指令与 Android 快捷方式/磁贴、输入框上方关...
- [`v0.1.160`](https://github.com/makecindy/cindy/releases/tag/v0.1.160) (2026-12-04) — Desktop release 0.1.160 ## 更新说明 ### 🧩 Windows 插件启动修复 修复了 Windows 上第三方插件的工作进程找不到系统运行环境、导致插件检测或启动失败的问题。 @WZBbiao ### 🌐 远程任务启动更可靠 修复了远程任务因某个可选服务不可用而整体启动被拒的问题；现在这类服务错误会被跳过，任务照常运行。 ## PRs [#4498](https://github.com/makecindy/cindy/pull...
- [`v0.1.159-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.159-beta) (2026-12-04, pre-release) — Desktop release 0.1.159 ## 更新说明 ### 🐧 Linux 桌面体验补全 Linux 桌面补上全局截图与语音输入快捷键、远程控制多屏和调整分辨率，任务栏与托盘也能显示未读提醒和配额卡片；双击 .cindy/.cshare 文件即可用 Cindy 打开。 @FicoHub ### 🧭 智能路由更聪明 智能路由的「自动」选法升级为主力、备用、兜底三档，并可逐个来源调整优先级；输入框的推理强度按钮支持长按左右拖动调节，模型选择器的闪动...
- [`v0.1.158-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.158-beta) (2026-12-03, pre-release) — Desktop release 0.1.158 ## 更新说明 ### 🖥️ 设备管理与远程连接更统一 设备管理改为统一卡片视图，电脑、云主机和远程设置集中在一处，Agent-Net 默认启用；手机设备卡片显示连接路径与延迟。远程桌面会自动选择 TURN 中继地区，静止画面与自动解锁也更稳定。 @dashhuang @perrysa ### 📱 手机端更顺手 手机上可管理自己分享的供应商：查看配额、生成分享链接、核对配对码后处理申请。群聊回到前台后待发消息...
- [`v0.1.157-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.157-beta) (2026-12-03, pre-release) — Desktop release 0.1.157 ## 更新说明 ### 🕑 定时任务可在同账号电脑运行 定时任务可以在同账号的其它电脑上运行 Agent，到点自动开始；前置检查按真实运行结果判断，任务交接和等待回调也不再中断。 @dashhuang ### ⏸️ 排队消息可以设停点 排队消息可以设停点，当前这条跑完就停、后面的消息不再发出；删除停点行会顺延到下一行，释放后立即继续。本机 Codex 未发送消息时的恢复方式也补充了说明。 ### 🧩 插件与表...
- [`v0.1.156-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.156-beta) (2026-12-02, pre-release) — Desktop release 0.1.156 ## 更新说明 ### 🤖 智能路由与模型选择更统一 智能路由会按具体模型显示混合余额和临期提醒，电脑与手机的模型选择器、收藏和强度调节更统一；选路切换、额度汇总和 Codex 模型目录更准确，上游过载或来源断开时会自动换源并恢复绑定。 @FicoHub @dashhuang @fmfsaisai @synalocey @xuzini-xzn @yan-xdt ### 📱 手机端能力更完整 手机可以实时查看多...
- [`v0.1.155`](https://github.com/makecindy/cindy/releases/tag/v0.1.155) (2026-12-02) — Desktop release 0.1.155 ## 更新说明 ### 🧩 插件跨设备管理更顺 电脑和手机都能浏览插件市场，并给设备远程安装、升级和设置插件；企业插件可按可见范围发布，插件也能关联 GitHub PR 与任务，在插件里选择模型组也更可靠。 @FicoHub @dashhuang @elfcv @kelv1nq1an ### 📱 手机端更顺手 手机收件箱清空后有礼花庆祝和鼓励空态，私聊任务链接、群聊引用和入群提示更清晰，登录页协议勾选与长卡片...
- [`v0.1.154-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.154-beta) (2026-12-01, pre-release) — Desktop release 0.1.154 ## 更新说明 ### 🗣️ 群聊更清楚、更好用 群现在有统一的公开地址，凭链接即可预览并加入，云端伙伴也能在群里执行任务。群列表只显示说给群听的内容，@ 候选会标明身份，iOS 通知也会显示群名。 @dashhuang @horizon554 ### 🎙️ 语音更自然 手机可以用实时语音与伙伴通话，并支持 CarPlay；Linux 语音输入时会自动静音系统声音，结束后恢复。GNOME Wayland 远程...
- [`v0.1.153`](https://github.com/makecindy/cindy/releases/tag/v0.1.153) (2026-12-01) — Desktop release 0.1.153 ## 更新说明 ### 🧭 模型选择与智能路由 模型选择器各入口统一成一套，推理强度和速度合并成一键菜单，单击即收起并记住上次选择；智能路由显示合计余额与跨电脑来源，需要申请的模型会给出申请提示。Codex、Pi 等引擎的用量漏算也已补齐。 @dashhuang @fmfsaisai @xuzini-xzn ### 🔁 任务续跑与故障恢复 模型满载时会自动换到同账号或备用来源继续，失败卡片保留「重试」；发送前...
- [`v0.1.152-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.152-beta) (2026-11-30, pre-release) — Desktop release 0.1.152 ## 更新说明 ### 🤖 IM 机器人全线接通 云端 Cindy 与桌面现在都能接入飞书、Lark、Discord 和 Telegram 机器人；飞书与 Lark 绑定改为扫码授权，不用再手填应用密钥，断线重连与群聊接管也更稳。 @dashhuang @lengjingxu ### ☁️ 云端 Cindy 与跨电脑任务 云端 Cindy 能完整执行定时任务并记录花费，也能把伙伴主任务、项目自动化与云端群交给本...
- [`v0.1.150`](https://github.com/makecindy/cindy/releases/tag/v0.1.150) (2026-11-30) — Desktop release 0.1.150 ## 更新说明 ### 🧩 插件引擎全面可用 插件引擎现在在桌面、手机、远程电脑和 IM 机器人里都能用，可选择插件模型、查看额度，并支持授权目录读写与跨设备分享任务。 @amanayayatu-tech @dashhuang @fmfsaisai ### 🧭 智能路由更聪明 智能路由会按各来源的实时余量自动挑账号，供应商整组到上限时立刻换来源；模型面板还能快速调推理强度与速度，关系图上每个账号都能看余额。...
- [`v0.1.149-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.149-beta) (2026-11-27, pre-release) — Desktop release 0.1.149 ## 更新说明 ### 🧠 智能路由与模型供应商 模型组已并入模型供应商，可以把多个供应商组合成智能路由并按需自动切换；新增混合 OpenAI 订阅与 API Key 账号池、自定义连接名称与图标，并可直接接入已有的命令行订阅登录。 ### 🧩 插件引擎更完整 插件引擎任务现在支持分叉、侧聊、/learn、目标模式和自动起名，也能在工作区、个人 IM 渠道与伙伴中运行；插件下载不再要求预先声明大小，安装更少被...
- [`v0.1.148`](https://github.com/makecindy/cindy/releases/tag/v0.1.148) (2026-11-26) — Desktop release 0.1.148 ## 更新说明 ### 🔑 OpenAI 账号池可合并使用 OpenAI 订阅和官方 API Key 可以并入同一个账号池，系统按模型、额度和可用性自动选号；某个账号额度用完或鉴权失败时，同一会话会交给备用账号继续，设置里可调整顺序、权重与并发上限。 @fmfsaisai ### ⚡ 共享模型运行更省资源 把模型分享给其他设备时，主机不再反复核对同一份配置，也不会为每条用量记录整份重写账本；用量会先在内存中合并...
- [`v0.1.147-beta`](https://github.com/makecindy/cindy/releases/tag/v0.1.147-beta) (2026-11-26, pre-release) — Desktop release 0.1.147 ## 更新说明 ### 🧩 插件市场焕新 插件管理与市场重新设计，首次打开和详情读取更快；可以在对话中直接安装并使用插件，安装确认默认展示全部权限，远程插件页出错后也能恢复。 @DavidShenXD @FicoHub @GaoWeiLiuXD @nanaco666 ### 🔌 插件能力增强 插件登录新增设备码方式，不用跳回浏览器也能完成授权；任务里可以用 / 调用 Cindy 技能，插件任务结果会自动回传到...
- [`v0.1.146`](https://github.com/makecindy/cindy/releases/tag/v0.1.146) (2026-11-25) — Desktop release 0.1.146 ## 更新说明 ### 🤖 模型组自动换来源更聪明 出错时自动换来源现在按报错类型处理：来源本身的问题立刻切换，临时故障先在同一来源重试两次。设置页可按每个模式单独开关，续跑时会写明从哪个来源换到哪个、为什么。 @amanayayatu-tech @nanaco666 @xuzini-xzn @yan-xdt @zqchris ### 🧩 插件引擎与插件市场 官方模型插件可直接在供应商选择器里看到并配置，An...
- [`v0.1.145`](https://github.com/makecindy/cindy/releases/tag/v0.1.145) (2026-11-24) — Desktop release 0.1.145 ## 更新说明 ### 🧠 模型组自动接替 定时任务和自动化能选模型组，每次运行前按设定重新挑选来源；新增用完再换、余量最多的先用、按权重三种选法，配额用完时会在组内自动接替。 @zqchris ### 🧩 插件引擎多账号与用量 插件引擎供应商支持多账号，可设置分配方式、并发、权重和任务绑定，发送前自动换号；菜单栏、小组件和模型选择器能直接看到剩余配额。 @MagicLizi @xuzini-xzn @zqc...

## Evidencia de la investigación

### ✅ Identidad
  - “| | **Pi** | A lean, open-source, extensible agent with support for multiple model providers.” — https://cindy.app
  - “Apache-2.0 · Audit · Fork · Build · Contribute YOUR OWN TEAMMATES Good for a task.” — https://cindy.app
  - “Bring a useful personal workflow to the team.” — https://cindy.app
  - “Cloud companions sync their conversations, memory, skills and shared attachments.” — https://github.com/makecindy/cindy#readme

### ✅ Computadora propia
  - “Your work computer, home desktop, laptop and phone belong together.” — https://github.com/makecindy/cindy#readme
  - “- **Reach your whole desktop.** Built-in remote desktop on your phone lets you open apps, type and operate a connected computer when a chat isn't enough.” — https://cindy.app
  - “0 3 Your computer desktops, on your phone Built-in remote desktop lets you switch between connected computers.” — https://cindy.app

### ✅ Memoria
  - “- **Make experience reusable.** Keep useful preferences and knowledge in memory; turn a good way of working into a Skill you can reuse and share.” — https://cindy.app
  - “0 2 Something to build on Keep preferences, project context and useful methods in memory and skills you can inspect and improve.” — https://cindy.app
  - “Cloud companions sync their conversations, memory, skills and shared attachments through Cindy's services; model providers process the requests sent to them.” — https://cindy.app
  - “Make experience reusable. Keep useful preferences and knowledge in memory; Cloud companions sync their conversations, memory, skills and shared attachments.” — https://github.com/makecindy/cindy#readme

### ✅ Rutinas
  - “Build a recurring routine with **automations**, or hand over work through connected chat channels such as Slack and Telegram.” — https://cindy.app
  - “0 3 A working rhythm Set up routines on your computer for recurring checks, work and reports.” — https://cindy.app
  - “- **Create your own companions.** Give them a role, instructions, skills and recurring work — a reviewer, researcher, project partner, or something of your own.” — https://cindy.app
  - “Build a recurring routine with automations, or hand over work through connected chat channels such as Slack and Telegram.” — https://github.com/makecindy/cindy#readme

### ✅ Apps reales
  - “Build a recurring routine with **automations**, or hand over work through connected chat channels such as Slack and Telegram.” — https://cindy.app
  - “## Real work, in your actual tools Work with your files, browser and apps.” — https://cindy.app
  - “- **Reach your whole desktop.** Built-in remote desktop on your phone lets you open apps, type and operate a connected computer when a chat isn't enough.” — https://cindy.app

### ✅ Coordinación
  - “Orca multi-agent orchestration) ## Contributing Contributions go through pull requests into `main`.” — https://cindy.app
  - “Apache-2.0 · Audit · Fork · Build · Contribute YOUR OWN TEAMMATES Good for a task.” — https://cindy.app
  - “Let her lead a team.** Use different agents for planning, parallel implementation and independent review, with a shared goal and clear acceptance criteria.” — https://cindy.app
  - “One agent not enough? Let her lead a team.” — https://github.com/makecindy/cindy#readme
  - “群里直接 @ 两位伙伴就能协作同一条请求，也可以只找一位伙伴安排分工” — https://github.com/makecindy/cindy/releases/tag/v0.1.143

### ✅ Aprobaciones
  - “<details> <summary>How connections and data work</summary> For remote access to your computers, keep them online, sign in with the same account and enable the relevant permissions.” — https://cindy.app
  - “Model sharing requires allowing remote access to that provider; remote desktop also needs its own permissions.” — https://cindy.app
  - “Install a connection, inspect its permissions and authorize your account.” — https://cindy.app
  - “记忆改为账号级… 访客轮次写入记忆前会先征求你的确认… 跨电脑任务改为本机直接校验授权” — https://github.com/makecindy/cindy/releases/tag/v0.1.170
  - “语音审批摘要不再把直连工具参数发送给外部语音服务” — https://github.com/makecindy/cindy/releases/tag/v0.1.163-beta

### ✅ Desatendido
  - “Mobile can interact with reachable computers; it does not automatically move offline work into the cloud.” — https://cindy.app
  - “普通自动化支持按单个 PR 触发，定时检查持续跟进... 异常结束的 Worker 会自动续接” — https://github.com/makecindy/cindy/releases/tag/v0.1.141

## Puntuación

Grok Score: **82.05** · Tier **S** · ADN **100**

- **capacidad**: 82/100
- **autonomia**: 78/100
- **computadora**: 84/100
- **memoria**: 88/100
- **rutinas**: 86/100
- **equipo**: 88/100
- **confianza**: 80/100
- **producto**: 75/100

## Fortalezas

- Continuidad de sesión, archivos y contexto entre ordenador y teléfono
- Aplicación multiplataforma real: macOS, Windows, iOS y Android
- Aprovecha proveedores y suscripciones de modelos ya contratados

## Lo que le falta / riesgos

- Proyecto de julio de 2026 con historial corto y mucho ruido de hype
- Stack Electron y React Native, pesado para un agente de escritorio
- Aprobaciones granulares antes de acciones irreversibles siguen poco documentadas

## Comparación con el listón

Avanza hacia el agente personal persistente de Grok Bot, pero en madurez y profundidad de ejecución sigue en la primera liga de proyectos jóvenes.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/makecindy/cindy) · consultado 2026-12-10
- [Web oficial](https://cindy.app) · consultado 2026-12-10
- [README](https://github.com/makecindy/cindy#readme) · consultado 2026-12-10
- [Releases](https://github.com/makecindy/cindy/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
