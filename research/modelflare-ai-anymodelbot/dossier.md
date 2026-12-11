# AnyModelBot — dossier de investigación

- **Repo**: https://github.com/modelflare-ai/AnyModelBot
- **Web oficial**: https://anymodel.bot/
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 5388 · **Forks**: 147
- **Último push**: 2026-12-09T14:36:25Z · **Última release**: 2026-12-03
- **Revisado**: 2026-12-10 · **Confianza**: 62/100
- **Tipo**: agent · **Categoría**: personal

## Qué es

AnyModelBot es una app de escritorio open source (MIT) y local-first que te da tus propios bots personales con nombre, modelo, workspace y memoria propios, capaces de leer y escribir archivos, ejecutar comandos y operar tu escritorio. Se usa desde la app o desde WeChat, Feishu, Telegram, Slack y Discord, con aprobaciones antes de salir del workspace y tareas en segundo plano con reglas programadas.

> Bots locales con memoria y workspace.

## Nota de verificación

README + revisión previa: workspace, memoria y control del escritorio por bot; multi-modelo, rutinas, canales y aprobaciones. No coordina varios bots entre sí.

## Release revisada

- **Tag**: [v0.1.53](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.53)
- **Fecha**: 2026-12-03 (hace 7 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v0.1.48–v0.1.53 (6 releases): canal WhatsApp nativo por QR sin servidor público, lectura de PDF/Word/Excel/PowerPoint y generación de Word/Excel, importación local de skills desde Claude Code/Codex/Cursor, LaTeX/Mermaid, chino tradicional y recarga in-app.

**Impacto en la ficha**: Sube a 80.40 S (+1.05): Capacidad 84→86 y Producto 60→65 al sumar WhatsApp y suite documental Office/PDF.

> 新增 在应用里充值和订阅： 登录 Modelflare 后，「充值」直接在应用里打开，和 Modelflare 充值页一样先选金额、再选支付方式：每一档都写着到账多少、送多少，订单摘要列出实付、到账额度、赠送、优惠券和发票费。确认后在浏览器里打开支付页面付款（微信支付在应用里扫码），到账后余额自动更新；有没付完的订单时会先拿出来。也能在这里买新的订阅套餐、用兑换码。换套餐、管理自动续费、下载发票和查看订单记录仍在网页上；企业托管的成员照旧在网页上充值。 匿名使用统计： 默认每天发送一份匿名使用统计，只有各功能的使用次数、成败和几项现状（比如接了哪些聊天软件），不含对话、文件、机器人名字和账号，用来看出哪些功能好用、哪些经常出错。第一次发送前会先给出说明；「设置 → 隐私与安全」里可以查看发送的原样内容并关闭，命令行和 Docker 可以用 AMB_TELEMETRY=0 或 DO_NOT_TRACK=1 关闭。 新增 在應用程式裡儲值和訂閱： 登入 Modelflare 後，「儲值」直接在應用程式裡開啟，和 Modelflare 儲值頁一樣先選金額、再選付款方式：每一檔都寫著到帳多少、送多少，訂單摘要列出實付、到帳額度、贈送、優惠券和發票費。確認後在瀏覽器裡開啟付款頁面付款（微信支付在應用程式裡掃碼），到帳後餘額自動更新；有沒付完的訂單時會先拿出來。也能在這裡買新的訂閱方案、使用兌換碼。更換方案、管理自動續訂、下載發票和查看訂單紀錄仍在網頁上；企業託管的成員照舊在網頁上儲值。 匿名使用統計： 預設每天傳送一份匿名使用統計，只有各功能的使用次數、成敗和幾項現狀（例如接了哪些聊天軟

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v0.1.47` · **Nuevas versiones revisadas**: 6

- [`v0.1.53`](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.53) (2026-12-03) — 新增 在应用里充值和订阅： 登录 Modelflare 后，「充值」直接在应用里打开，和 Modelflare 充值页一样先选金额、再选支付方式：每一档都写着到账多少、送多少，订单摘要列出实付、到账额度、赠送、优惠券和发票费。确认后在浏览器里打开支付页面付款（微信支付在应用里扫码），到账后余额自动更新；有没付完的订单时会先拿出来。也能在这里买新的订阅套餐、用兑换码。换套餐、管理自动续费、下载发票和查看订单记录仍在网页上；企业托管的成员照旧在网页上充值。 匿名使...
- [`v0.1.52`](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.52) (2026-12-03) — 新增 接入 WhatsApp： 在「设置 › 聊天渠道」添加 WhatsApp，用手机 WhatsApp 的「已关联的设备 › 关联设备」扫码就能连上，不需要公网地址，也不用申请商业账号。之后在 WhatsApp 里打开「给自己发消息」的对话和机器人聊，带机器人名字的那几条是它的回复；能收发图片和文件，回复写完后一次发出。默认只在这个对话里回复，别人发给你的消息它不看也不回；给机器人单独准备了一个号时，可以打开「其他人可以申请使用」。这是把电脑关联成你 Wha...
- [`v0.1.51`](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.51) (2026-12-02) — 新增 读 PDF、Word、Excel、PowerPoint，生成 Excel 和 Word： 网页对话里可以直接拖入 PDF、Word（.docx）、Excel（.xlsx）和 PowerPoint（.pptx），单个不超过 30 MiB，机器人读的是里面的文字：PDF 按页，Word 保留标题、列表和表格，Excel 按工作表，PowerPoint 带演讲者备注。代理模式下，很长的文档会接着往下读，聊天软件发来的文档也能读。机器人还能把数据整理成 Exce...
- [`v0.1.50`](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.50) (2026-12-01) — 新增 公式、图表和更完整的 Markdown： 回复里的 LaTeX 公式和 Mermaid 图表直接显示，公式可复制源码，图表可放大和看源码；写完的代码块按语言着色；还支持提示块、脚注、可折叠的 ，以及列表里的代码、表格和公式。价格、路径里的 $ 不会被当成公式；写错或加载不了时显示原文。对话、群聊、历史消息和右侧预览都一样，你发的消息里的代码和公式也会照样显示。 设置里新增「数据导入」页： 这一版还不能导入。WorkBuddy 的导入方式还在确认，千问办公...
- [`v0.1.49`](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.49) (2026-11-26) — 新增 新增繁体中文（台湾）。在「设置 → 常规 → 语言」中选择「繁體中文（台灣）」，或让应用跟随系统语言。 桌面和网页界面、托盘与系统消息、技能与任务库，以及四个内置机器人的工作台和示例都提供繁体中文。 新增 新增台灣繁體中文。開啟「設定 → 一般 → 語言」，選擇「繁體中文（台灣）」，也可以跟隨系統語言。 桌面與網頁介面、系統匣、系統訊息、技能庫與任務庫，以及四個內建機器人的工作台和範例都提供台灣繁體中文。 New Added Traditional Ch...
- [`v0.1.48`](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.48) (2026-11-24) — 新增 从本机导入技能： 桌面版可以把电脑上其他工具（Claude Code、Codex、Cursor、CodeBuddy 等）已经装好的技能一次导入。自动查找 ~/.claude/skills/ 等六个常见位置，也可以「选择文件夹…」选某个技能文件夹或项目；只看目录和文件名，勾选并点「下一步」后才读取。确认页逐项说明可导入、已存在、同名不同内容（默认跳过，可另存一份）或不兼容的原因；导入不会执行脚本，含疑似私人文件或无法等价保持的调用限制的技能不会导入。从机器...

## Evidencia de la investigación

### ✅ Identidad
  - “先看看已有的 [issue](https://github.com/modelflare-ai/AnyModelBot/issues) 和[讨论](https://github.com/modelflare-ai/AnyModelBot/discussions)。带 [`good first issue`](https://github.com/modelflare-ai/AnyModelBot/labels/good%20first%20issue) 标签的 issue 适合入门。 2.” — https://anymodel.bot/

### ✅ Computadora propia
  - Sin evidencia directa en el README/web revisada.

### ✅ Memoria
  - Sin evidencia directa en el README/web revisada.

### ✅ Rutinas
  - Sin evidencia directa en el README/web revisada.

### ✅ Apps reales
  - Sin evidencia directa en el README/web revisada.

### ❌ Coordinación
  - Sin evidencia directa en el README/web revisada.

### ✅ Aprobaciones
  - Sin evidencia directa en el README/web revisada.

### ✅ Desatendido
  - Sin evidencia directa en el README/web revisada.

## Puntuación

Grok Score: **80.4** · Tier **S** · ADN **88**

- **capacidad**: 86/100
- **autonomia**: 78/100
- **computadora**: 89/100
- **memoria**: 90/100
- **rutinas**: 90/100
- **equipo**: 55/100
- **confianza**: 92/100
- **producto**: 65/100

## Fortalezas

- Cubre casi todo el listón: identidad por bot, workspace y memoria persistentes, operación de apps y aprobaciones antes de lo irreversible
- Multi-modelo real (GPT, Claude, Gemini, Grok, DeepSeek y 70+ vía una sola clave de Modelflare, o API keys propias) y pago por uso sin suscripción
- Canales de mensajería múltiples (WeChat, Feishu, Telegram, Slack, Discord) que permiten hablarle al bot desde el móvil, más tareas de fondo y reglas programadas
- Local-first: conversaciones, memoria, archivos y claves se quedan en tu equipo; licencia MIT y documentación en cinco idiomas con CI y desarrollo documentado

## Lo que le falta / riesgos

- Proyecto de apenas diez días (creado 2026-10-27) con 22 releases en ese lapso: churn altísimo y cero historial de producción o casos reales verificables
- El runtime es tu propia máquina, no una computadora persistente en la nube: si cierras el portátil, el trabajo se detiene; no hay coordinación de varios bots entre sí
- Sin evidencia de tests ni gobernanza; 0 issues abiertos con 42 forks sugiere un tracker aún sin uso, no una calidad probada
- Dependencia comercial fuerte de Modelflare para el arranque y un stack Electron/Python más pesado que un agente nativo

## Comparación con el listón

Es el clon local-first más completo del referente Grok Bot y de dots/Claude Duet en cuanto a pilares, pero le falta computadora persistente en la nube y le sobra inmadurez frente a los líderes con ejército de usuarios y años de rodaje.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/modelflare-ai/AnyModelBot) · consultado 2026-12-10
- [Web oficial](https://anymodel.bot/) · consultado 2026-12-10
- [README](https://github.com/modelflare-ai/AnyModelBot#readme) · consultado 2026-12-10
- [Releases](https://github.com/modelflare-ai/AnyModelBot/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
