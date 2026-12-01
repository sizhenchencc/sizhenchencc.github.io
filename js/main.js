window.__PF_IMG = {"assets/wb/v2/01-\u5bf9\u6bd4-\u603b\u89c8\u5355\u805a\u7126.png": "assets/images/wb-01.webp", "assets/wb/v2/02-\u5bf9\u6bd4-\u7b2c3\u6b65-\u5e03\u5c40\u4e0e\u51b2\u7a81.png": "assets/images/wb-02.webp", "assets/wb/v2/03-\u5bf9\u6bd4-\u7b2c4\u6b65-\u8bbe\u8ba1\u5355\u5143\u653e\u5927\u8054\u52a8.png": "assets/images/wb-03.webp", "assets/wb/v2/04-\u5bf9\u6bd4-\u7b2c5\u6b65-\u9971\u6ee1\u6210\u54c1\u4e0e\u51fa\u5904.png": "assets/images/wb-04.webp", "assets/wb/v2/cc-family.jpg": "assets/images/wb-cc-family.webp", "assets/wb/v2/lay-pin-figma-crop.jpg": "assets/images/wb-lay-pin-figma.webp", "assets/wb/v2/wb01-jitter-crop.jpg": "assets/images/wb-01-jitter.webp"};
(() => {
  const fix = (node) => {
    for (const img of (node.tagName === 'IMG' ? [node] : node.querySelectorAll ? node.querySelectorAll('img') : [])) {
      const s = (img.getAttribute('src') || '').replace(/^\.\//, '');
      if (window.__PF_IMG[s]) img.setAttribute('src', window.__PF_IMG[s]);
    }
  };
  const watch = (t) => new MutationObserver((ms) => { for (const m of ms) {
    if (m.type === 'attributes') fix(m.target); else for (const n of m.addedNodes) if (n.nodeType === 1) fix(n);
  } }).observe(t, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  const attach = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function (o) { const sr = attach.call(this, o); watch(sr); return sr; };
  watch(document.documentElement);
})();
;
window.__COPY_MD = "# 陈思臻 Sizhen · 作品集全本｜文案字典（全 47 页）\n\n页面上的字都写在这里，HTML 只写键名：`<span data-copy=\"01.标题\"></span>`。\n2026-11-22 整本合本定稿：框架四页（fm01–fm03、fm99）+ Glimmer 18 页（含末页完整面貌）+ Spot 7 页 + Riff 8 页（含末页完整面貌）+ Dew 7 页 + WE ARE GYM 3 页，共 47 页。\n\n\n## fm01｜封面｜封面\n\n- 导航.名：陈思臻\n- 导航.英：Sizhen\n- 导航.1：个人介绍\n- 导航.2：作品目录\n- 导航.3：联系我\n- 导航.态：德国基尔 · 2026\n- 标题：Moin, 我是陈思臻\n- 定位.1：**专注 AI 产品的交互与体验设计，**\n- 定位.2：这里收录四个从定义到动手跑通的 AI 项目。\n- 行动.主：浏览 4 个项目\n- 行动.次：先看个人介绍\n- 底栏.左：01 Glimmer · 02 Spot · 03 Riff · 04 Dew · 05 WE ARE GYM\n- 底栏.右：13720756462@163.com\n\n## fm02｜个人介绍｜个人介绍\n\n- 页签.组：陈思臻\n- 页签.名：个人介绍\n- 标题：用设计判断，也自己写代码把想法跑通\n- 导语：本科在西安美院学产品设计，现在在德国基尔读界面设计硕士。**从实体装置、AR 原型一路做到 AI 产品，我习惯先做出能点的东西，自己用出问题再回头改设计。**\n- 数.1.值：23\n- 数.1.单：版\n- 数.1.述：Glimmer 自驱迭代\n- 数.2.值：4\n- 数.2.单：个\n- 数.2.述：可交互 AI 产品\n- 数.3.值：3\n- 数.3.单：语\n- 数.3.述：中 · 英 · 德协作\n- 页脚.左：陈思臻 · 个人介绍\n- 页脚.右：02\n\n## fm03｜目录｜作品目录\n\n- 页签.组：陈思臻\n- 页签.名：作品目录\n- 标题：四个 AI 项目，前三个是一条线\n- 导语：做 Glimmer 时顺手造了 Spot，Spot 撞墙后长出了 Riff，最后用 Dew 做了一套四秒液态开场工具。\n- P1.序：01 · 主项目\n- P1.名：Glimmer\n- P1.述：读懂你的收藏，把一直没开始的事替你做出来。\n- P1.标：AI 产品定义 · 人机交互\n- P1.页：P04 – 21\n- P2.序：02 · 配套工具\n- P2.名：Spot\n- P2.述：在跑着的页面上圈一块让 AI 改，改完原处验收。\n- P2.标：AI 编码工具 · 在位验收\n- P2.页：P22 – 28\n- P3.序：03 · 设计工作流\n- P3.名：Riff\n- P3.述：把 AI 做界面拆成六步，冲突时停下来给人定。\n- P3.标：工作流设计 · 参照溯源\n- P3.页：P29 – 36\n- P4.序：04 · 动效工具\n- P4.名：Dew\n- P4.述：拖进任意 Logo，零参数生成四秒液态玻璃开场。\n- P4.标：动效审美 · 参数克制\n- P4.页：P37 – 43\n- 附.标：05 · 实体交互装置\n- 附.名：WE ARE GYM · 听觉增强蹦床装置（德国基尔外接展馆 3 个月）\n- 附.页：P44 – 46\n- 页脚.左：陈思臻 · 作品目录\n- 页脚.右：03\n\n## 01｜Glimmer 01｜无盒裸浮开场\n\n- 页签.组：项目概览\n- 页签.名：Glimmer\n- 标题：Glimmer 读你的收藏，把你一直没开始的事替你做出来\n- 导语：装在 Mac 上的 AI 收藏夹助手。**它不让你建分类、填目标，而是直接从 X 收藏里读出你眼下想做的事，把能在电脑上完成的那一件先做出来。**\n- 元.1标：项目类型\n- 元.1值：AI 产品 · Mac 桌面端代码实跑可交互原型\n- 元.2标：时间周期\n- 元.2值：2026 年 9 月至 11 月\n- 元.3标：我的角色\n- 元.3值：产品定义、交互设计与原型迭代 · 与资深设计师协作打磨\n- 页脚.左：Glimmer · 项目概览\n- 页脚.右：01 / 18\n\n## 02｜Glimmer 02｜跨页出血\n\n- 页签.组：体验问题\n- 页签.名：Glimmer\n- 标题：收藏的时候想着以后用，后来再也没点开过\n- 导语：平时刷 X、B 站和小红书，作品集案例、面试经验和英语课随手就存。**可收藏夹只管存进去，到了真要动手的时候，这些东西帮不上忙。**\n- 数.眉：在 3,482 条真实收藏里，占比最大的一堆\n- 数.主：1,271\n- 数.注：条「还没用上」，存下后再没点开\n- 01.小标题：想开始的那一刻，反而被一长串收藏劝退\n- 01.正文：想练英语时点开收藏夹，一长串视频摆在眼前，不知道从哪个看起。越翻越烦，最后顺手关掉，转头又去收了新的。\n- 02.小标题：现有工具都在帮你把收藏分得更整齐\n- 02.正文：我试了各平台的收藏功能和 mymind，核心都还是建分类、打标签。分得再整齐，也只是把书签换了个地方存，最后还是要自己点开、自己动手。\n- 结.眉：痛点本质\n- 结.句：收藏夹不缺整理，缺一个替你开始的人。\n- 页脚.左：Glimmer · 体验问题\n- 页脚.右：02 / 18\n\n## 03｜Glimmer 03｜星云环绕画布\n\n- 页签.组：用户洞察\n- 页签.名：Glimmer\n- 标题：你的目标，就藏在你的收藏夹里\n- 导语：把收藏夹中的帖子连起来看，内容都是关于别人的作品集、面试官看什么、项目要不要写 AI，指向的其实是同一件事，**你在准备找 UX 实习。**\n- 步1.眉：01 · 观察\n- 步1.标：零散的收藏，指向的其实是同一件事\n- 步1.文：在 412 条最近收藏里，有 44 条反复指向作品集案例、面试官视角和简历建议。目标早已写在行为里，不需要再让用户填表。\n- 步2.眉：02 · 洞察\n- 步2.标：用户真正想要的，是那件事有个结果\n- 步2.文：收藏夹整理得再好看，还是得自己看完再动手。现在的 AI 已经能在电脑上完成大量交付，完全可以把收藏直接推成结果。\n- 步3.眉：03 · 产品判断\n- 步3.标：所以 Glimmer 不让你建分类、填目标\n- 步3.文：它先读你的收藏，认出你最近在准备什么，直接把第一件能替你做的事摆到面前，把启动门槛降到一次点头。\n- 页脚.左：Glimmer · 用户洞察\n- 页脚.右：03 / 18\n\n## 04｜Glimmer 04｜产品洞察（新增专页 1）\n\n- 页签.组：产品洞察\n- 页签.名：Glimmer\n- 标题：收藏不是档案库，是 AI 的品味校准器\n- 导语：通用 AI 也能写作品集，但做出来是「它的东西」。**Glimmer 用你亲手存下的审美与标准校准生成，并把整套产品架构从「管内容」翻转为「推行动」。**\n- 论1.标：01 · 为什么不做通用聊天框：收藏决定「做出来像不像你」\n- 论1.文：能进入收藏夹的，自然是你认可的版式、视角和审美。用收藏的内容做输入，AI 不用从 0 开始猜偏好，交付结果自然贴近你的品味。\n- 论2.标：02 · 信息架构反转：收藏退成底层引用，目标与行动浮到表面\n- 论2.文：不按图文、视频或标签分类，而是把 3,482 条收藏沉到底层当依据，中层聚成「求职 / 生活」路线，顶层只留「今天」唯一要紧事。\n- 论3.标：03 · 为什么选 Mac 本地端：真正的代理必须能在后台接着干\n- 论3.文：网页聊天框关掉就断；装在本机上，Glimmer 能在你离开后持续读收藏、读本地项目文件夹，每天有进展再叫你回来看两分钟。\n- 页脚.左：Glimmer · 产品洞察\n- 页脚.右：04 / 18\n\n## 05｜Glimmer 05｜三段悬空舞台（原 04）\n\n- 页签.组：设计方案\n- 页签.名：Glimmer\n- 标题：能替你做的直接做，要你亲自来的替你排好\n- 导语：收藏背后的事，不全是电脑上做得完的。**我按这件事最后由谁动手，把今天页分成三块，且「和你一起做」只在真有缺口时才长出来。**\n- 块1.号：01\n- 块1.名：Glimmer 替你做\n- 块1.说：能在电脑上交付的，直接替你做出来。比如照你存下的作品集帖子，做好一份英文作品集。\n- 块2.号：02\n- 块2.名：和你一起做\n- 块2.说：缺一个只有你知道的真实事实，它不替你编，空出来等你补一句。\n- 块3.号：03\n- 块3.名：留给你自己\n- 块3.说：必须由你亲自读、亲自练的，它不越界，只替你挑好合适时间提醒。\n- 页脚.左：Glimmer · 设计方案\n- 页脚.右：05 / 18\n\n## 06｜Glimmer 06｜深空银河过渡页（原 05）\n\n- 页签.组：第一部分\n- 页签.名：读懂收藏\n- 编号：01\n- 标题.行1：它得先读懂你，\n- 标题.行2：才知道替你做什么\n- 说明：第一次打开只有一个按钮：连上你的 X 收藏。**从这里，到它读出第一件能替你做的事。**\n- 页脚.左：Glimmer · 第一部分\n- 页脚.右：06 / 18\n\n## 07｜Glimmer 07｜星流聚焦互文（原 06）\n\n- 页签.组：设计亮点\n- 页签.名：Glimmer\n- 标题：不光展示 AI 如何工作，还要展示 AI 如何理解\n- 01.小标题：旧版 V17：看得出星星在搬，看不出读懂了什么\n- 01.正文：小星星把色块一张张搬进几堆，画面很热闹，但用户看不出它读了哪条收藏，也核对不了分类对不对。\n- 02.小标题：星流聚焦：窗里滑过的，就是用户自己存过的原帖\n- 02.正文：实测四套导入动效淘汰高幅度方案，改为真实收藏在上方平稳缓流，悬停就顺着惯性停下让人核对；下方实时跳动分类密度条，同步长出它刚提炼出的具体线索。\n- 03.小标题：读到够用就停：核心收藏直接从星带落进结果卡\n- 03.正文：读到 412 条够用时，星带惯性收停，标题原地换成「你在准备找 UX 实习」，三张关键收藏落入右下结果卡，不换页也不多点一步。\n- 帧1：正在读 · 186 / 3482 条\n- 帧2：够用收停 · 412 条原地出结果\n- 页脚.左：Glimmer · 设计亮点\n- 页脚.右：07 / 18\n\n## 08｜Glimmer 08｜开工闸门互文（原 07）\n\n- 页签.组：设计取舍\n- 页签.名：Glimmer\n- 标题：推荐可以主动，开工要等用户点头\n- 正文：打开收藏夹却关掉，往往是因为选项太多不知道从哪条开始。所以 Glimmer 一次只推一件最要紧的事，并把要参考的收藏直接亮在卡上，让人一眼判断对不对。猜错了，在底栏说一句就换；点了「交给 Glimmer」，它才真正开工。\n- 图注：V7 已经只推一件主任务，可下面又排了三张推荐和一排新目标，用户打开还是会去挑。\n- 页脚.左：Glimmer · 设计取舍\n- 页脚.右：08 / 18\n\n## 09｜Glimmer 09｜深空旋涡星系过渡页（原 08）\n\n- 页签.组：第二部分\n- 页签.名：人机分寸\n- 编号：02\n- 标题：交给 Glimmer 以后，你只需要出场三次\n- 说明：开工前只问一次权限，缺真实事实时补一句，最后定稿由你自己点。\n- 格1.标：交出去 · 只问一次权限\n- 格2.标：缺事实时 · 补一句\n- 格3.标：做完以后 · 定稿自己点\n- 页脚.左：Glimmer · 第二部分\n- 页脚.右：09 / 18\n\n## 10｜Glimmer 10｜AI Agent 洞察（新增专页 2）\n\n- 页签.组：AI Agent 洞察\n- 页签.名：Glimmer\n- 标题：让人敢把活交给 AI 的，是把控制权留在最值钱的三处\n- 导语：多问几句不会带来安全感，只会制造决策疲劳。**异步 Agent 的信任，来自「先做出来再改」的节奏，以及低打扰、强溯源、不编事实三条底线。**\n- 柱1.标：01 · 先做再改，取代前期填表\n- 柱1.文：把「这是现在做还是以后做」这类无结果选择题全删掉；读够 412 条就出第一版方案，让人从写需求退回审稿把关。\n- 柱2.标：02 · 90% 静默执行，只在三处交还控制权\n- 柱2.文：开工前 1 次权限、缺事实时 1 句补填、终局 1 次定稿确认。其余漫长过程全在后台静默推进，绝不中途弹框卡死。\n- 柱3.标：03 · 信任靠溯源与诚实边界，不靠过程日志\n- 柱3.文：把「先做出来」严格限定在版式和文案，绝不替人编造发生过的测试事实；每页结果都能点回原帖，可核对才敢放手。\n- 页脚.左：Glimmer · AI Agent 洞察\n- 页脚.右：10 / 18\n\n## 11｜Glimmer 11｜满空对决（原 09）\n\n- 页签.组：设计取舍\n- 页签.名：Glimmer\n- 标题：开工前只问这一次，走开后它不再停下来等你\n- 导语：早几版把确认全堆在开工前，结果我去做了顿饭，回来它还是卡在一个早已问过的权限上，一行没动。\n- 小标题：交给 AI 还得守着，就不算交出去。\n- 正文1：那次试跑才真正明白：开工前问得再细，用户反复点几次就不想看了；更糟的是，人一走开，AI 只要在中途弹一个确认就会彻底停摆，一直干等到人回来。\n- 正文2：所以新版反过来做减法：开工前把 8 次确认砍成非问不可的那 1 次，只问能不能读项目文件夹；做起来以后不再中途打断，缺了什么先空着，做完再由人补。\n- 页脚.左：Glimmer · 设计取舍\n- 页脚.右：11 / 18\n\n## 12｜Glimmer 12｜原位三态长带（原 10）\n\n- 页签.组：交互设计\n- 页签.名：Glimmer\n- 标题：你走开的时候，它在同一张卡上一页一页做\n- 导语：不做过程日志，也不做完工汇总页。**人回来最想知道的是做到哪了，不是 AI 跑了哪些步骤。**\n- 态1：01 · 还没开始\n- 态2：02 · 正在做（3 / 8 页）\n- 态3：03 · 已定稿（8 / 8 页）\n- 页脚.左：Glimmer · 交互设计\n- 页脚.右：12 / 18\n\n## 13｜Glimmer 13｜斜纹跨幅边界（原 11）\n\n- 页签.组：设计取舍\n- 页签.名：Glimmer\n- 标题：它替你做作品集，但不替你编测试结果\n- 导语：「先做出来再改」可以用在版式和文案上，**不能用在发生过的事实上。**\n- 正文1：「先做出来再改」是 Glimmer 的核心规矩：能交付的先做出来，人看着成品改，比开工前答一堆问题省力。做到第 7 页，这条规矩遇到了边界。可用性测试数据编一个合理的数字最省事，可编得越像，用户越难察觉，最后可能当成真的交出去。\n- 正文2：所以它照常做完另外 7 页，把缺事实的第 7 页用斜纹空出来。用户回来只补这一句，不用把整个项目重讲一遍。\n- 图注：这一页照着的那条收藏，讲的正是面试官会追问真实结果和数据。\n- 页脚.左：Glimmer · 设计取舍\n- 页脚.右：13 / 18\n\n## 14｜Glimmer 14｜成品与溯源互文（原 12）\n\n- 页签.组：交互设计\n- 页签.名：Glimmer\n- 标题：每一页都说得出，照着你哪条收藏做的\n- 正文：点开任意一页，都能看到它参考的原帖和提炼出的做法；不满意就在当页改一句，版本可随时回切。\n- 强调句：它能替你做完八页，但「就用这版」这一下，必须由人自己按。\n- 页脚.左：Glimmer · 交互设计\n- 页脚.右：14 / 18\n\n## 15｜Glimmer 15｜交互与 UI 洞察（新增专页 3）\n\n- 页签.组：交互与 UI 洞察\n- 页签.名：Glimmer\n- 标题：把长任务折叠进同一屏，让界面退成空气\n- 导语：AI 后台在跑复杂流程，但前台不该把复杂度倒给用户。**用原位连续态消灭多余跳转，用反仪表盘的黑白灰克制把视觉主角还给内容。**\n- 交互.标：原位生长，砍掉 3 类多余过场页\n- 交互.文：导入三态、交付五态和单页修改全在原位演变，不跳进「确认目标页」「过程日志页」或「完工汇总页」；进入审阅态自动收起全局搜索顶栏，把空间全留给作品本身。\n- 视觉.标：反仪表盘：从彩色按钮收回纯黑，内容即色彩\n- 视觉.文：明确不做成「像上班一样的仪表盘」。把早期黄、蓝功能按钮全部收回纯黑，让界面退成干净的白与系统灰，所有彩色配额只留给用户的真实收藏。\n- 角色.标：去权威化陪伴：今天的 AI 不必显得「很聪明」\n- 角色.文：AI 已不需要靠酷炫科技感证明能力。把角色做成轻巧可转动的蜡笔手绘星，只在读收藏和等你开口的 4 个节点现身，其余时候彻底退场。\n- 页脚.左：Glimmer · 交互与 UI 洞察\n- 页脚.右：15 / 18\n\n## 16｜Glimmer 16｜黑白灰与 Glimmer（原 13）\n\n- 页签.组：视觉设计\n- 页签.名：Glimmer\n- 标题：界面只有黑白灰，颜色留给你的收藏和 Glimmer\n- 01.小标题：伪 3D / 2.5D 原画平面：能立体转动，又保住原画手感。\n- 01.正文：平面插画一转就穿帮，常规 3D 建模又会泛出塑料高光。我们用泊松方程给手描轮廓充气做出形体厚度，表面不加排线和明暗，直接沿用原画的平涂色与纸纹蜡笔颗粒；转动时靠轮廓和五官透视表现体积，换表情时旧五官逐粒擦掉再逐粒画上。试过立体排线版本后，定稿选了和原画最一致的平面着色。\n- 02.小标题：Glimmer 只在读收藏和等你开口时出现，其余时候彻底退场。\n- 02.正文：读收藏时出现在侧栏进度卡与顶部问候旁，等你说话时出现在第 7 页斜纹缺页格与底部输入栏里，不把 AI 做成抢戏的吉祥物。\n- 图注：按钮用黑，底面留白，整套界面把色彩让给用户的真实收藏和 2.5D 蜡笔星。\n- 页脚.左：Glimmer · 视觉设计\n- 页脚.右：16 / 18\n\n## 17｜Glimmer 17｜23版演进长卷（原 14）\n\n- 页签.组：设计迭代\n- 页签.名：Glimmer\n- 标题：23 版自己迭代，把工作台减到今天只留一件事\n- 导语：前 22 版在 Claude 对话里逐版推翻重写，从一个大工作台收束到今天只留一件要紧事。**最后一版搬到本地，用我自己做的 Spot 逐块微调定稿。**\n- 阶段1.标：定方向 · v1–v4\n- 阶段1.说：从复杂工作台，改到「先做出来再问」\n- 阶段2.标：功能变多 · v5–v14\n- 阶段2.说：围绕今天做什么，补齐目标、收藏与 Glimmer\n- 阶段3.标：视觉与角色 · v15–v20\n- 阶段3.说：连试五套配色，定下黑白灰与侧栏 Glimmer\n- 阶段4.标：系统化 · v21\n- 阶段4.说：统一外层布局，定下窄窗让位规则\n- 阶段5.标：做减法 · v22\n- 阶段5.说：开工前确认从 8 次砍到 1 次授权\n- 阶段6.标：局部迭代 · v23\n- 阶段6.说：用自己做的 Spot 框选原位微调\n- 页脚.左：Glimmer · 设计迭代\n- 页脚.右：17 / 18\n\n## 19｜Glimmer 19｜产品完整面貌\n\n- 页签.组：产品完整面貌\n- 页签.名：Glimmer\n- 标题：从读懂收藏、三块分权到诚实补缺，Glimmer 桌面端完整面貌\n- 导语：从平稳读懂、三块分权到缺口补全，整套 Mac 桌面端交互用代码完整跑通。点击右上切换四个核心产品状态。\n- 收1.标：01 · 平稳读懂，过程全程可见\n- 收1.文：实测四套导入动效淘汰高幅度方案，以水平缓流让用户亲眼核对它在读什么。\n- 收2.标：02 · 按「谁来动手」切清人机边界\n- 收2.文：Glimmer 替你做、和你一起做、留给你自己三块同屏协同，控制权始终留在开工与补缺节点。\n- 收3.标：03 · 缺真实结果绝不替用户编造\n- 收3.文：做到第 7 页遇缺口就斜纹留白等你一句话，把 AI 生成的成品真正变成你自己的作品。\n- 页脚.左：Glimmer · 产品完整面貌\n- 页脚.右：18 / 18\n\n## gg01｜Spot 01｜项目概览\n- 页签.组：Spot\n- 页签.名：项目概览\n- 标题：在跑起来的原型上圈选修改，改完在原处逐条决定留退\n- 导语：在用 AI 开发并反复调整 Glimmer 的过程中，我制作了这套附着在原型上的改稿工具：**直接圈选区域交给 AI 修改，完成后在页面原处逐条查看前后差异，单独留下或退回。**\n- 元.1标：缘起\n- 元.1值：开发 Glimmer 时高频调整 AI 生成界面，由此发起的个人 AI 设计工作流工具\n- 元.2标：周期与实绩\n- 元.2值：2026 年 10 月至 11 月 · 第一版用 Claude Code 开发，18 天提交 14 版并用于 Glimmer V23\n- 元.3标：职责\n- 元.3值：独立负责产品定义、交互设计与前端原型实现（用代码跑通圈选、守界与原处留退完整交互）\n- 图注：附着在运行页面上的 Spot：原处查看 4 张配图的圆角改动，评论串内直接切换改前改后并决定留退\n- 页脚.左：Spot · 项目概览\n- 页脚.右：01 / 07\n\n## gg03｜Spot 03｜真实结果\n- 页签.组：Spot\n- 页签.名：真实结果\n- 标题：接入 Claude Code 改完 Glimmer V23 九个区域，按块留下 21 个版本\n- 导语：这套工具在实际修改 Glimmer 的过程中持续打磨，第一版接入 Claude Code 后，完成了 Glimmer V23 九个核心区域的持续修改，并按区域完整保留了历次版本。\n- 数.1值：9 块\n- 数.1注：真实修改区域\n- 数.2值：21 版\n- 数.2注：按块保留历史版本\n- 数.3值：18 天\n- 数.3注：14 次真实代码提交\n- 数.4值：0 次\n- 数.4注：改完覆写或草稿丢失\n- 档.标：Glimmer V23 九块真实版本墙档案\n- 档.文：左侧九块档案涵盖收藏仓库底色对照、主任务卡改为翻页样式、11 月 5 日满屏大脑封面实录、底部汇总栏微调等真实修改记录。每一块均保留历次版本，悬停后按左右方向键即可在原处对比切回。\n- 引.标：接下来展开设计过程\n- 引.文：后五页从做 Glimmer 时遇到的具体问题出发，说明这套工具是如何在真实使用中一步步迭代、取舍与收拢成型的。\n- 页脚.左：Spot · 真实结果\n- 页脚.右：02 / 07\n\n## gg05｜Spot 05｜范围识别\n- 页签.组：Spot\n- 页签.名：范围识别\n- 标题：整排封面误换成大脑插画后，改用三层语义吸附与同类范围确认\n- 导语：11 月 5 日在 Glimmer 收藏页测试图片替换时，我原本只想换单张封面，手动拉框却选住了整排列表容器，导致整片封面被换成大脑插画。**新版改为按页面语义自动吸附选区，并在提交前明确范围。**\n- 事.标：11 月 5 日真实误改：1×1 意图与 4×3 容器错位\n- 事.文：仅靠手动拉虚线框，设计师心里想的是单张卡片，代码实际选中的是外层的整排网格容器，意图和选区边界出现了偏差。\n- 事.注：11 月 5 日自用录屏：选框覆盖整排收藏列表，右侧栏记为「8 小红书 · 封面换大脑插画」\n- 层.1标：点击图文选单元，点击留白退一层选区块\n- 层.1文：系统按整页、区块、设计单元三层理解页面结构。光标落在图文上直接吸附到设计单元，移到留白处自动扩大到所在区块，框线紧贴真实内容边缘。\n- 层.2标：识别出同类卡片，输入卡顶部提供明确选项\n- 层.2文：四张配图结构相同，输入卡第一行显示层级路径，并直接提供「只改这一张」和「4 张都改」两个选项，由设计师明确决定作用范围。\n- 图注：交互演示：点击「主视觉」留白处或切换输入卡中的「只改这一张 / 4 张都改」，观察选区实时变化\n- 页脚.左：Spot · 范围识别\n- 页脚.右：03 / 07\n\n## gg06｜Spot 06｜边界校验\n- 页签.组：Spot\n- 页签.名：边界校验\n- 标题：程序自动拦截框外改动，验收队列只保留合规结果\n- 导语：口头提示无法保证 AI 严守边界。选区范围明确之后，Spot 在每次修改完成后自动比对框外区域，**把客观校验交给程序，把效果判断留给设计师。**\n- 左.标：程序负责检查是否越界并自动还原\n- 左.文：第一版虽然具备框外检查，但发现异常只做文字提醒，越界改动仍留在页面上。新版改为自动还原越界改动、不放进验收队列，并在评论串里用自然语言写清哪一处框外元素被连带修改，提供「不改了」和「再试一次」。\n- 右.标：设计师负责判断合规改动的效果\n- 右.文：只有通过框外比对的改动才会进入验收状态，评论串里写明「只动了哪一块、框外多少处未变」。设计师无需反复排查副作用，只需专注判断这一处修改放回整页是否协调。\n- 页脚.左：Spot · 边界校验\n- 页脚.右：04 / 07\n\n## gg08｜Spot 08｜验收决策\n- 页签.组：Spot\n- 页签.名：验收决策\n- 标题：放弃独立并排对比页，回到页面原处逐条判断四处改动\n- 导语：我曾把改前改后移入独立页面左右并排对比，最终还是迁回页面原处，以贴边评论串的形式逐条决定留下或退回。\n- 弃.标：为什么放弃 11 月 9 日的独立并排对比页\n- 弃.文：独立并排页面虽然方便观察局部变化，但被修改的区域脱离了完整页面，很难判断它和上下模块的间距、层级是否协调。回到原处直接切换改前改后，既能看清细节，也能在整页语境里做判断。\n- 留.标：四处改动，逐条决定留三处、退一处\n- 留.文：Cursor 等工具在浏览器预览里目前只支持整批应用或整批撤销，逐处取舍需要回到代码视图。Spot 在页面原处为每一处改动保留独立评论串，一轮审完后，底部工具条明确汇总「留下 3 处，退回 1 处」。\n- 比.左标：Cursor 浏览器预览顶栏\n- 比.左文：页面层仅支持整批应用或整批撤销\n- 比.右标：Spot 底部验收条\n- 比.右文：支持逐条留退，并实时汇总「留下 3 处，退回 1 处」\n- 页脚.左：Spot · 验收决策\n- 页脚.右：05 / 07\n\n## gg10｜Spot 10｜复盘与延伸\n- 页签.组：Spot\n- 页签.名：复盘与延伸\n- 标题：核对一条旧规则的原始意图，并由此引出下一个项目 Riff\n- 导语：在工具持续迭代的过程中，一条 10 月定下的旧规范意外拦截了 11 月的新设计。查清这条规则的原始背景后，不仅解决了当前方案冲突，也直接促成了下一个项目 Riff。\n- 旧.标：10 月 21 日旧规则背景\n- 旧.文：早期版本弹出大段长回复气泡、压住底部按钮，因此定下「工具不能挡住页面」的规则。\n- 新.标：11 月 20 日方案冲突\n- 新.文：参照 Figma 将输入框改为贴边浮层时，Claude 依据旧规则直接否决了新方案且未询问我。\n- 决.标：解决方式 · 区分短输入与长内容\n- 决.文：核对原始记录后，我将短输入和长内容拆开处理：写一句修改意见用贴边浮层，写完即收起；修改说明、长回复与全页列表进挤开页面的右侧栏，既不遮挡操作，又贴近修改位置。\n- 延.标：衔接下一项目 · Riff\n- 延.文：这次冲突说明，当 AI 持有历史规则时，很容易在未经确认的情况下否决设计师的新判断。为了让 AI 在动手前先把旧规则与新方案的冲突列出来给设计师确认，我接着开发了下一个项目 Riff。\n- 页脚.左：Spot · 复盘与延伸\n- 页脚.右：06 / 07\n\n\n## gg11｜Spot 11｜产品完整面貌\n- 页签.组：Spot\n- 页签.名：产品完整面貌\n- 标题：从圈选、守界到原处逐条验收，整套 Spot 在一个工作界面里闭环\n- 导语：工具直接附着在运行中的目标页面上，按需展开右侧栏与贴边评论串，不打断浏览也能把每条改动管到底。点击右上状态切换，可完整体验四个工作态。\n- 页脚.左：Spot · 产品完整面貌\n- 页脚.右：07 / 07\n\n## wb01｜Riff 01｜项目概览（一图一句开场）\n\n- 页签.组：项目概览\n- 页签.名：Riff\n- 标题：让一个人做的产品，也能用上成熟团队的设计经验\n- 导语.1：**把成熟产品的流程、布局和交互整理成可供 AI 参考的方案。**用户比较并参与关键选择，再把确认的决定交给 AI 实现。\n- 元.名：Riff｜AI 设计工作流\n- 元.角：2026.11 · 产品设计 / 交互设计 / 代码实跑可交互原型\n- 元.合：设计工作流梳理与交互共创\n- 图注：成熟产品参考 → Riff 比较 → 关键选择 → 最终真实界面\n- 页脚.左：Riff · 项目概览\n- 页脚.右：01 / 08\n\n## wb02｜Riff 02｜设计亮点（一图一句三方案并排）\n\n- 页签.组：设计亮点\n- 页签.名：Riff\n- 标题：写代码之前，先看看优秀产品会怎么设计\n- 导语：AI 先从成熟产品拉出几种做法并排比较，每项附真实参考与推荐理由，人选定后再进入实现。\n- 页脚.左：Riff · 设计亮点\n- 页脚.右：02 / 08\n\n## wb04｜Riff 04｜设计策略（六步看得见的选择）\n\n- 页签.组：设计策略\n- 页签.名：Riff\n- 标题：把产品设计，变成一连串看得见的选择\n- 导语：把设计整理为六步可视选择，背后连接四层成熟产品参考库；AI 搜索整理方案，人拍板关键决定，步步收敛为真实界面。\n- 页脚.左：Riff · 设计策略\n- 页脚.右：03 / 08\n\n## wb05｜Riff 05｜设计方法（跨产品设计单元迁移）\n\n- 页签.组：设计方法\n- 页签.名：Riff\n- 标题：做收藏导入，也可以参考钱包 App 的交互\n- 导语：把成熟产品的交互拆成**「设计单元」**，保留组织方式与状态变化，就能跨品类重组到完全不同的产品中。\n- 页脚.左：Riff · 设计方法\n- 页脚.右：04 / 08\n\n## wb07｜Riff 07｜设计亮点（冲突裁决与三种空间解法）\n\n- 页签.组：设计亮点\n- 页签.名：Riff\n- 标题：新方案和旧要求有冲突，把三种解法摆出来\n- 导语：当新方案与过去的规则发生冲突，Riff 会把旧要求、冲突原因和可选的空间解法一起摆出来，交给用户决定。\n- 方案1：继续使用侧栏输入，不浮在页面上。\n- 方案2：输入框与 AI 回复都浮在页面上。\n- 方案3：点击位置短输入，长回复与意见列表放侧栏。\n- 收尾句：用户选定处理方式后，Riff 记录这项决定并解锁提交，再继续后面的设计。\n- 页脚.左：Riff · 设计亮点\n- 页脚.右：05 / 08\n\n## wb09｜Riff 09｜设计亮点（成品可交互溯源出处）\n\n- 页签.组：设计亮点\n- 页签.名：Riff\n- 标题：点开一块界面，就能看到它借鉴了什么\n- 导语：选中成品里的任意区域，旁边立刻展开它的参考产品与留改记录，并可一键回到第 4 步修改。\n- 页脚.左：Riff · 设计亮点\n- 页脚.右：06 / 08\n\n## wb11｜Riff 11｜结果与验证（用 Riff 重构自己）\n\n- 页签.组：结果与验证\n- 页签.名：Riff\n- 标题：用 Riff，把 Riff 重新设计了一遍\n- 导语：用这套六步方法反过来改 Riff 自己，完成 4 组同视口改版，并在 2 个真实任务下通过全部状态检查。\n- 指标1：组同视口改版对照\n- 指标2：个真实产品任务\n- 指标3：个界面状态检查\n- 页脚.左：Riff · 结果与验证\n- 页脚.右：07 / 08\n\n## wb12｜Riff 12｜产品完整面貌\n\n- 页签.组：产品完整面貌\n- 页签.名：Riff\n- 标题：从单聚焦总览到成品逐块溯源，Riff 自举二版完整面貌\n- 导语：全部界面均由真实代码原型跑通并经过自举二版升级：拿掉空置右栏，把空间还给方案比较、双向拆解与成品回溯。点击左侧五步可逐屏检视完整产品。\n- 页脚.左：Riff · 产品完整面貌\n- 页脚.右：08 / 08\n\n## lm01｜Dew 01｜项目概览\n\n  画面：满幅黑底实时渲染舞台（Apple Music 原版四段完整循环）+ 底部 1:1 胶囊播放条 + 0.0–4.0 s 四段帧轨 + 极轻来源信息。\n- 页签.组：Dew\n- 页签.名：项目概览\n- 标题：让 Logo 拥有一段会流动的品牌开场\n- 副标题：让品牌标志在液态玻璃中流动、折射、重新成形，**用四秒钟完成一次令人印象深刻的亮相。**\n- 简介：Dew 是一款用 WebGL2 实时渲染的网页工具。上传 Logo，系统自动调整构图与色散，选择液体强度、节奏和画幅即可在浏览器里实时预览并导出品牌片头。\n- 来源：受 Apple Music《Made by Sound》启发的动效与交互实验 · 浏览器实跑可交互网页工具\n- 四段.1：图标\n- 四段.2：液滴\n- 四段.3：字标\n- 四段.4：落定\n- 页脚.左：Dew · 项目概览\n- 页脚.右：01 / 07\n\n## lm02｜Dew 02｜设计发现\n\n  画面：左栏极简发现说明 + 左下完整 0.55–3.20 s 实测联系表凭证；右栏无框裸排 2.05 s 五行实测对照（music → nova → orbit → acme → 放大调整后的 acme），末行高亮验证瞬间。\n- 页签.组：Dew\n- 页签.名：设计发现\n- 标题：彩边好不好看，关键在 Logo 与透镜的位置\n- 正文1：复刻 Apple Music 的液态片头后，我开始尝试替换不同形状的 Logo。对比 music、nova、orbit 和 acme 时发现，Logo 越接近透镜弯曲最明显的区域，边缘越容易出现丰富的折射色彩。\n- 正文2：把短字标 acme 调整到接近透镜边缘后，两端立刻出现了漂亮的彩边。**不同形状的 Logo，需要不同的构图，才能发挥这套液态效果的魅力。**\n- 列表.标：跨形状实测 · 2.05 s 同一时刻对照\n- 行1.名：music（原片）\n- 行1.态：进入高曲率边缘 · 彩边丰富\n- 行2.名：nova\n- 行2.态：落在透镜中央 · 几乎无彩边\n- 行3.名：orbit\n- 行3.态：落在透镜中央 · 几乎无彩边\n- 行4.名：acme\n- 行4.态：落在透镜中央 · 几乎无彩边\n- 行5.名：acme（调整位置）\n- 行5.态：贴近透镜边缘 · 彩边恢复\n- 角落.注：0.55–3.20 s 完整实验联系表，框选处对应右侧 2.05 s 一列。\n- 页脚.左：Dew · 设计发现\n- 页脚.右：02 / 07\n\n## lm03｜Dew 03｜核心设计\n\n  画面：专属「自动构图」视觉展示页。左区展示短字标构图调整前后与液滴明暗均衡对照；右区展示同一品牌（Grok）2.30 s 液化高潮与 3.20 s 清晰落定双大图；角落嵌真实 OpenAI 处理回执卡并配短标「自动处理的每一步，用户都看得见」。\n- 页签.组：Dew\n- 页签.名：核心设计\n- 标题：把构图交给程序，让每个 Logo 呈现更好的液态效果\n- 导语：上传 Logo 后，Dew 会根据图形的形状和大小，**自动寻找合适的折射构图。**\n- 01.标：让短字标也拥有丰富的彩边\n- 01.文：程序会自动比较不同尺寸下的彩边与亮部面积。遇到较短的字标时，优先调整透镜尺寸让文字更接近弯曲边缘，同时挑选明暗均衡的液滴采样位置，保留品牌原有比例。\n- 02.标：动画可以大胆变化，品牌形状要准确落定\n- 02.文：液化阶段让图形充分接触透镜，产生丰富的形变与折射；到了片尾，Logo 逐渐恢复正常的比例与位置，动的时候足够精彩，停下来依然是品牌本来的样子。\n- 回执.注：自动处理的每一步，用户都看得见。\n- 左图.左：2.05 s · 调整前 / 后\n- 左图.右：1.60 s · 明暗均衡液滴\n- 右图.左：2.30 s · 液化色散高潮\n- 右图.右：3.20 s · 品牌清晰落定\n- 页脚.左：Dew · 核心设计\n- 页脚.右：03 / 07\n\n## lm04｜Dew 04｜设计策略\n\n  画面：强烈视觉反差页。左侧以巨型数字「135 → 3」与极简底层参数结构呈现复杂协调关系；右侧独占 1:1 代码重构的真实 Dew 控制台（OpenAI 回执卡 + 液体强度、节奏、画幅三项可交互选项）。\n- 页签.组：Dew\n- 页签.名：设计策略\n- 标题：135 个底层参数，留给用户的只有三个选择\n- 导语：一段四秒的液态动画背后需要协调形变、色散、旋转、高光和运动节奏。我把 71 项外观参数和 64 项过渡参数留在程序里，**只开放三个用户容易理解的选择。**\n- 项1.标：液体强度\n- 项1.文：想要轻盈的流动，还是更强烈的形变与折射？\n- 项2.标：节奏\n- 项2.文：想让动画舒缓地展开，还是更有力量地完成？\n- 项3.标：画幅\n- 项3.文：片头最终用在横屏、方形还是竖屏画面里？\n- 收尾：用户选择想要的效果，程序负责协调背后的参数，每一次调整都能直接在预览中看到。\n- 控.上：系统自动处理 · 写进回执卡\n- 控.下：留给用户的三个选择\n- 页脚.左：Dew · 设计策略\n- 页脚.右：04 / 07\n\n## lm07｜Dew 07｜视觉实现\n\n  画面：上半左右巨幅 2.20 s 旧算法直边色块 vs 新算法曲面折射微距对比（vercel）；下半交互式 5 步逐层关闭排查序列，亲眼展示删掉多余贴层后底层的液体弧度。\n- 页签.组：Dew\n- 页签.名：视觉实现\n- 标题：让彩虹色散，真正顺着液体流动\n- 导语：Apple Music 原片最迷人的地方，是颜色会随液体一起弯曲扭转。我逐层关掉后期贴层确认底层弧度后，**改写色散算法让各波长穿过同一片曲面折射。**\n- 旧.标：旧算法 · 沿半径直线偏移\n- 旧.文：字形本身已经弯曲，但沿半径平移颜色与外加贴层在字端形成平直色块，割裂了液体质感。\n- 新.标：新算法 · 共用同一液面折射\n- 新.文：删除多余的颜色贴层，让不同波长的光经过同一片弯曲液面折射，液面在哪里拱起，彩虹就在哪里弯曲。\n- 拆层.标：逐层关闭排查（2.05 s / 2.40 s / 2.60 s）\n- 拆层.文：点击右上开关逐层关闭后期效果，直观看到底层字形本身的液体弧度。\n- 页脚.左：Dew · 视觉实现\n- 页脚.右：05 / 07\n\n## lm09｜Dew 09｜成果与验证\n\n  画面：纯正向高燃产品展墙收尾。顶部三大实测数字（9 / 10、613 ms、≤ 0.25 px）；左侧 10 组英文不同形状 Logo 与开源版 2.3 s 默认对照矩阵（高亮 fold 与 volt）；右侧四套知名 AI 品牌（OpenAI、Claude、Gemini、Grok）液态成片展墙与横/方/竖三画幅 H.264 导出验证。\n- 页签.组：Dew\n- 页签.名：成果与验证\n- 标题：10 组 Logo 实测，让液态开场适应更多品牌形状\n- 导语：用 10 组不同形状的 Logo 与开源默认配置对照，并完成横屏、方形、竖屏三种画幅的 H.264 视频导出验证，让这套液态效果成为真正可用的品牌开场素材。\n- 数1.值：9 / 10\n- 数1.名：字标段彩边面积更大（2.3 s）\n- 数2.值：613 ms\n- 数2.名：平均 Logo 处理时间\n- 数3.值：≤ 0.25 px\n- 数3.名：末帧 Logo 位置偏移\n- 展墙.标：多品牌实时成片展示 · 横屏 / 方形 / 竖屏 H.264 导出已验证\n- 图注：10 组不同形状 Logo 在 2.3 s 同一时刻与开源默认配置的对照，短字标（fold 7.3 → 19.9、volt 2.9 → 23.1）彩边改善尤为明显。\n- 页脚.左：Dew · 成果与验证\n- 页脚.右：06 / 07\n\n\n## lm10｜Dew 10｜产品完整面貌\n\n  画面：全屏 1:1 代码重构的完整 Dew 桌面端工作台实景。左侧暗房点阵画布承载真实 60fps WebGL2 实时渲染舞台（支持横屏/方形/竖屏画幅实时切换与底部胶囊播放条），右侧完整控制台集成品牌回执卡、换个示例（Apple Music / OpenAI / Claude / Gemini / Grok 实时切换）、字体、液体强度、节奏与原位三态导出按钮。\n- 页签.组：Dew\n- 页签.名：产品完整面貌\n- 标题：从拖进 Logo 到导出片头，整个工具在一个画面里跑完\n- 导语：左屏实时渲染 60 帧液态预览，右栏只保留三个直观选择与原位导出。点击画面里的示例、强度、画幅或导出，可直接体验完整工具的真实交互。\n- 页脚.左：Dew · 产品完整面貌\n- 页脚.右：07 / 07\n\n## gym01｜WE ARE GYM 01｜项目概览与方向取舍\n\n- 页签.组：实体交互装置\n- 页签.名：WE ARE GYM\n- 标题：把跳跃变成声音的实体蹦床装置\n- 导语：德国基尔 3 个月团队落地项目，以蹦床为媒介，把身体跳跃转化为实时声音反馈。**作品在学校外接展馆连续展出 3 个月，之后受邀参加 Halle 的 Silbersalz Festival 26 并展出。**\n- 元.1标：项目性质\n- 元.1值：具身交互装置 · 团队 3 个月\n- 元.2标：展出记录\n- 元.2值：外接展馆 3 个月 · Silbersalz Festival 26\n- 元.3标：我的参与\n- 元.3值：交互设计 · Arduino · 搭建落地\n- 漏斗.标：前两个月同步试了三个感官，最后一个月只留下听觉\n- 漏斗.述：三个月展期里，能零穿戴、零门槛稳定运行的方案，才最适合公开展馆。\n- 感1.名：视觉 · 光影形变\n- 感1.态：淘汰\n- 感1.因：开放展厅环境光复杂，光影反馈弱\n- 感2.名：触觉 · 模拟风感\n- 感2.态：淘汰\n- 感2.因：长期高频使用维护成本高、存在隐患\n- 感3.名：听觉 · 高度与冲击声\n- 感3.态：保留\n- 感3.因：站上去就能玩，稳定撑住 3 个月客流\n- 筛.标：落地约束筛选\n- 筛.文：3 个月展期 · 预算 / 场馆安全与稳定性\n- 终.眉：FINAL DIRECTION\n- 终.标：纯听觉增强体验\n- 终.文：零穿戴、零屏幕，只靠声音回应身体高度与重量。\n- 切1：装置全景\n- 切2：蹦床细节\n- 图注：实体运行装置 · 顶置音响与定制蹦床\n- 页脚.左：WE ARE GYM · 项目概览\n- 页脚.右：01 / 03\n\n## gym02｜WE ARE GYM 02｜听觉增强机制\n\n- 页签.组：听觉增强\n- 页签.名：WE ARE GYM\n- 标题：跳得越高，音调越高，落地越响\n- 导语：去掉屏幕与穿戴设备，**只靠高度音阶与落地鼓声两条实时映射**，让体验者听见自己每一次起跳的幅度与重量。\n- 控.标：点击切换 5 档跳跃高度\n- 规1.标：跳得越高，音调越高\n- 规1.文：划分 5 个高度档位依次触发音阶，让上升过程直接可听。\n- 规2.标：跳得越高，落地鼓声越响\n- 规2.文：把落回蹦床时的冲击力转成鼓声音量，形成完整节奏闭环。\n- 链.标：硬件与音频实时链路\n- 链.注：用 AI 辅助编写 Arduino 交互代码跑通实体联调\n- 节1.标：高度与冲击传感\n- 节1.文：实时捕捉腾空高度与落点冲击\n- 节2.标：Arduino 信号分档\n- 节2.文：AI 辅助写代码，划分 5 档高度与冲击阈值\n- 节3.标：Ableton Live 发声\n- 节3.文：顶置音响实时输出音阶与落地鼓声\n- 测1.标：手部传感联调 · 5 档高度触发音轨\n- 测1.文：用手在传感器上方上下移动模拟起跳高度，逐档核对 Arduino 串口信号与 Ableton Live 音轨切换的延迟。\n- 测2.标：实机跳跃采集 · 落地冲击波形校准\n- 测2.文：直接站上蹦床连续起跳，对照屏幕实时波形校准不同体重观众的落地阈值，保证轻跳有回响、高跳更有层次。\n- 页脚.左：WE ARE GYM · 听觉增强\n- 页脚.右：02 / 03\n\n## gym03｜WE ARE GYM 03｜制作与展出\n\n- 页签.组：制作与展出\n- 页签.名：WE ARE GYM\n- 标题：从木工坊亲手搭起来，撑住三个月真实客流\n- 导语：从选材切割、穿绳组装、刷漆涂装到展馆吊装顶置音响，全程动手把概念做成能长期运行的实体装置。**展期结束后，受邀参展 Halle 的 Silbersalz Festival 26。**\n- 全.标：德国基尔学校外接展馆开幕现场 · 面向公众持续开放三个月\n- 标1：3 个月持续运行\n- 标2：受邀参展 · Silbersalz Festival 26\n- 步1.标：工坊穿绳与框架定位\n- 步1.文：手工装配青蓝弹力绳，校准跳面张力\n- 步2.标：曲面木底座定型\n- 步2.文：藏入线路与传感器，兼顾承重安全\n- 步3.标：现场吊装与声场联调\n- 步3.文：挂起黄色顶置音响，实测声学反馈\n- 步4.标：观众现场零门槛试跳\n- 步4.文：不用穿戴设备，站上去跳立刻有回声\n- 步5.标：联展视觉与周边落地\n- 步5.文：从装置延伸到整场展览的视觉记忆点\n- 页脚.左：WE ARE GYM · 制作与展出\n- 页脚.右：03 / 03\n\n## fm99｜结尾｜联系我\n\n- 标题：谢谢看到这里，期待和你聊聊\n- 副标：四个项目对应的核心能力，都在这张总览里。\n- 电话：137 2075 6462\n- 邮箱：13720756462@163.com\n- 意向：可实习 6 个月及以上 · 杭州 / 北上深 / 港澳\n- 页脚.左：陈思臻 · AI 产品交互设计作品集\n- 页脚.右：END\n";
;
// 文案字典（窝窝作品集 10-22 定下的写法，10-24 提升进起始项目）：页面上的字都放在 文案字典.md，HTML 只写键名。
// 写法：<h1 class="pf-title" data-copy="04.标题"></h1>
// 字典：「## 04｜超级岛 04｜转折」开一页（页号｜画板名｜版式），下面每行「- 键：值」。值里 **粗体** 会变成 <b>。
// 好处：全书的字在一个文件里，能一口气读完检查故事、算字数（pf copy-check），盲读测试也靠 data-copy 认出「作品集说的话」。
// 单文件版（pf html）把字典放进 window.__COPY_MD，这里就不再去读文件。
// 字典里没有的键，页面上显示红字「缺文案：键名」，pf scan 会查出来。
(function () {
  if (window.Copy) return;
  let md = window.__COPY_MD;
  if (md == null) {
    const x = new XMLHttpRequest();
    x.open('GET', '文案字典.md', false);   // 同步读：页面装进来之前字典必须在
    x.send();
    md = x.status === 200 ? x.responseText : '';
  }
  const dict = {};
  let page = null;
  for (const line of md.split('\n')) {
    const h = line.match(/^##\s+([^｜\s]+)｜/);
    if (h) { page = h[1]; continue; }
    const m = line.match(/^-\s+([^：]+)：(.*)$/);
    if (page && m) dict[page + '.' + m[1].trim()] = m[2].trim();
  }
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const html = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  // 标题只在词和词之间换行：浏览器自带的 Intl.Segmenter（ICU 中文词典）切词，词之间插零宽空格，
  // 配合 levels.css 里的 word-break: keep-all。标点、后引号前面不插，开引号后面不插，它们就不会落到行首或留在行尾。
  // .pf-keep：正文段落也想只在词之间换行时加这个类。词典不认的词（窝窝那次是「材质」）还是会被拆开，改措辞。
  const TITLE = '.pf-title, .bk-open-title, .bk-say, .apple-h1, .apple-h2, .pf-keep';
  const SEG = window.Intl && Intl.Segmenter ? new Intl.Segmenter('zh-Hans', { granularity: 'word' }) : null;
  const NO_BEFORE = /^[，。、；：？！」』》）”’,.;:?!)\s]/, NO_AFTER = /[「『《（“‘(\s]$/;
  const words = (t) => {
    let out = '', prev = '';
    for (const { segment } of SEG.segment(t)) {
      if (out && !NO_BEFORE.test(segment) && !NO_AFTER.test(prev)) out += '​';
      out += segment; prev = segment;
    }
    return out;
  };
  // 先按加粗记号 ** 切开，各段分别切词；记号前后能不能断，看记号两边真正的字
  const phrase = (el, s) => {
    if (!SEG || !el.matches(TITLE)) return s;
    const parts = s.split('**');
    let out = words(parts[0]);
    for (let i = 1; i < parts.length; i++) {
      const t = words(parts[i]);
      const ok = out && t && !NO_BEFORE.test(t) && !NO_AFTER.test(out);
      out += (ok ? '​' : '') + '**' + t;
    }
    return out;
  };
  const fill = (root) => {
    root.querySelectorAll('[data-copy]').forEach((el) => {
      const k = el.dataset.copy;
      if (k in dict) el.innerHTML = html(phrase(el, dict[k]));
      else { el.textContent = '缺文案：' + k; el.style.color = '#d00'; }
    });
  };
  window.Copy = { dict, fill, get: (k) => dict[k] };
  // 页面是 kit 后装进来的：一出现就填字，赶在入场动画之前
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => {
    if (n.nodeType !== 1) return;
    if (n.matches && n.matches('[data-copy]')) fill(n.parentNode || n);
    else if (n.querySelectorAll) fill(n);
  }))).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => fill(document));
})();
;
// 每页的页眉：左边项目名，右边「这个项目的第几页 / 共几页」。从 index.html 的 data-project 算，页面里不写（窝窝作品集的写法）。
// 页面里放一个空的 <div class="cm-bar"></div>，这里填进去。加页、删页、调顺序后页码自动对。
(function () {
  if (window.BookBar) return;
  window.BookBar = true;
  const fill = () => {
    const pgs = [...document.querySelectorAll('.pg')];
    const total = {}, seen = {};
    pgs.forEach((p) => { total[p.dataset.project] = (total[p.dataset.project] || 0) + 1; });
    pgs.forEach((p) => {
      const proj = p.dataset.project; seen[proj] = (seen[proj] || 0) + 1;
      const bar = p.querySelector('.cm-bar');
      if (!bar || bar.dataset.done) return;
      const n = String(seen[proj]).padStart(2, '0'), t = String(total[proj]).padStart(2, '0');
      bar.innerHTML = `<span class="pf-meta">${proj}</span><span class="pf-meta"><span class="pf-num">${n}</span> / ${t}</span>`;
      bar.dataset.done = '1';
    });
  };
  new MutationObserver(fill).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', fill);
})();
;
/*!
 * GSAP 3.15.0
 * https://gsap.com
 * 
 * @license Copyright 2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle, jack@greensock.com
 */

!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t=t||self).window=t.window||{})}(this,function(e){"use strict";function _inheritsLoose(t,e){t.prototype=Object.create(e.prototype),(t.prototype.constructor=t).__proto__=e}function _assertThisInitialized(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function r(t){return"string"==typeof t}function s(t){return"function"==typeof t}function t(t){return"number"==typeof t}function u(t){return void 0===t}function v(t){return"object"==typeof t}function w(t){return!1!==t}function x(){return"undefined"!=typeof window}function y(t){return s(t)||r(t)}function R(t){return(i=bt(t,ht))&&Fe}function S(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")}function T(t,e){return!e&&console.warn(t)}function U(t,e){return t&&(ht[t]=e)&&i&&(i[t]=e)||ht}function V(){return 0}function ga(t){var e,r,i=t[0];if(v(i)||s(i)||(t=[t]),!(e=(i._gsap||{}).harness)){for(r=yt.length;r--&&!yt[r].targetTest(i););e=yt[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new Xt(t[r],e)))||t.splice(r,1);return t}function ha(t){return t._gsap||ga(Pt(t))[0]._gsap}function ia(t,e,r){return(r=t[e])&&s(r)?t[e]():u(r)&&t.getAttribute&&t.getAttribute(e)||r}function ja(t,e){return(t=t.split(",")).forEach(e)||t}function ka(t){return Math.round(1e5*t)/1e5||0}function la(t){return Math.round(1e7*t)/1e7||0}function ma(t,e){var r=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),"+"===r?t+i:"-"===r?t-i:"*"===r?t*i:t/i}function na(t,e){for(var r=e.length,i=0;t.indexOf(e[i])<0&&++i<r;);return i<r}function oa(){var t,e,r=pt.length,i=pt.slice(0);for(_t={},t=pt.length=0;t<r;t++)(e=i[t])&&e._lazy&&(e.render(e._lazy[0],e._lazy[1],!0)._lazy=0)}function pa(t){return!!(t._initted||t._startAt||t.add)}function qa(t,e,r,i){pt.length&&!I&&oa(),t.render(e,r,i||!!(I&&e<0&&pa(t))),pt.length&&!I&&oa()}function ra(t){var e=parseFloat(t);return(e||0===e)&&(t+"").match(ot).length<2?e:r(t)?t.trim():t}function sa(t){return t}function ta(t,e){for(var r in e)r in t||(t[r]=e[r]);return t}function wa(t,e){for(var r in e)"__proto__"!==r&&"constructor"!==r&&"prototype"!==r&&(t[r]=v(e[r])?wa(t[r]||(t[r]={}),e[r]):e[r]);return t}function xa(t,e){var r,i={};for(r in t)r in e||(i[r]=t[r]);return i}function ya(t){var e=t.parent||L,r=t.keyframes?function _setKeyframeDefaults(i){return function(t,e){for(var r in e)r in t||"duration"===r&&i||"ease"===r||(t[r]=e[r])}}(K(t.keyframes)):ta;if(w(t.inherit))for(;e;)r(t,e.vars.defaults),e=e.parent||e._dp;return t}function Aa(t,e,r,i,n){void 0===r&&(r="_first"),void 0===i&&(i="_last");var a,s=t[i];if(n)for(a=e[n];s&&s[n]>a;)s=s._prev;return s?(e._next=s._next,s._next=e):(e._next=t[r],t[r]=e),e._next?e._next._prev=e:t[i]=e,e._prev=s,e.parent=e._dp=t,e}function Ba(t,e,r,i){void 0===r&&(r="_first"),void 0===i&&(i="_last");var n=e._prev,a=e._next;n?n._next=a:t[r]===e&&(t[r]=a),a?a._prev=n:t[i]===e&&(t[i]=n),e._next=e._prev=e.parent=null}function Ca(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0}function Da(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var r=t;r;)r._dirty=1,r=r.parent;return t}function Fa(t,e,r,i){return t._startAt&&(I?t._startAt.revert(ft):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))}function Ha(t){return t._repeat?wt(t._tTime,t=t.duration()+t._rDelay)*t:0}function Ja(t,e){return(t-e._start)*e._ts+(0<=e._ts?0:e._dirty?e.totalDuration():e._tDur)}function Ka(t){return t._end=la(t._start+(t._tDur/Math.abs(t._ts||t._rts||q)||0))}function La(t,e){var r=t._dp;return r&&r.smoothChildTiming&&t._ts&&(t._start=la(r._time-(0<t._ts?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ka(t),r._dirty||Da(r,t)),t}function Ma(t,e){var r;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(r=Ja(t.rawTime(),e),(!e._dur||Mt(0,e.totalDuration(),r)-e._tTime>q)&&e.render(r,!0)),Da(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(r=t;r._dp;)0<=r.rawTime()&&r.totalTime(r._tTime),r=r._dp;t._zTime=-q}}function Na(e,r,i,n){return r.parent&&Ca(r),r._start=la((t(i)?i:i||e!==L?Ot(e,i,r):e._time)+r._delay),r._end=la(r._start+(r.totalDuration()/Math.abs(r.timeScale())||0)),Aa(e,r,"_first","_last",e._sort?"_start":0),xt(r)||(e._recent=r),n||Ma(e,r),e._ts<0&&La(e,e._tTime),e}function Oa(t,e){return(ht.ScrollTrigger||S("scrollTrigger",e))&&ht.ScrollTrigger.create(e,t)}function Pa(t,e,r,i,n){return Ht(t,e,n),t._initted?!r&&t._pt&&!I&&(t._dur&&!1!==t.vars.lazy||!t._dur&&t.vars.lazy)&&f!==It.frame?(pt.push(t),t._lazy=[n,i],1):void 0:1}function Ua(t,e,r,i){var n=t._repeat,a=la(e)||0,s=t._tTime/t._tDur;return s&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=n?n<0?1e10:la(a*(n+1)+t._rDelay*n):a,0<s&&!i&&La(t,t._tTime=t._tDur*s),t.parent&&Ka(t),r||Da(t.parent,t),t}function Va(t){return t instanceof Gt?Da(t):Ua(t,t._dur)}function Ya(e,r,i){var n,a,s=t(r[1]),o=(s?2:1)+(e<2?0:1),u=r[o];if(s&&(u.duration=r[1]),u.parent=i,e){for(n=u,a=i;a&&!("immediateRender"in n);)n=a.vars.defaults||{},a=w(a.vars.inherit)&&a.parent;u.immediateRender=w(n.immediateRender),e<2?u.runBackwards=1:u.startAt=r[o-1]}return new te(r[0],u,r[1+o])}function Za(t,e){return t||0===t?e(t):e}function _a(t,e){return r(t)&&(e=ut.exec(t))?e[1]:""}function cb(t,e){return t&&v(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&v(t[0]))&&!t.nodeType&&t!==h}function fb(r){return r=Pt(r)[0]||T("Invalid scope")||{},function(t){var e=r.current||r.nativeElement||r;return Pt(t,e.querySelectorAll?e:e===r?T("Invalid scope")||a.createElement("div"):r)}}function gb(t){return t.sort(function(){return.5-Math.random()})}function hb(t){if(s(t))return t;var p=v(t)?t:{each:t},_=jt(p.ease),m=p.from||0,g=parseFloat(p.base)||0,y={},e=0<m&&m<1,T=isNaN(m)||e,b=p.axis,w=m,x=m;return r(m)?w=x={center:.5,edges:.5,end:1}[m]||0:!e&&T&&(w=m[0],x=m[1]),function(t,e,r){var i,n,a,s,o,u,h,l,f,c=(r||p).length,d=y[c];if(!d){if(!(f="auto"===p.grid?0:(p.grid||[1,X])[1])){for(h=-X;h<(h=r[f++].getBoundingClientRect().left)&&f<c;);f<c&&f--}for(d=y[c]=[],i=T?Math.min(f,c)*w-.5:m%f,n=f===X?0:T?c*x/f-.5:m/f|0,l=X,u=h=0;u<c;u++)a=u%f-i,s=n-(u/f|0),d[u]=o=b?Math.abs("y"===b?s:a):$(a*a+s*s),h<o&&(h=o),o<l&&(l=o);"random"===m&&gb(d),d.max=h-l,d.min=l,d.v=c=(parseFloat(p.amount)||parseFloat(p.each)*(c<f?c-1:b?"y"===b?c/f:f:Math.max(f,c/f))||0)*("edges"===m?-1:1),d.b=c<0?g-c:g,d.u=_a(p.amount||p.each)||0,_=_&&c<0?Yt(_):_}return c=(d[t]-d.min)/d.max||0,la(d.b+(_?_(c):c)*d.v)+d.u}}function ib(i){var n=Math.pow(10,((i+"").split(".")[1]||"").length);return function(e){var r=la(Math.round(parseFloat(e)/i)*i*n);return(r-r%1)/n+(t(e)?0:_a(e))}}function jb(h,e){var l,f,r=K(h);return!r&&v(h)&&(l=r=h.radius||X,h.values?(h=Pt(h.values),(f=!t(h[0]))&&(l*=l)):h=ib(h.increment)),Za(e,r?s(h)?function(t){return f=h(t),Math.abs(f-t)<=l?f:t}:function(e){for(var r,i,n=parseFloat(f?e.x:e),a=parseFloat(f?e.y:0),s=X,o=0,u=h.length;u--;)(r=f?(r=h[u].x-n)*r+(i=h[u].y-a)*i:Math.abs(h[u]-n))<s&&(s=r,o=u);return o=!l||s<=l?h[o]:e,f||o===e||t(e)?o:o+_a(e)}:ib(h))}function kb(t,e,r,i){return Za(K(t)?!e:!0===r?!!(r=0):!i,function(){return K(t)?t[~~(Math.random()*t.length)]:(r=r||1e-5)&&(i=r<1?Math.pow(10,(r+"").length-2):1)&&Math.floor(Math.round((t-r/2+Math.random()*(e-t+.99*r))/r)*r*i)/i})}function ob(e,r,t){return Za(t,function(t){return e[~~r(t)]})}function rb(t){return t.replace(tt,function(t){var e=t.indexOf("[")+1,r=t.substring(e||7,e?t.indexOf("]"):t.length-1).split(et);return kb(e?r:+r[0],e?0:+r[1],+r[2]||1e-5)})}function ub(t,e,r){var i,n,a,s=t.labels,o=X;for(i in s)(n=s[i]-e)<0==!!r&&n&&o>(n=Math.abs(n))&&(a=i,o=n);return a}function wb(t){return Ca(t),t.scrollTrigger&&t.scrollTrigger.kill(!!I),t.progress()<1&&At(t,"onInterrupt"),t}function zb(t){if(t)if(t=!t.name&&t.default||t,x()||t.headless){var e=t.name,r=s(t),i=e&&!r&&t.init?function(){this._props=[]}:t,n={init:V,render:_e,add:$t,kill:Te,modifier:ve,rawVars:0},a={targetTest:0,get:0,getSetter:ue,aliases:{},register:0};if(Lt(),t!==i){if(mt[e])return;ta(i,ta(xa(t,n),a)),bt(i.prototype,bt(n,xa(t,a))),mt[i.prop=e]=i,t.targetTest&&(yt.push(i),dt[e]=1),e=("css"===e?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}U(e,i),t.register&&t.register(Fe,i,we)}else Dt.push(t)}function Cb(t,e,r){return(6*(t+=t<0?1:1<t?-1:0)<1?e+(r-e)*t*6:t<.5?r:3*t<2?e+(r-e)*(2/3-t)*6:e)*zt+.5|0}function Db(e,r,i){var n,a,s,o,u,h,l,f,c,d,p=e?t(e)?[e>>16,e>>8&zt,e&zt]:0:Rt.black;if(!p){if(","===e.substr(-1)&&(e=e.substr(0,e.length-1)),Rt[e])p=Rt[e];else if("#"===e.charAt(0)){if(e.length<6&&(e="#"+(n=e.charAt(1))+n+(a=e.charAt(2))+a+(s=e.charAt(3))+s+(5===e.length?e.charAt(4)+e.charAt(4):"")),9===e.length)return[(p=parseInt(e.substr(1,6),16))>>16,p>>8&zt,p&zt,parseInt(e.substr(7),16)/255];p=[(e=parseInt(e.substr(1),16))>>16,e>>8&zt,e&zt]}else if("hsl"===e.substr(0,3))if(p=d=e.match(rt),r){if(~e.indexOf("="))return p=e.match(it),i&&p.length<4&&(p[3]=1),p}else o=+p[0]%360/360,u=p[1]/100,n=2*(h=p[2]/100)-(a=h<=.5?h*(u+1):h+u-h*u),3<p.length&&(p[3]*=1),p[0]=Cb(o+1/3,n,a),p[1]=Cb(o,n,a),p[2]=Cb(o-1/3,n,a);else p=e.match(rt)||Rt.transparent;p=p.map(Number)}return r&&!d&&(n=p[0]/zt,a=p[1]/zt,s=p[2]/zt,h=((l=Math.max(n,a,s))+(f=Math.min(n,a,s)))/2,l===f?o=u=0:(c=l-f,u=.5<h?c/(2-l-f):c/(l+f),o=l===n?(a-s)/c+(a<s?6:0):l===a?(s-n)/c+2:(n-a)/c+4,o*=60),p[0]=~~(o+.5),p[1]=~~(100*u+.5),p[2]=~~(100*h+.5)),i&&p.length<4&&(p[3]=1),p}function Eb(t){var r=[],i=[],n=-1;return t.split(Et).forEach(function(t){var e=t.match(nt)||[];r.push.apply(r,e),i.push(n+=e.length+1)}),r.c=i,r}function Fb(t,e,r){var i,n,a,s,o="",u=(t+o).match(Et),h=e?"hsla(":"rgba(",l=0;if(!u)return t;if(u=u.map(function(t){return(t=Db(t,e,1))&&h+(e?t[0]+","+t[1]+"%,"+t[2]+"%,"+t[3]:t.join(","))+")"}),r&&(a=Eb(t),(i=r.c).join(o)!==a.c.join(o)))for(s=(n=t.replace(Et,"1").split(nt)).length-1;l<s;l++)o+=n[l]+(~i.indexOf(l)?u.shift()||h+"0,0,0,0)":(a.length?a:u.length?u:r).shift());if(!n)for(s=(n=t.split(Et)).length-1;l<s;l++)o+=n[l]+u[l];return o+n[s]}function Ib(t){var e,r=t.join(" ");if(Et.lastIndex=0,Et.test(r))return e=Ft.test(r),t[1]=Fb(t[1],e),t[0]=Fb(t[0],e,Eb(t[1])),!0}function Rb(t){var e=(t+"").split("("),r=Bt[e[0]];return r&&1<e.length&&r.config?r.config.apply(null,~t.indexOf("{")?[function _parseObjectInString(t){for(var e,r,i,n={},a=t.substr(1,t.length-3).split(":"),s=a[0],o=1,u=a.length;o<u;o++)r=a[o],e=o!==u-1?r.lastIndexOf(","):r.length,i=r.substr(0,e),n[s]=isNaN(i)?i.replace(Ut,"").trim():+i,s=r.substr(e+1).trim();return n}(e[1])]:function _valueInParentheses(t){var e=t.indexOf("(")+1,r=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<r?t.indexOf(")",r+1):r)}(t).split(",").map(ra)):Bt._CE&&Nt.test(t)?Bt._CE("",t):r}function Ub(t,e,r,i){void 0===r&&(r=function easeOut(t){return 1-e(1-t)}),void 0===i&&(i=function easeInOut(t){return t<.5?e(2*t)/2:1-e(2*(1-t))/2});var n,a={easeIn:e,easeOut:r,easeInOut:i};return ja(t,function(t){for(var e in Bt[t]=ht[t]=a,Bt[n=t.toLowerCase()]=r,a)Bt[n+("easeIn"===e?".in":"easeOut"===e?".out":".inOut")]=Bt[t+"."+e]=a[e]}),a}function Vb(e){return function(t){return t<.5?(1-e(1-2*t))/2:.5+e(2*(t-.5))/2}}function Wb(r,t,e){function Gm(t){return 1===t?1:i*Math.pow(2,-10*t)*Q((t-a)*n)+1}var i=1<=t?t:1,n=(e||(r?.3:.45))/(t<1?t:1),a=n/G*(Math.asin(1/i)||0),s="out"===r?Gm:"in"===r?function(t){return 1-Gm(1-t)}:Vb(Gm);return n=G/n,s.config=function(t,e){return Wb(r,t,e)},s}function Xb(e,r){function Om(t){return t?--t*t*((r+1)*t+r)+1:0}void 0===r&&(r=1.70158);var t="out"===e?Om:"in"===e?function(t){return 1-Om(1-t)}:Vb(Om);return t.config=function(t){return Xb(e,t)},t}var F,I,l,L,h,n,a,i,o,f,c,d,p,_,m,g,b,k,O,M,C,P,A,D,z,E,B,N,Y={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},j={duration:.5,overwrite:!1,delay:0},X=1e8,q=1/X,G=2*Math.PI,Z=G/4,W=0,$=Math.sqrt,H=Math.cos,Q=Math.sin,J="function"==typeof ArrayBuffer&&ArrayBuffer.isView||function(){},K=Array.isArray,tt=/random\([^)]+\)/g,et=/,\s*/g,rt=/(?:-?\.?\d|\.)+/gi,it=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,nt=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,at=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,st=/[+-]=-?[.\d]+/,ot=/[^,'"\[\]\s]+/gi,ut=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ht={},lt={suppressEvents:!0,isStart:!0,kill:!1},ft={suppressEvents:!0,kill:!1},ct={suppressEvents:!0},dt={},pt=[],_t={},mt={},gt={},vt=30,yt=[],Tt="",bt=function _merge(t,e){for(var r in e)t[r]=e[r];return t},wt=function _animationCycle(t,e){var r=Math.floor(t=la(t/e));return t&&r===t?r-1:r},xt=function _isFromOrFromStart(t){var e=t.data;return"isFromStart"===e||"isStart"===e},kt={_start:0,endTime:V,totalDuration:V},Ot=function _parsePosition(t,e,i){var n,a,s,o=t.labels,u=t._recent||kt,h=t.duration()>=X?u.endTime(!1):t._dur;return r(e)&&(isNaN(e)||e in o)?(a=e.charAt(0),s="%"===e.substr(-1),n=e.indexOf("="),"<"===a||">"===a?(0<=n&&(e=e.replace(/=/,"")),("<"===a?u._start:u.endTime(0<=u._repeat))+(parseFloat(e.substr(1))||0)*(s?(n<0?u:i).totalDuration()/100:1)):n<0?(e in o||(o[e]=h),o[e]):(a=parseFloat(e.charAt(n-1)+e.substr(n+1)),s&&i&&(a=a/100*(K(i)?i[0]:i).totalDuration()),1<n?_parsePosition(t,e.substr(0,n-1),i)+a:h+a)):null==e?h:+e},Mt=function _clamp(t,e,r){return r<t?t:e<r?e:r},Ct=[].slice,Pt=function toArray(t,e,i){return l&&!e&&l.selector?l.selector(t):!r(t)||i||!n&&Lt()?K(t)?function _flatten(t,e,i){return void 0===i&&(i=[]),t.forEach(function(t){return r(t)&&!e||cb(t,1)?i.push.apply(i,Pt(t)):i.push(t)})||i}(t,i):cb(t)?Ct.call(t,0):t?[t]:[]:Ct.call((e||a).querySelectorAll(t),0)},St=function mapRange(e,t,r,i,n){var a=t-e,s=i-r;return Za(n,function(t){return r+((t-e)/a*s||0)})},At=function _callback(t,e,r){var i,n,a,s=t.vars,o=s[e],u=l,h=t._ctx;if(o)return i=s[e+"Params"],n=s.callbackScope||t,r&&pt.length&&oa(),h&&(l=h),a=i?o.apply(n,i):o.call(n),l=u,a},Dt=[],zt=255,Rt={aqua:[0,zt,zt],lime:[0,zt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,zt],navy:[0,0,128],white:[zt,zt,zt],olive:[128,128,0],yellow:[zt,zt,0],orange:[zt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[zt,0,0],pink:[zt,192,203],cyan:[0,zt,zt],transparent:[zt,zt,zt,0]},Et=function(){var t,e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";for(t in Rt)e+="|"+t+"\\b";return new RegExp(e+")","gi")}(),Ft=/hsl[a]?\(/,It=(O=Date.now,M=500,C=33,P=O(),A=P,z=D=1e3/240,g={time:0,frame:0,tick:function tick(){zl(!0)},deltaRatio:function deltaRatio(t){return b/(1e3/(t||60))},wake:function wake(){o&&(!n&&x()&&(h=n=window,a=h.document||{},ht.gsap=Fe,(h.gsapVersions||(h.gsapVersions=[])).push(Fe.version),R(i||h.GreenSockGlobals||!h.gsap&&h||{}),Dt.forEach(zb)),m="undefined"!=typeof requestAnimationFrame&&requestAnimationFrame,p&&g.sleep(),_=m||function(t){return setTimeout(t,z-1e3*g.time+1|0)},d=1,zl(2))},sleep:function sleep(){(m?cancelAnimationFrame:clearTimeout)(p),d=0,_=V},lagSmoothing:function lagSmoothing(t,e){M=t||1/0,C=Math.min(e||33,M)},fps:function fps(t){D=1e3/(t||240),z=1e3*g.time+D},add:function add(n,t,e){var a=t?function(t,e,r,i){n(t,e,r,i),g.remove(a)}:n;return g.remove(n),E[e?"unshift":"push"](a),Lt(),a},remove:function remove(t,e){~(e=E.indexOf(t))&&E.splice(e,1)&&e<=k&&k--},_listeners:E=[]}),Lt=function _wake(){return!d&&It.wake()},Bt={},Nt=/^[\d.\-M][\d.\-,\s]/,Ut=/["']/g,Yt=function _invertEase(e){return function(t){return 1-e(1-t)}},jt=function _parseEase(t,e){return t&&(s(t)?t:Bt[t]||Rb(t))||e};function zl(t){var e,r,i,n,a=O()-A,s=!0===t;if((M<a||a<0)&&(P+=a-C),(0<(e=(i=(A+=a)-P)-z)||s)&&(n=++g.frame,b=i-1e3*g.time,g.time=i/=1e3,z+=e+(D<=e?4:D-e),r=1),s||(p=_(zl)),r)for(k=0;k<E.length;k++)E[k](i,b,n,t)}function dn(t){return t<N?B*t*t:t<.7272727272727273?B*Math.pow(t-1.5/2.75,2)+.75:t<.9090909090909092?B*(t-=2.25/2.75)*t+.9375:B*Math.pow(t-2.625/2.75,2)+.984375}ja("Linear,Quad,Cubic,Quart,Quint,Strong",function(t,e){var r=e<5?e+1:e;Ub(t+",Power"+(r-1),e?function(t){return Math.pow(t,r)}:function(t){return t},function(t){return 1-Math.pow(1-t,r)},function(t){return t<.5?Math.pow(2*t,r)/2:1-Math.pow(2*(1-t),r)/2})}),Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn,Ub("Elastic",Wb("in"),Wb("out"),Wb()),B=7.5625,N=1/2.75,Ub("Bounce",function(t){return 1-dn(1-t)},dn),Ub("Expo",function(t){return Math.pow(2,10*(t-1))*t+t*t*t*t*t*t*(1-t)}),Ub("Circ",function(t){return-($(1-t*t)-1)}),Ub("Sine",function(t){return 1===t?1:1-H(t*Z)}),Ub("Back",Xb("in"),Xb("out"),Xb()),Bt.SteppedEase=Bt.steps=ht.SteppedEase={config:function config(t,e){void 0===t&&(t=1);var r=1/t,i=t+(e?0:1),n=e?1:0;return function(t){return((i*Mt(0,.99999999,t)|0)+n)*r}}},j.ease=Bt["quad.out"],ja("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(t){return Tt+=t+","+t+"Params,"});var Vt,Xt=function GSCache(t,e){this.id=W++,(t._gsap=this).target=t,this.harness=e,this.get=e?e.get:ia,this.set=e?e.getSetter:ue},qt=((Vt=Animation.prototype).delay=function delay(t){return t||0===t?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+t-this._delay),this._delay=t,this):this._delay},Vt.duration=function duration(t){return arguments.length?this.totalDuration(0<this._repeat?t+(t+this._rDelay)*this._repeat:t):this.totalDuration()&&this._dur},Vt.totalDuration=function totalDuration(t){return arguments.length?(this._dirty=0,Ua(this,this._repeat<0?t:(t-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},Vt.totalTime=function totalTime(t,e){if(Lt(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(La(this,t),!r._dp||r.parent||Ma(r,this);r&&r.parent;)r.parent._time!==r._start+(0<=r._ts?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(0<this._ts&&t<this._tDur||this._ts<0&&0<t||!this._tDur&&!t)&&Na(this._dp,this,this._start-this._delay)}return(this._tTime!==t||!this._dur&&!e||this._initted&&Math.abs(this._zTime)===q||!this._initted&&this._dur&&t||!t&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=t),qa(this,t,e)),this},Vt.time=function time(t,e){return arguments.length?this.totalTime(Math.min(this.totalDuration(),t+Ha(this))%(this._dur+this._rDelay)||(t?this._dur:0),e):this._time},Vt.totalProgress=function totalProgress(t,e){return arguments.length?this.totalTime(this.totalDuration()*t,e):this.totalDuration()?Math.min(1,this._tTime/this._tDur):0<=this.rawTime()&&this._initted?1:0},Vt.progress=function progress(t,e){return arguments.length?this.totalTime(this.duration()*(!this._yoyo||1&this.iteration()?t:1-t)+Ha(this),e):this.duration()?Math.min(1,this._time/this._dur):0<this.rawTime()?1:0},Vt.iteration=function iteration(t,e){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(t-1)*r,e):this._repeat?wt(this._tTime,r)+1:1},Vt.timeScale=function timeScale(t,e){if(!arguments.length)return this._rts===-q?0:this._rts;if(this._rts===t)return this;var r=this.parent&&this._ts?Ja(this.parent._time,this):this._tTime;return this._rts=+t||0,this._ts=this._ps||t===-q?0:this._rts,this.totalTime(Mt(-Math.abs(this._delay),this.totalDuration(),r),!1!==e),Ka(this),function _recacheAncestors(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t}(this)},Vt.paused=function paused(t){return arguments.length?(this._ps!==t&&((this._ps=t)?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Lt(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,1===this.progress()&&Math.abs(this._zTime)!==q&&(this._tTime-=q)))),this):this._ps},Vt.startTime=function startTime(t){if(arguments.length){this._start=la(t);var e=this.parent||this._dp;return!e||!e._sort&&this.parent||Na(e,this,this._start-this._delay),this}return this._start},Vt.endTime=function endTime(t){return this._start+(w(t)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},Vt.rawTime=function rawTime(t){var e=this.parent||this._dp;return e?t&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ja(e.rawTime(t),this):this._tTime:this._tTime},Vt.revert=function revert(t){void 0===t&&(t=ct);var e=I;return I=t,pa(this)&&(this.timeline&&this.timeline.revert(t),this.totalTime(-.01,t.suppressEvents)),"nested"!==this.data&&!1!==t.kill&&this.kill(),I=e,this},Vt.globalTime=function globalTime(t){for(var e=this,r=arguments.length?t:e.rawTime();e;)r=e._start+r/(Math.abs(e._ts)||1),e=e._dp;return!this.parent&&this._sat?this._sat.globalTime(t):r},Vt.repeat=function repeat(t){return arguments.length?(this._repeat=t===1/0?-2:t,Va(this)):-2===this._repeat?1/0:this._repeat},Vt.repeatDelay=function repeatDelay(t){if(arguments.length){var e=this._time;return this._rDelay=t,Va(this),e?this.time(e):this}return this._rDelay},Vt.yoyo=function yoyo(t){return arguments.length?(this._yoyo=t,this):this._yoyo},Vt.seek=function seek(t,e){return this.totalTime(Ot(this,t),w(e))},Vt.restart=function restart(t,e){return this.play().totalTime(t?-this._delay:0,w(e)),this._dur||(this._zTime=-q),this},Vt.play=function play(t,e){return null!=t&&this.seek(t,e),this.reversed(!1).paused(!1)},Vt.reverse=function reverse(t,e){return null!=t&&this.seek(t||this.totalDuration(),e),this.reversed(!0).paused(!1)},Vt.pause=function pause(t,e){return null!=t&&this.seek(t,e),this.paused(!0)},Vt.resume=function resume(){return this.paused(!1)},Vt.reversed=function reversed(t){return arguments.length?(!!t!==this.reversed()&&this.timeScale(-this._rts||(t?-q:0)),this):this._rts<0},Vt.invalidate=function invalidate(){return this._initted=this._act=0,this._zTime=-q,this},Vt.isActive=function isActive(){var t,e=this.parent||this._dp,r=this._start;return!(e&&!(this._ts&&this._initted&&e.isActive()&&(t=e.rawTime(!0))>=r&&t<this.endTime(!0)-q))},Vt.eventCallback=function eventCallback(t,e,r){var i=this.vars;return 1<arguments.length?(e?(i[t]=e,r&&(i[t+"Params"]=r),"onUpdate"===t&&(this._onUpdate=e)):delete i[t],this):i[t]},Vt.then=function then(t){var i=this,n=i._prom;return new Promise(function(e){function Ao(){var t=i.then;i.then=null,n&&n(),s(r)&&(r=r(i))&&(r.then||r===i)&&(i.then=t),e(r),i.then=t}var r=s(t)?t:sa;i._initted&&1===i.totalProgress()&&0<=i._ts||!i._tTime&&i._ts<0?Ao():i._prom=Ao})},Vt.kill=function kill(){wb(this)},Animation);function Animation(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ua(this,+t.duration,1,1),this.data=t.data,l&&(this._ctx=l).data.push(this),d||It.wake()}ta(qt.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-q,_prom:0,_ps:!1,_rts:1});var Gt=function(i){function Timeline(t,e){var r;return void 0===t&&(t={}),(r=i.call(this,t)||this).labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=w(t.sortChildren),L&&Na(t.parent||L,_assertThisInitialized(r),e),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Oa(_assertThisInitialized(r),t.scrollTrigger),r}_inheritsLoose(Timeline,i);var e=Timeline.prototype;return e.to=function to(t,e,r){return Ya(0,arguments,this),this},e.from=function from(t,e,r){return Ya(1,arguments,this),this},e.fromTo=function fromTo(t,e,r,i){return Ya(2,arguments,this),this},e.set=function set(t,e,r){return e.duration=0,e.parent=this,ya(e).repeatDelay||(e.repeat=0),e.immediateRender=!!e.immediateRender,new te(t,e,Ot(this,r),1),this},e.call=function call(t,e,r){return Na(this,te.delayedCall(0,t,e),r)},e.staggerTo=function staggerTo(t,e,r,i,n,a,s){return r.duration=e,r.stagger=r.stagger||i,r.onComplete=a,r.onCompleteParams=s,r.parent=this,new te(t,r,Ot(this,n)),this},e.staggerFrom=function staggerFrom(t,e,r,i,n,a,s){return r.runBackwards=1,ya(r).immediateRender=w(r.immediateRender),this.staggerTo(t,e,r,i,n,a,s)},e.staggerFromTo=function staggerFromTo(t,e,r,i,n,a,s,o){return i.startAt=r,ya(i).immediateRender=w(i.immediateRender),this.staggerTo(t,e,i,n,a,s,o)},e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f,c,d,p,_=this._time,m=this._dirty?this.totalDuration():this._tDur,g=this._dur,v=t<=0?0:la(t),y=this._zTime<0!=t<0&&(this._initted||!g);if(this!==L&&m<v&&0<=t&&(v=m),v!==this._tTime||r||y){if(_!==this._time&&g&&(v+=this._time-_,t+=this._time-_),i=v,f=this._start,u=!(l=this._ts),y&&(g||(_=this._zTime),!t&&e||(this._zTime=t)),this._repeat){if(d=this._yoyo,o=g+this._rDelay,this._repeat<-1&&t<0)return this.totalTime(100*o+t,e,r);if(i=la(v%o),v===m?(s=this._repeat,i=g):((s=~~(c=la(v/o)))&&s===c&&(i=g,s--),g<i&&(i=g)),c=wt(this._tTime,o),!_&&this._tTime&&c!==s&&this._tTime-c*o-this._dur<=0&&(c=s),d&&1&s&&(i=g-i,p=1),s!==c&&!this._lock){var T=d&&1&c,b=T===(d&&1&s);if(s<c&&(T=!T),_=T?0:v%g?g:v,this._lock=1,this.render(_||(p?0:la(s*o)),e,!g)._lock=0,this._tTime=v,!e&&this.parent&&At(this,"onRepeat"),this.vars.repeatRefresh&&!p&&(this.invalidate()._lock=1,c=s),_&&_!==this._time||u!=!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(g=this._dur,m=this._tDur,b&&(this._lock=2,_=T?g:-1e-4,this.render(_,!0),this.vars.repeatRefresh&&!p&&this.invalidate()),this._lock=0,!this._ts&&!u)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(h=function _findNextPauseTween(t,e,r){var i;if(e<r)for(i=t._first;i&&i._start<=r;){if("isPause"===i.data&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=r;){if("isPause"===i.data&&i._start<e)return i;i=i._prev}}(this,la(_),la(i)))&&(v-=i-(i=h._start)),this._tTime=v,this._time=i,this._act=!!l,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=t,_=0),!_&&v&&g&&!e&&!c&&(At(this,"onStart"),this._tTime!==v))return this;if(_<=i&&0<=t)for(n=this._first;n;){if(a=n._next,(n._act||i>=n._start)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(i-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(i-n._start)*n._ts,e,r),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=-q);break}}n=a}else{n=this._last;for(var w=t<0?t:i;n;){if(a=n._prev,(n._act||w<=n._end)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(w-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(w-n._start)*n._ts,e,r||I&&pa(n)),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=w?-q:q);break}}n=a}}if(h&&!e&&(this.pause(),h.render(_<=i?0:-q)._zTime=_<=i?1:-1,this._ts))return this._start=f,Ka(this),this.render(t,e,r);this._onUpdate&&!e&&At(this,"onUpdate",!0),(v===m&&this._tTime>=this.totalDuration()||!v&&_)&&(f!==this._start&&Math.abs(l)===Math.abs(this._ts)||this._lock||(!t&&g||!(v===m&&0<this._ts||!v&&this._ts<0)||Ca(this,1),e||t<0&&!_||!v&&!_&&m||(At(this,v===m&&0<=t?"onComplete":"onReverseComplete",!0),!this._prom||v<m&&0<this.timeScale()||this._prom())))}return this},e.add=function add(e,i){var n=this;if(t(i)||(i=Ot(this,i,e)),!(e instanceof qt)){if(K(e))return e.forEach(function(t){return n.add(t,i)}),this;if(r(e))return this.addLabel(e,i);if(!s(e))return this;e=te.delayedCall(0,e)}return this!==e?Na(this,e,i):this},e.getChildren=function getChildren(t,e,r,i){void 0===t&&(t=!0),void 0===e&&(e=!0),void 0===r&&(r=!0),void 0===i&&(i=-X);for(var n=[],a=this._first;a;)a._start>=i&&(a instanceof te?e&&n.push(a):(r&&n.push(a),t&&n.push.apply(n,a.getChildren(!0,e,r)))),a=a._next;return n},e.getById=function getById(t){for(var e=this.getChildren(1,1,1),r=e.length;r--;)if(e[r].vars.id===t)return e[r]},e.remove=function remove(t){return r(t)?this.removeLabel(t):s(t)?this.killTweensOf(t):(t.parent===this&&Ba(this,t),t===this._recent&&(this._recent=this._last),Da(this))},e.totalTime=function totalTime(t,e){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=la(It.time-(0<this._ts?t/this._ts:(this.totalDuration()-t)/-this._ts))),i.prototype.totalTime.call(this,t,e),this._forcing=0,this):this._tTime},e.addLabel=function addLabel(t,e){return this.labels[t]=Ot(this,e),this},e.removeLabel=function removeLabel(t){return delete this.labels[t],this},e.addPause=function addPause(t,e,r){var i=te.delayedCall(0,e||V,r);return i.data="isPause",this._hasPause=1,Na(this,i,Ot(this,t))},e.removePause=function removePause(t){var e=this._first;for(t=Ot(this,t);e;)e._start===t&&"isPause"===e.data&&Ca(e),e=e._next},e.killTweensOf=function killTweensOf(t,e,r){for(var i=this.getTweensOf(t,r),n=i.length;n--;)Zt!==i[n]&&i[n].kill(t,e);return this},e.getTweensOf=function getTweensOf(e,r){for(var i,n=[],a=Pt(e),s=this._first,o=t(r);s;)s instanceof te?na(s._targets,a)&&(o?(!Zt||s._initted&&s._ts)&&s.globalTime(0)<=r&&s.globalTime(s.totalDuration())>r:!r||s.isActive())&&n.push(s):(i=s.getTweensOf(a,r)).length&&n.push.apply(n,i),s=s._next;return n},e.tweenTo=function tweenTo(t,e){e=e||{};var r,i=this,n=Ot(i,t),a=e.startAt,s=e.onStart,o=e.onStartParams,u=e.immediateRender,h=te.to(i,ta({ease:e.ease||"none",lazy:!1,immediateRender:!1,time:n,overwrite:"auto",duration:e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale())||q,onStart:function onStart(){if(i.pause(),!r){var t=e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale());h._dur!==t&&Ua(h,t,0,1).render(h._time,!0,!0),r=1}s&&s.apply(h,o||[])}},e));return u?h.render(0):h},e.tweenFromTo=function tweenFromTo(t,e,r){return this.tweenTo(e,ta({startAt:{time:Ot(this,t)}},r))},e.recent=function recent(){return this._recent},e.nextLabel=function nextLabel(t){return void 0===t&&(t=this._time),ub(this,Ot(this,t))},e.previousLabel=function previousLabel(t){return void 0===t&&(t=this._time),ub(this,Ot(this,t),1)},e.currentLabel=function currentLabel(t){return arguments.length?this.seek(t,!0):this.previousLabel(this._time+q)},e.shiftChildren=function shiftChildren(t,e,r){void 0===r&&(r=0);var i,n=this._first,a=this.labels;for(t=la(t);n;)n._start>=r&&(n._start+=t,n._end+=t),n=n._next;if(e)for(i in a)a[i]>=r&&(a[i]+=t);return Da(this)},e.invalidate=function invalidate(t){var e=this._first;for(this._lock=0;e;)e.invalidate(t),e=e._next;return i.prototype.invalidate.call(this,t)},e.clear=function clear(t){void 0===t&&(t=!0);for(var e,r=this._first;r;)e=r._next,this.remove(r),r=e;return this._dp&&(this._time=this._tTime=this._pTime=0),t&&(this.labels={}),Da(this)},e.totalDuration=function totalDuration(t){var e,r,i,n=0,a=this,s=a._last,o=X;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-t:t));if(a._dirty){for(i=a.parent;s;)e=s._prev,s._dirty&&s.totalDuration(),o<(r=s._start)&&a._sort&&s._ts&&!a._lock?(a._lock=1,Na(a,s,r-s._delay,1)._lock=0):o=r,r<0&&s._ts&&(n-=r,(!i&&!a._dp||i&&i.smoothChildTiming)&&(a._start+=la(r/a._ts),a._time-=r,a._tTime-=r),a.shiftChildren(-r,!1,-Infinity),o=0),s._end>n&&s._ts&&(n=s._end),s=e;Ua(a,a===L&&a._time>n?a._time:n,1,1),a._dirty=0}return a._tDur},Timeline.updateRoot=function updateRoot(t){if(L._ts&&(qa(L,Ja(t,L)),f=It.frame),It.frame>=vt){vt+=Y.autoSleep||120;var e=L._first;if((!e||!e._ts)&&Y.autoSleep&&It._listeners.length<2){for(;e&&!e._ts;)e=e._next;e||It.sleep()}}},Timeline}(qt);ta(Gt.prototype,{_lock:0,_hasPause:0,_forcing:0});function cc(t,e,i,n,a,o){var u,h,l,f;if(mt[t]&&!1!==(u=new mt[t]).init(a,u.rawVars?e[t]:function _processVars(t,e,i,n,a){if(s(t)&&(t=Qt(t,a,e,i,n)),!v(t)||t.style&&t.nodeType||K(t)||J(t))return r(t)?Qt(t,a,e,i,n):t;var o,u={};for(o in t)u[o]=Qt(t[o],a,e,i,n);return u}(e[t],n,a,o,i),i,n,o)&&(i._pt=h=new we(i._pt,a,t,0,1,u.render,u,0,u.priority),i!==c))for(l=i._ptLookup[i._targets.indexOf(a)],f=u._props.length;f--;)l[u._props[f]]=h;return u}function ic(t,r,e,i){var n,a,s=r.ease||i||"power1.inOut";if(K(r))a=e[t]||(e[t]=[]),r.forEach(function(t,e){return a.push({t:e/(r.length-1)*100,v:t,e:s})});else for(n in r)a=e[n]||(e[n]=[]),"ease"===n||a.push({t:parseFloat(t),v:r[n],e:s})}var Zt,Wt,$t=function _addPropTween(t,e,i,n,a,o,u,h,l,f){s(n)&&(n=n(a||0,t,o));var c,d=t[e],p="get"!==i?i:s(d)?l?t[e.indexOf("set")||!s(t["get"+e.substr(3)])?e:"get"+e.substr(3)](l):t[e]():d,_=s(d)?l?se:ae:ie;if(r(n)&&(~n.indexOf("random(")&&(n=rb(n)),"="===n.charAt(1)&&(!(c=ma(p,n)+(_a(p)||0))&&0!==c||(n=c))),!f||p!==n||Wt)return isNaN(p*n)||""===n?(d||e in t||S(e,n),function _addComplexStringPropTween(t,e,r,i,n,a,s){var o,u,h,l,f,c,d,p,_=new we(this._pt,t,e,0,1,pe,null,n),m=0,g=0;for(_.b=r,_.e=i,r+="",(d=~(i+="").indexOf("random("))&&(i=rb(i)),a&&(a(p=[r,i],t,e),r=p[0],i=p[1]),u=r.match(at)||[];o=at.exec(i);)l=o[0],f=i.substring(m,o.index),h?h=(h+1)%5:"rgba("===f.substr(-5)&&(h=1),l!==u[g++]&&(c=parseFloat(u[g-1])||0,_._pt={_next:_._pt,p:f||1===g?f:",",s:c,c:"="===l.charAt(1)?ma(c,l)-c:parseFloat(l)-c,m:h&&h<4?Math.round:0},m=at.lastIndex);return _.c=m<i.length?i.substring(m,i.length):"",_.fp=s,(st.test(i)||d)&&(_.e=0),this._pt=_}.call(this,t,e,p,n,_,h||Y.stringFilter,l)):(c=new we(this._pt,t,e,+p||0,n-(p||0),"boolean"==typeof d?de:fe,0,_),l&&(c.fp=l),u&&c.modifier(u,this,t),this._pt=c)},Ht=function _initTween(t,e,r){var i,n,a,s,o,u,h,l,f,c,d,p,_,m=t.vars,g=m.ease,v=m.startAt,y=m.immediateRender,T=m.lazy,b=m.onUpdate,x=m.runBackwards,k=m.yoyoEase,O=m.keyframes,M=m.autoRevert,C=t._dur,P=t._startAt,S=t._targets,A=t.parent,D=A&&"nested"===A.data?A.vars.targets:S,z="auto"===t._overwrite&&!F,R=t.timeline,E=m.easeReverse||k;if(!R||O&&g||(g="none"),t._ease=jt(g,j.ease),t._rEase=E&&(jt(E)||t._ease),t._from=!R&&!!m.runBackwards,t._from&&(t.ratio=1),!R||O&&!m.stagger){if(p=(l=S[0]?ha(S[0]).harness:0)&&m[l.prop],i=xa(m,dt),P&&(P._zTime<0&&P.progress(1),e<0&&x&&y&&!M?P.render(-1,!0):P.revert(x&&C?ft:lt),P._lazy=0),v){if(Ca(t._startAt=te.set(S,ta({data:"isStart",overwrite:!1,parent:A,immediateRender:!0,lazy:!P&&w(T),startAt:null,delay:0,onUpdate:b&&function(){return At(t,"onUpdate")},stagger:0},v))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(I||!y&&!M)&&t._startAt.revert(ft),y&&C&&e<=0&&r<=0)return void(e&&(t._zTime=e))}else if(x&&C&&!P)if(e&&(y=!1),a=ta({overwrite:!1,data:"isFromStart",lazy:y&&!P&&w(T),immediateRender:y,stagger:0,parent:A},i),p&&(a[l.prop]=p),Ca(t._startAt=te.set(S,a)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(I?t._startAt.revert(ft):t._startAt.render(-1,!0)),t._zTime=e,y){if(!e)return}else _initTween(t._startAt,q,q);for(t._pt=t._ptCache=0,T=C&&w(T)||T&&!C,n=0;n<S.length;n++){if(h=(o=S[n])._gsap||ga(S)[n]._gsap,t._ptLookup[n]=c={},_t[h.id]&&pt.length&&oa(),d=D===S?n:D.indexOf(o),l&&!1!==(f=new l).init(o,p||i,t,d,D)&&(t._pt=s=new we(t._pt,o,f.name,0,1,f.render,f,0,f.priority),f._props.forEach(function(t){c[t]=s}),f.priority&&(u=1)),!l||p)for(a in i)mt[a]&&(f=cc(a,i,t,d,o,D))?f.priority&&(u=1):c[a]=s=$t.call(t,o,a,"get",i[a],d,D,0,m.stringFilter);t._op&&t._op[n]&&t.kill(o,t._op[n]),z&&t._pt&&(Zt=t,L.killTweensOf(o,c,t.globalTime(e)),_=!t.parent,Zt=0),t._pt&&T&&(_t[h.id]=1)}u&&be(t),t._onInit&&t._onInit(t)}t._onUpdate=b,t._initted=(!t._op||t._pt)&&!_,O&&e<=0&&R.render(X,!0,!0)},Qt=function _parseFuncOrString(t,e,i,n,a){return s(t)?t.call(e,i,n,a):r(t)&&~t.indexOf("random(")?rb(t):t},Jt=Tt+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Kt={};ja(Jt+",id,stagger,delay,duration,paused,scrollTrigger",function(t){return Kt[t]=1});var te=function(E){function Tween(e,r,i,n){var a;"number"==typeof r&&(i.duration=r,r=i,i=null);var s,o,u,h,l,f,c,d,p=(a=E.call(this,n?r:ya(r))||this).vars,_=p.duration,m=p.delay,g=p.immediateRender,b=p.stagger,x=p.overwrite,k=p.keyframes,O=p.defaults,M=p.scrollTrigger,C=r.parent||L,P=(K(e)||J(e)?t(e[0]):"length"in r)?[e]:Pt(e);if(a._targets=P.length?ga(P):T("GSAP target "+e+" not found. https://gsap.com",!Y.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=x,k||b||y(_)||y(m)){var S=(r=a.vars).easeReverse||r.yoyoEase;if((s=a.timeline=new Gt({data:"nested",defaults:O||{},targets:C&&"nested"===C.data?C.vars.targets:P})).kill(),s.parent=s._dp=_assertThisInitialized(a),s._start=0,b||y(_)||y(m)){if(h=P.length,c=b&&hb(b),v(b))for(l in b)~Jt.indexOf(l)&&((d=d||{})[l]=b[l]);for(o=0;o<h;o++)(u=xa(r,Kt)).stagger=0,S&&(u.easeReverse=S),d&&bt(u,d),f=P[o],u.duration=+Qt(_,_assertThisInitialized(a),o,f,P),u.delay=(+Qt(m,_assertThisInitialized(a),o,f,P)||0)-a._delay,!b&&1===h&&u.delay&&(a._delay=m=u.delay,a._start+=m,u.delay=0),s.to(f,u,c?c(o,f,P):0),s._ease=Bt.none;s.duration()?_=m=0:a.timeline=0}else if(k){ya(ta(s.vars.defaults,{ease:"none"})),s._ease=jt(k.ease||r.ease||"none");var A,D,z,R=0;if(K(k))k.forEach(function(t){return s.to(P,t,">")}),s.duration();else{for(l in u={},k)"ease"===l||"easeEach"===l||ic(l,k[l],u,k.easeEach);for(l in u)for(A=u[l].sort(function(t,e){return t.t-e.t}),o=R=0;o<A.length;o++)(z={ease:(D=A[o]).e,duration:(D.t-(o?A[o-1].t:0))/100*_})[l]=D.v,s.to(P,z,R),R+=z.duration;s.duration()<_&&s.to({},{duration:_-s.duration()})}}_||a.duration(_=s.duration())}else a.timeline=0;return!0!==x||F||(Zt=_assertThisInitialized(a),L.killTweensOf(P),Zt=0),Na(C,_assertThisInitialized(a),i),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(g||!_&&!k&&a._start===la(C._time)&&w(g)&&function _hasNoPausedAncestors(t){return!t||t._ts&&_hasNoPausedAncestors(t.parent)}(_assertThisInitialized(a))&&"nested"!==C.data)&&(a._tTime=-q,a.render(Math.max(0,-m)||0)),M&&Oa(_assertThisInitialized(a),M),a}_inheritsLoose(Tween,E);var e=Tween.prototype;return e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f=this._time,c=this._tDur,d=this._dur,p=t<0,_=c-q<t&&!p?c:t<q?0:t;if(d){if(_!==this._tTime||!t||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!=p||this._lazy){if(i=_,l=this.timeline,this._repeat){if(s=d+this._rDelay,this._repeat<-1&&p)return this.totalTime(100*s+t,e,r);if(i=la(_%s),_===c?(a=this._repeat,i=d):(a=~~(o=la(_/s)))&&a===o?(i=d,a--):d<i&&(i=d),(u=this._yoyo&&1&a)&&(i=d-i),o=wt(this._tTime,s),i===f&&!r&&this._initted&&a===o)return this._tTime=_,this;a!==o&&this.vars.repeatRefresh&&!u&&!this._lock&&i!==s&&this._initted&&(this._lock=r=1,this.render(la(s*a),!0).invalidate()._lock=0)}if(!this._initted){if(Pa(this,p?t:i,r,e,_))return this._tTime=0,this;if(!(f===this._time||r&&this.vars.repeatRefresh&&a!==o))return this;if(d!==this._dur)return this.render(t,e,r)}if(this._rEase){var m=i<f;if(m!==this._inv){var g=m?f:d-f;this._inv=m,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=f,this._invRecip=g?(m?-1:1)/g:0,this._invScale=m?-this.ratio:1-this.ratio,this._invEase=m?this._rEase:this._ease}this.ratio=h=this._invRatio+this._invScale*this._invEase((i-this._invTime)*this._invRecip)}else this.ratio=h=this._ease(i/d);if(this._from&&(this.ratio=h=1-h),this._tTime=_,this._time=i,!this._act&&this._ts&&(this._act=1,this._lazy=0),!f&&_&&!e&&!o&&(At(this,"onStart"),this._tTime!==_))return this;for(n=this._pt;n;)n.r(h,n.d),n=n._next;l&&l.render(t<0?t:l._dur*l._ease(i/this._dur),e,r)||this._startAt&&(this._zTime=t),this._onUpdate&&!e&&(p&&Fa(this,t,0,r),At(this,"onUpdate")),this._repeat&&a!==o&&this.vars.onRepeat&&!e&&this.parent&&At(this,"onRepeat"),_!==this._tDur&&_||this._tTime!==_||(p&&!this._onUpdate&&Fa(this,t,0,!0),!t&&d||!(_===this._tDur&&0<this._ts||!_&&this._ts<0)||Ca(this,1),e||p&&!f||!(_||f||u)||(At(this,_===c?"onComplete":"onReverseComplete",!0),!this._prom||_<c&&0<this.timeScale()||this._prom()))}}else!function _renderZeroDurationTween(t,e,r,i){var n,a,s,o=t.ratio,u=e<0||!e&&(!t._start&&function _parentPlayheadIsBeforeStart(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||_parentPlayheadIsBeforeStart(e))}(t)&&(t._initted||!xt(t))||(t._ts<0||t._dp._ts<0)&&!xt(t))?0:1,h=t._rDelay,l=0;if(h&&t._repeat&&(l=Mt(0,t._tDur,e),a=wt(l,h),t._yoyo&&1&a&&(u=1-u),a!==wt(t._tTime,h)&&(o=1-u,t.vars.repeatRefresh&&t._initted&&t.invalidate())),u!==o||I||i||t._zTime===q||!e&&t._zTime){if(!t._initted&&Pa(t,e,i,r,l))return;for(s=t._zTime,t._zTime=e||(r?q:0),r=r||e&&!s,t.ratio=u,t._from&&(u=1-u),t._time=0,t._tTime=l,n=t._pt;n;)n.r(u,n.d),n=n._next;e<0&&Fa(t,e,0,!0),t._onUpdate&&!r&&At(t,"onUpdate"),l&&t._repeat&&!r&&t.parent&&At(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===u&&(u&&Ca(t,1),r||I||(At(t,u?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)}(this,t,e,r);return this},e.targets=function targets(){return this._targets},e.invalidate=function invalidate(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),E.prototype.invalidate.call(this,t)},e.resetTo=function resetTo(t,e,r,i,n){d||It.wake(),this._ts||this.play();var a,s=Math.min(this._dur,(this._dp._time-this._start)*this._ts);return this._initted||Ht(this,s),a=this._ease(s/this._dur),function _updatePropTweens(t,e,r,i,n,a,s,o){var u,h,l,f,c=(t._pt&&t._ptCache||(t._ptCache={}))[e];if(!c)for(c=t._ptCache[e]=[],l=t._ptLookup,f=t._targets.length;f--;){if((u=l[f][e])&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Wt=1,t.vars[e]="+=0",Ht(t,s),Wt=0,o?T(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)(u=(h=c[f])._pt||h).s=!i&&0!==i||n?u.s+(i||0)+a*u.c:i,u.c=r-u.s,h.e&&(h.e=ka(r)+_a(h.e)),h.b&&(h.b=u.s+_a(h.b))}(this,t,e,r,i,a,s,n)?this.resetTo(t,e,r,i,1):(La(this,0),this.parent||Aa(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function kill(t,e){if(void 0===e&&(e="all"),!(t||e&&"all"!==e))return this._lazy=this._pt=0,this.parent?wb(this):this.scrollTrigger&&this.scrollTrigger.kill(!!I),this;if(this.timeline){var i=this.timeline.totalDuration();return this.timeline.killTweensOf(t,e,Zt&&!0!==Zt.vars.overwrite)._first||wb(this),this.parent&&i!==this.timeline.totalDuration()&&Ua(this,this._dur*this.timeline._tDur/i,0,1),this}var n,a,s,o,u,h,l,f=this._targets,c=t?Pt(t):f,d=this._ptLookup,p=this._pt;if((!e||"all"===e)&&function _arraysMatch(t,e){for(var r=t.length,i=r===e.length;i&&r--&&t[r]===e[r];);return r<0}(f,c))return"all"===e&&(this._pt=0),wb(this);for(n=this._op=this._op||[],"all"!==e&&(r(e)&&(u={},ja(e,function(t){return u[t]=1}),e=u),e=function _addAliasesToVars(t,e){var r,i,n,a,s=t[0]?ha(t[0]).harness:0,o=s&&s.aliases;if(!o)return e;for(i in r=bt({},e),o)if(i in r)for(n=(a=o[i].split(",")).length;n--;)r[a[n]]=r[i];return r}(f,e)),l=f.length;l--;)if(~c.indexOf(f[l]))for(u in a=d[l],"all"===e?(n[l]=e,o=a,s={}):(s=n[l]=n[l]||{},o=e),o)(h=a&&a[u])&&("kill"in h.d&&!0!==h.d.kill(u)||Ba(this,h,"_pt"),delete a[u]),"all"!==s&&(s[u]=1);return this._initted&&!this._pt&&p&&wb(this),this},Tween.to=function to(t,e,r){return new Tween(t,e,r)},Tween.from=function from(t,e){return Ya(1,arguments)},Tween.delayedCall=function delayedCall(t,e,r,i){return new Tween(e,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:t,onComplete:e,onReverseComplete:e,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},Tween.fromTo=function fromTo(t,e,r){return Ya(2,arguments)},Tween.set=function set(t,e){return e.duration=0,e.repeatDelay||(e.repeat=0),new Tween(t,e)},Tween.killTweensOf=function killTweensOf(t,e,r){return L.killTweensOf(t,e,r)},Tween}(qt);ta(te.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ja("staggerTo,staggerFrom,staggerFromTo",function(r){te[r]=function(){var t=new Gt,e=Ct.call(arguments,0);return e.splice("staggerFromTo"===r?5:4,0,0),t[r].apply(t,e)}});function qc(t,e,r){return t.setAttribute(e,r)}function yc(t,e,r,i){i.mSet(t,e,i.m.call(i.tween,r,i.mt),i)}var ie=function _setterPlain(t,e,r){return t[e]=r},ae=function _setterFunc(t,e,r){return t[e](r)},se=function _setterFuncWithParam(t,e,r,i){return t[e](i.fp,r)},ue=function _getSetter(t,e){return s(t[e])?ae:u(t[e])&&t.setAttribute?qc:ie},fe=function _renderPlain(t,e){return e.set(e.t,e.p,Math.round(1e6*(e.s+e.c*t))/1e6,e)},de=function _renderBoolean(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},pe=function _renderComplexString(t,e){var r=e._pt,i="";if(!t&&e.b)i=e.b;else if(1===t&&e.e)i=e.e;else{for(;r;)i=r.p+(r.m?r.m(r.s+r.c*t):Math.round(1e4*(r.s+r.c*t))/1e4)+i,r=r._next;i+=e.c}e.set(e.t,e.p,i,e)},_e=function _renderPropTweens(t,e){for(var r=e._pt;r;)r.r(t,r.d),r=r._next},ve=function _addPluginModifier(t,e,r,i){for(var n,a=this._pt;a;)n=a._next,a.p===i&&a.modifier(t,e,r),a=n},Te=function _killPropTweensOf(t){for(var e,r,i=this._pt;i;)r=i._next,i.p===t&&!i.op||i.op===t?Ba(this,i,"_pt"):i.dep||(e=1),i=r;return!e},be=function _sortPropTweensByPriority(t){for(var e,r,i,n,a=t._pt;a;){for(e=a._next,r=i;r&&r.pr>a.pr;)r=r._next;(a._prev=r?r._prev:n)?a._prev._next=a:i=a,(a._next=r)?r._prev=a:n=a,a=e}t._pt=i},we=(PropTween.prototype.modifier=function modifier(t,e,r){this.mSet=this.mSet||this.set,this.set=yc,this.m=t,this.mt=r,this.tween=e},PropTween);function PropTween(t,e,r,i,n,a,s,o,u){this.t=e,this.s=i,this.c=n,this.p=r,this.r=a||fe,this.d=s||this,this.set=o||ie,this.pr=u||0,(this._next=t)&&(t._prev=this)}ja(Tt+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(t){return dt[t]=1}),ht.TweenMax=ht.TweenLite=te,ht.TimelineLite=ht.TimelineMax=Gt,L=new Gt({sortChildren:!1,defaults:j,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),Y.stringFilter=Ib;function Gc(t){return(Oe[t]||Me).map(function(t){return t()})}function Hc(){var t=Date.now(),o=[];2<t-Ce&&(Gc("matchMediaInit"),ke.forEach(function(t){var e,r,i,n,a=t.queries,s=t.conditions;for(r in a)(e=h.matchMedia(a[r]).matches)&&(i=1),e!==s[r]&&(s[r]=e,n=1);n&&(t.revert(),i&&o.push(t))}),Gc("matchMediaRevert"),o.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Ce=t,Gc("matchMedia"))}var xe,ke=[],Oe={},Me=[],Ce=0,Pe=0,Se=((xe=Context.prototype).add=function add(t,i,n){function Gw(){var t,e=l,r=a.selector;return e&&e!==a&&e.data.push(a),n&&(a.selector=fb(n)),l=a,t=i.apply(a,arguments),s(t)&&a._r.push(t),l=e,a.selector=r,a.isReverted=!1,t}s(t)&&(n=i,i=t,t=s);var a=this;return a.last=Gw,t===s?Gw(a,function(t){return a.add(null,t)}):t?a[t]=Gw:Gw},xe.ignore=function ignore(t){var e=l;l=null,t(this),l=e},xe.getTweens=function getTweens(){var e=[];return this.data.forEach(function(t){return t instanceof Context?e.push.apply(e,t.getTweens()):t instanceof te&&!(t.parent&&"nested"===t.parent.data)&&e.push(t)}),e},xe.clear=function clear(){this._r.length=this.data.length=0},xe.kill=function kill(i,t){var n=this;if(i?function(){for(var t,e=n.getTweens(),r=n.data.length;r--;)"isFlip"===(t=n.data[r]).data&&(t.revert(),t.getChildren(!0,!0,!1).forEach(function(t){return e.splice(e.indexOf(t),1)}));for(e.map(function(t){return{g:t._dur||t._delay||t._sat&&!t._sat.vars.immediateRender?t.globalTime(0):-1/0,t:t}}).sort(function(t,e){return e.g-t.g||-1/0}).forEach(function(t){return t.t.revert(i)}),r=n.data.length;r--;)(t=n.data[r])instanceof Gt?"nested"!==t.data&&(t.scrollTrigger&&t.scrollTrigger.revert(),t.kill()):t instanceof te||!t.revert||t.revert(i);n._r.forEach(function(t){return t(i,n)}),n.isReverted=!0}():this.data.forEach(function(t){return t.kill&&t.kill()}),this.clear(),t)for(var e=ke.length;e--;)ke[e].id===this.id&&ke.splice(e,1)},xe.revert=function revert(t){this.kill(t||{})},Context);function Context(t,e){this.selector=e&&fb(e),this.data=[],this._r=[],this.isReverted=!1,this.id=Pe++,t&&this.add(t)}var De,Re=((De=MatchMedia.prototype).add=function add(t,e,r){v(t)||(t={matches:t});var i,n,a,s=new Se(0,r||this.scope),o=s.conditions={};for(n in l&&!s.selector&&(s.selector=l.selector),this.contexts.push(s),e=s.add("onMatch",e),s.queries=t)"all"===n?a=1:(i=h.matchMedia(t[n]))&&(ke.indexOf(s)<0&&ke.push(s),(o[n]=i.matches)&&(a=1),i.addListener?i.addListener(Hc):i.addEventListener("change",Hc));return a&&e(s,function(t){return s.add(null,t)}),this},De.revert=function revert(t){this.kill(t||{})},De.kill=function kill(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},MatchMedia);function MatchMedia(t){this.contexts=[],this.scope=t,l&&l.data.push(this)}var Ee={registerPlugin:function registerPlugin(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];e.forEach(function(t){return zb(t)})},timeline:function timeline(t){return new Gt(t)},getTweensOf:function getTweensOf(t,e){return L.getTweensOf(t,e)},getProperty:function getProperty(i,t,e,n){r(i)&&(i=Pt(i)[0]);var a=ha(i||{}).get,s=e?sa:ra;return"native"===e&&(e=""),i?t?s((mt[t]&&mt[t].get||a)(i,t,e,n)):function(t,e,r){return s((mt[t]&&mt[t].get||a)(i,t,e,r))}:i},quickSetter:function quickSetter(r,e,i){if(1<(r=Pt(r)).length){var n=r.map(function(t){return Fe.quickSetter(t,e,i)}),a=n.length;return function(t){for(var e=a;e--;)n[e](t)}}r=r[0]||{};var s=mt[e],o=ha(r),u=o.harness&&(o.harness.aliases||{})[e]||e,h=s?function(t){var e=new s;c._pt=0,e.init(r,i?t+i:t,c,0,[r]),e.render(1,e),c._pt&&_e(1,c)}:o.set(r,u);return s?h:function(t){return h(r,u,i?t+i:t,o,1)}},quickTo:function quickTo(t,i,e){function $x(t,e,r){return n.resetTo(i,t,e,r)}var r,n=Fe.to(t,ta(((r={})[i]="+=0.1",r.paused=!0,r.stagger=0,r),e||{}));return $x.tween=n,$x},isTweening:function isTweening(t){return 0<L.getTweensOf(t,!0).length},defaults:function defaults(t){return t&&t.ease&&(t.ease=jt(t.ease,j.ease)),wa(j,t||{})},config:function config(t){return wa(Y,t||{})},registerEffect:function registerEffect(t){var i=t.name,n=t.effect,e=t.plugins,a=t.defaults,r=t.extendTimeline;(e||"").split(",").forEach(function(t){return t&&!mt[t]&&!ht[t]&&T(i+" effect requires "+t+" plugin.")}),gt[i]=function(t,e,r){return n(Pt(t),ta(e||{},a),r)},r&&(Gt.prototype[i]=function(t,e,r){return this.add(gt[i](t,v(e)?e:(r=e)&&{},this),r)})},registerEase:function registerEase(t,e){Bt[t]=jt(e)},parseEase:function parseEase(t,e){return arguments.length?jt(t,e):Bt},getById:function getById(t){return L.getById(t)},exportRoot:function exportRoot(t,e){void 0===t&&(t={});var r,i,n=new Gt(t);for(n.smoothChildTiming=w(t.smoothChildTiming),L.remove(n),n._dp=0,n._time=n._tTime=L._time,r=L._first;r;)i=r._next,!e&&!r._dur&&r instanceof te&&r.vars.onComplete===r._targets[0]||Na(n,r,r._start-r._delay),r=i;return Na(L,n,0),n},context:function context(t,e){return t?new Se(t,e):l},matchMedia:function matchMedia(t){return new Re(t)},matchMediaRefresh:function matchMediaRefresh(){return ke.forEach(function(t){var e,r,i=t.conditions;for(r in i)i[r]&&(i[r]=!1,e=1);e&&t.revert()})||Hc()},addEventListener:function addEventListener(t,e){var r=Oe[t]||(Oe[t]=[]);~r.indexOf(e)||r.push(e)},removeEventListener:function removeEventListener(t,e){var r=Oe[t],i=r&&r.indexOf(e);0<=i&&r.splice(i,1)},utils:{wrap:function wrap(e,t,r){var i=t-e;return K(e)?ob(e,wrap(0,e.length),t):Za(r,function(t){return(i+(t-e)%i)%i+e})},wrapYoyo:function wrapYoyo(e,t,r){var i=t-e,n=2*i;return K(e)?ob(e,wrapYoyo(0,e.length-1),t):Za(r,function(t){return e+(i<(t=(n+(t-e)%n)%n||0)?n-t:t)})},distribute:hb,random:kb,snap:jb,normalize:function normalize(t,e,r){return St(t,e,0,1,r)},getUnit:_a,clamp:function clamp(e,r,t){return Za(t,function(t){return Mt(e,r,t)})},splitColor:Db,toArray:Pt,selector:fb,mapRange:St,pipe:function pipe(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];return function(t){return e.reduce(function(t,e){return e(t)},t)}},unitize:function unitize(e,r){return function(t){return e(parseFloat(t))+(r||_a(t))}},interpolate:function interpolate(e,i,t,n){var a=isNaN(e+i)?0:function(t){return(1-t)*e+t*i};if(!a){var s,o,u,h,l,f=r(e),c={};if(!0===t&&(n=1)&&(t=null),f)e={p:e},i={p:i};else if(K(e)&&!K(i)){for(u=[],h=e.length,l=h-2,o=1;o<h;o++)u.push(interpolate(e[o-1],e[o]));h--,a=function func(t){t*=h;var e=Math.min(l,~~t);return u[e](t-e)},t=i}else n||(e=bt(K(e)?[]:{},e));if(!u){for(s in i)$t.call(c,e,s,"get",i[s]);a=function func(t){return _e(t,c)||(f?e.p:e)}}}return Za(t,a)},shuffle:gb},install:R,effects:gt,ticker:It,updateRoot:Gt.updateRoot,plugins:mt,globalTimeline:L,core:{PropTween:we,globals:U,Tween:te,Timeline:Gt,Animation:qt,getCache:ha,_removeLinkedListItem:Ba,reverting:function reverting(){return I},context:function context(t){return t&&l&&(l.data.push(t),t._ctx=l),l},suppressOverwrites:function suppressOverwrites(t){return F=t}}};ja("to,from,fromTo,delayedCall,set,killTweensOf",function(t){return Ee[t]=te[t]}),It.add(Gt.updateRoot),c=Ee.to({},{duration:0});function Lc(t,e){for(var r=t._pt;r&&r.p!==e&&r.op!==e&&r.fp!==e;)r=r._next;return r}function Nc(t,a){return{name:t,headless:1,rawVars:1,init:function init(t,n,e){e._onInit=function(t){var e,i;if(r(n)&&(e={},ja(n,function(t){return e[t]=1}),n=e),a){for(i in e={},n)e[i]=a(n[i]);n=e}!function _addModifiers(t,e){var r,i,n,a=t._targets;for(r in e)for(i=a.length;i--;)(n=(n=t._ptLookup[i][r])&&n.d)&&(n._pt&&(n=Lc(n,r)),n&&n.modifier&&n.modifier(e[r],t,a[i],r))}(t,n)}}}}var Fe=Ee.registerPlugin({name:"attr",init:function init(t,e,r,i,n){var a,s,o;for(a in this.tween=r,e)o=t.getAttribute(a)||"",(s=this.add(t,"setAttribute",(o||0)+"",e[a],i,n,0,0,a)).op=a,s.b=o,this._props.push(a)},render:function render(t,e){for(var r=e._pt;r;)I?r.set(r.t,r.p,r.b,r):r.r(t,r.d),r=r._next}},{name:"endArray",headless:1,init:function init(t,e){for(var r=e.length;r--;)this.add(t,r,t[r]||0,e[r],0,0,0,0,0,1)}},Nc("roundProps",ib),Nc("modifiers"),Nc("snap",jb))||Ee;te.version=Gt.version=Fe.version="3.15.0",o=1,x()&&Lt();function xd(t,e){return e.set(e.t,e.p,Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function yd(t,e){return e.set(e.t,e.p,1===t?e.e:Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function zd(t,e){return e.set(e.t,e.p,t?Math.round(1e4*(e.s+e.c*t))/1e4+e.u:e.b,e)}function Ad(t,e){return e.set(e.t,e.p,1===t?e.e:t?Math.round(1e4*(e.s+e.c*t))/1e4+e.u:e.b,e)}function Bd(t,e){var r=e.s+e.c*t;e.set(e.t,e.p,~~(r+(r<0?-.5:.5))+e.u,e)}function Cd(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)}function Dd(t,e){return e.set(e.t,e.p,1!==t?e.b:e.e,e)}function Ed(t,e,r){return t.style[e]=r}function Fd(t,e,r){return t.style.setProperty(e,r)}function Gd(t,e,r){return t._gsap[e]=r}function Hd(t,e,r){return t._gsap.scaleX=t._gsap.scaleY=r}function Id(t,e,r,i,n){var a=t._gsap;a.scaleX=a.scaleY=r,a.renderTransform(n,a)}function Jd(t,e,r,i,n){var a=t._gsap;a[e]=r,a.renderTransform(n,a)}function Md(t,e){var r=this,i=this.target,n=i.style,a=i._gsap;if(t in ur&&n){if(this.tfm=this.tfm||{},"transform"===t)return _r.transform.split(",").forEach(function(t){return Md.call(r,t,e)});if(~(t=_r[t]||t).indexOf(",")?t.split(",").forEach(function(t){return r.tfm[t]=wr(i,t)}):this.tfm[t]=a.x?a[t]:wr(i,t),t===gr&&(this.tfm.zOrigin=a.zOrigin),0<=this.props.indexOf(mr))return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(gr,e,"")),t=mr}(n||e)&&this.props.push(t,e,n[t])}function Nd(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))}function Od(){var t,e,r=this.props,i=this.target,n=i.style,a=i._gsap;for(t=0;t<r.length;t+=3)r[t+1]?2===r[t+1]?i[r[t]](r[t+2]):i[r[t]]=r[t+2]:r[t+2]?n[r[t]]=r[t+2]:n.removeProperty("--"===r[t].substr(0,2)?r[t]:r[t].replace(cr,"-$1").toLowerCase());if(this.tfm){for(e in this.tfm)a[e]=this.tfm[e];a.svg&&(a.renderTransform(),i.setAttribute("data-svg-origin",this.svgo||"")),(t=je())&&t.isStart||n[mr]||(Nd(n),a.zOrigin&&n[gr]&&(n[gr]+=" "+a.zOrigin+"px",a.zOrigin=0,a.renderTransform()),a.uncache=1)}}function Pd(t,e){var r={target:t,props:[],revert:Od,save:Md};return t._gsap||Fe.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(t){return r.save(t)}),r}function Rd(t,e){var r=Le.createElementNS?Le.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Le.createElement(t);return r&&r.style?r:Le.createElement(t)}function Sd(t,e,r){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(cr,"-$1").toLowerCase())||i.getPropertyValue(e)||!r&&Sd(t,yr(e)||e,1)||""}function Vd(){(function _windowExists(){return"undefined"!=typeof window})()&&window.document&&(Ie=window,Le=Ie.document,Be=Le.documentElement,Ue=Rd("div")||{style:{}},Rd("div"),mr=yr(mr),gr=mr+"Origin",Ue.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ve=!!yr("perspective"),je=Fe.core.reverting,Ne=1)}function Wd(t){var e,r=t.ownerSVGElement,i=Rd("svg",r&&r.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0);n.style.display="block",i.appendChild(n),Be.appendChild(i);try{e=n.getBBox()}catch(t){}return i.removeChild(n),Be.removeChild(i),e}function Xd(t,e){for(var r=e.length;r--;)if(t.hasAttribute(e[r]))return t.getAttribute(e[r])}function Yd(e){var r,i;try{r=e.getBBox()}catch(t){r=Wd(e),i=1}return r&&(r.width||r.height)||i||(r=Wd(e)),!r||r.width||r.x||r.y?r:{x:+Xd(e,["x","cx","x1"])||0,y:+Xd(e,["y","cy","y1"])||0,width:0,height:0}}function Zd(t){return!(!t.getCTM||t.parentNode&&!t.ownerSVGElement||!Yd(t))}function $d(t,e){if(e){var r,i=t.style;e in ur&&e!==gr&&(e=mr),i.removeProperty?("ms"!==(r=e.substr(0,2))&&"webkit"!==e.substr(0,6)||(e="-"+e),i.removeProperty("--"===r?e:e.replace(cr,"-$1").toLowerCase())):i.removeAttribute(e)}}function _d(t,e,r,i,n,a){var s=new we(t._pt,e,r,0,1,a?Dd:Cd);return(t._pt=s).b=i,s.e=n,t._props.push(r),s}function ce(t,e,r,i){var n,a,s,o,u=parseFloat(r)||0,h=(r+"").trim().substr((u+"").length)||"px",l=Ue.style,f=dr.test(e),c="svg"===t.tagName.toLowerCase(),d=(c?"client":"offset")+(f?"Width":"Height"),p="px"===i,_="%"===i;if(i===h||!u||Tr[i]||Tr[h])return u;if("px"===h||p||(u=ce(t,e,r,"px")),o=t.getCTM&&Zd(t),(_||"%"===h)&&(ur[e]||~e.indexOf("adius")))return n=o?t.getBBox()[f?"width":"height"]:t[d],ka(_?u/n*100:u/100*n);if(l[f?"width":"height"]=100+(p?h:i),a="rem"!==i&&~e.indexOf("adius")||"em"===i&&t.appendChild&&!c?t:t.parentNode,o&&(a=(t.ownerSVGElement||{}).parentNode),a&&a!==Le&&a.appendChild||(a=Le.body),(s=a._gsap)&&_&&s.width&&f&&s.time===It.time&&!s.uncache)return ka(u/s.width*100);if(!_||"height"!==e&&"width"!==e)!_&&"%"!==h||br[Sd(a,"display")]||(l.position=Sd(t,"position")),a===t&&(l.position="static"),a.appendChild(Ue),n=Ue[d],a.removeChild(Ue),l.position="absolute";else{var m=t.style[e];t.style[e]=100+i,n=t[d],m?t.style[e]=m:$d(t,e)}return f&&_&&((s=ha(a)).time=It.time,s.width=a[d]),ka(p?n*u/100:n&&u?100/n*u:0)}function ee(t,e,r,i){if(!r||"none"===r){var n=yr(e,t,1),a=n&&Sd(t,n,1);a&&a!==r?(e=n,r=a):"borderColor"===e&&(r=Sd(t,"borderTopColor"))}var s,o,u,h,l,f,c,d,p,_,m,g=new we(this._pt,t.style,e,0,1,pe),v=0,y=0;if(g.b=r,g.e=i,r+="","var(--"===(i+="").substring(0,6)&&(i=Sd(t,i.substring(4,i.indexOf(")")))),"auto"===i&&(f=t.style[e],t.style[e]=i,i=Sd(t,e)||i,f?t.style[e]=f:$d(t,e)),Ib(s=[r,i]),i=s[1],u=(r=s[0]).match(nt)||[],(i.match(nt)||[]).length){for(;o=nt.exec(i);)c=o[0],p=i.substring(v,o.index),l?l=(l+1)%5:"rgba("!==p.substr(-5)&&"hsla("!==p.substr(-5)||(l=1),c!==(f=u[y++]||"")&&(h=parseFloat(f)||0,m=f.substr((h+"").length),"="===c.charAt(1)&&(c=ma(h,c)+m),d=parseFloat(c),_=c.substr((d+"").length),v=nt.lastIndex-_.length,_||(_=_||Y.units[e]||m,v===i.length&&(i+=_,g.e+=_)),m!==_&&(h=ce(t,e,f,_)||0),g._pt={_next:g._pt,p:p||1===y?p:",",s:h,c:d-h,m:l&&l<4||"zIndex"===e?Math.round:0});g.c=v<i.length?i.substring(v,i.length):""}else g.r="display"===e&&"none"===i?Dd:Cd;return st.test(i)&&(g.e=0),this._pt=g}function ge(t){var e=t.split(" "),r=e[0],i=e[1]||"50%";return"top"!==r&&"bottom"!==r&&"left"!==i&&"right"!==i||(t=r,r=i,i=t),e[0]=xr[r]||r,e[1]=xr[i]||i,e.join(" ")}function he(t,e){if(e.tween&&e.tween._time===e.tween._dur){var r,i,n,a=e.t,s=a.style,o=e.u,u=a._gsap;if("all"===o||!0===o)s.cssText="",i=1;else for(n=(o=o.split(",")).length;-1<--n;)r=o[n],ur[r]&&(i=1,r="transformOrigin"===r?gr:mr),$d(a,r);i&&($d(a,mr),u&&(u.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",Cr(a,1),u.uncache=1,Nd(s)))}}function le(t){return"matrix(1, 0, 0, 1, 0, 0)"===t||"none"===t||!t}function me(t){var e=Sd(t,mr);return le(e)?Or:e.substr(7).match(it).map(ka)}function ne(t,e){var r,i,n,a,s=t._gsap||ha(t),o=t.style,u=me(t);return s.svg&&t.getAttribute("transform")?"1,0,0,1,0,0"===(u=[(n=t.transform.baseVal.consolidate().matrix).a,n.b,n.c,n.d,n.e,n.f]).join(",")?Or:u:(u!==Or||t.offsetParent||t===Be||s.svg||(n=o.display,o.display="block",(r=t.parentNode)&&(t.offsetParent||t.getBoundingClientRect().width)||(a=1,i=t.nextElementSibling,Be.appendChild(t)),u=me(t),n?o.display=n:$d(t,"display"),a&&(i?r.insertBefore(t,i):r?r.appendChild(t):Be.removeChild(t))),e&&6<u.length?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)}function oe(t,e,r,i,n,a){var s,o,u,h=t._gsap,l=n||ne(t,!0),f=h.xOrigin||0,c=h.yOrigin||0,d=h.xOffset||0,p=h.yOffset||0,_=l[0],m=l[1],g=l[2],v=l[3],y=l[4],T=l[5],b=e.split(" "),w=parseFloat(b[0])||0,x=parseFloat(b[1])||0;r?l!==Or&&(o=_*v-m*g)&&(u=w*(-m/o)+x*(_/o)-(_*T-m*y)/o,w=w*(v/o)+x*(-g/o)+(g*T-v*y)/o,x=u):(w=(s=Yd(t)).x+(~b[0].indexOf("%")?w/100*s.width:w),x=s.y+(~(b[1]||b[0]).indexOf("%")?x/100*s.height:x)),i||!1!==i&&h.smooth?(y=w-f,T=x-c,h.xOffset=d+(y*_+T*g)-y,h.yOffset=p+(y*m+T*v)-T):h.xOffset=h.yOffset=0,h.xOrigin=w,h.yOrigin=x,h.smooth=!!i,h.origin=e,h.originIsAbsolute=!!r,t.style[gr]="0px 0px",a&&(_d(a,h,"xOrigin",f,w),_d(a,h,"yOrigin",c,x),_d(a,h,"xOffset",d,h.xOffset),_d(a,h,"yOffset",p,h.yOffset)),t.setAttribute("data-svg-origin",w+" "+x)}function re(t,e,r){var i=_a(e);return ka(parseFloat(e)+parseFloat(ce(t,"x",r+"px",i)))+i}function ye(t,e,i,n,a){var s,o,u=360,h=r(a),l=parseFloat(a)*(h&&~a.indexOf("rad")?hr:1)-n,f=n+l+"deg";return h&&("short"===(s=a.split("_")[1])&&(l%=u)!==l%180&&(l+=l<0?u:-u),"cw"===s&&l<0?l=(l+36e9)%u-~~(l/u)*u:"ccw"===s&&0<l&&(l=(l-36e9)%u-~~(l/u)*u)),t._pt=o=new we(t._pt,e,i,n,l,yd),o.e=f,o.u="deg",t._props.push(i),o}function ze(t,e){for(var r in e)t[r]=e[r];return t}function Ae(t,e,r){var i,n,a,s,o,u,h,l=ze({},r._gsap),f=r.style;for(n in l.svg?(a=r.getAttribute("transform"),r.setAttribute("transform",""),f[mr]=e,i=Cr(r,1),$d(r,mr),r.setAttribute("transform",a)):(a=getComputedStyle(r)[mr],f[mr]=e,i=Cr(r,1),f[mr]=a),ur)(a=l[n])!==(s=i[n])&&"perspective,force3D,transformOrigin,svgOrigin".indexOf(n)<0&&(o=_a(a)!==(h=_a(s))?ce(r,n,a,h):parseFloat(a),u=parseFloat(s),t._pt=new we(t._pt,i,n,o,u-o,xd),t._pt.u=h||0,t._props.push(n));ze(i,l)}var Ie,Le,Be,Ne,Ue,Ye,je,Ve,Xe=Bt.Power0,qe=Bt.Power1,Ge=Bt.Power2,Ze=Bt.Power3,We=Bt.Power4,$e=Bt.Linear,He=Bt.Quad,Qe=Bt.Cubic,Je=Bt.Quart,Ke=Bt.Quint,tr=Bt.Strong,er=Bt.Elastic,rr=Bt.Back,ir=Bt.SteppedEase,nr=Bt.Bounce,ar=Bt.Sine,sr=Bt.Expo,or=Bt.Circ,ur={},hr=180/Math.PI,lr=Math.PI/180,fr=Math.atan2,cr=/([A-Z])/g,dr=/(left|right|width|margin|padding|x)/i,pr=/[\s,\(]\S/,_r={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},mr="transform",gr=mr+"Origin",vr="O,Moz,ms,Ms,Webkit".split(","),yr=function _checkPropPrefix(t,e,r){var i=(e||Ue).style,n=5;if(t in i&&!r)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);n--&&!(vr[n]+t in i););return n<0?null:(3===n?"ms":0<=n?vr[n]:"")+t},Tr={deg:1,rad:1,turn:1},br={grid:1,flex:1},wr=function _get(t,e,r,i){var n;return Ne||Vd(),e in _r&&"transform"!==e&&~(e=_r[e]).indexOf(",")&&(e=e.split(",")[0]),ur[e]&&"transform"!==e?(n=Cr(t,i),n="transformOrigin"!==e?n[e]:n.svg?n.origin:Pr(Sd(t,gr))+" "+n.zOrigin+"px"):(n=t.style[e])&&"auto"!==n&&!i&&!~(n+"").indexOf("calc(")||(n=kr[e]&&kr[e](t,e,r)||Sd(t,e)||ia(t,e)||("opacity"===e?1:0)),r&&!~(n+"").trim().indexOf(" ")?ce(t,e,n,r)+r:n},xr={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},kr={clearProps:function clearProps(t,e,r,i,n){if("isFromStart"!==n.data){var a=t._pt=new we(t._pt,e,r,0,0,he);return a.u=i,a.pr=-10,a.tween=n,t._props.push(r),1}}},Or=[1,0,0,1,0,0],Mr={},Cr=function _parseTransform(t,e){var r=t._gsap||new Xt(t);if("x"in r&&!e&&!r.uncache)return r;var i,n,a,s,o,u,h,l,f,c,d,p,_,m,g,v,y,T,b,w,x,k,O,M,C,P,S,A,D,z,R,E,F=t.style,I=r.scaleX<0,L="deg",B=getComputedStyle(t),N=Sd(t,gr)||"0";return i=n=a=u=h=l=f=c=d=0,s=o=1,r.svg=!(!t.getCTM||!Zd(t)),B.translate&&("none"===B.translate&&"none"===B.scale&&"none"===B.rotate||(F[mr]=("none"!==B.translate?"translate3d("+(B.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+("none"!==B.rotate?"rotate("+B.rotate+") ":"")+("none"!==B.scale?"scale("+B.scale.split(" ").join(",")+") ":"")+("none"!==B[mr]?B[mr]:"")),F.scale=F.rotate=F.translate="none"),m=ne(t,r.svg),r.svg&&(M=r.uncache?(C=t.getBBox(),N=r.xOrigin-C.x+"px "+(r.yOrigin-C.y)+"px",""):!e&&t.getAttribute("data-svg-origin"),oe(t,M||N,!!M||r.originIsAbsolute,!1!==r.smooth,m)),p=r.xOrigin||0,_=r.yOrigin||0,m!==Or&&(T=m[0],b=m[1],w=m[2],x=m[3],i=k=m[4],n=O=m[5],6===m.length?(s=Math.sqrt(T*T+b*b),o=Math.sqrt(x*x+w*w),u=T||b?fr(b,T)*hr:0,(f=w||x?fr(w,x)*hr+u:0)&&(o*=Math.abs(Math.cos(f*lr))),r.svg&&(i-=p-(p*T+_*w),n-=_-(p*b+_*x))):(E=m[6],z=m[7],S=m[8],A=m[9],D=m[10],R=m[11],i=m[12],n=m[13],a=m[14],h=(g=fr(E,D))*hr,g&&(M=k*(v=Math.cos(-g))+S*(y=Math.sin(-g)),C=O*v+A*y,P=E*v+D*y,S=k*-y+S*v,A=O*-y+A*v,D=E*-y+D*v,R=z*-y+R*v,k=M,O=C,E=P),l=(g=fr(-w,D))*hr,g&&(v=Math.cos(-g),R=x*(y=Math.sin(-g))+R*v,T=M=T*v-S*y,b=C=b*v-A*y,w=P=w*v-D*y),u=(g=fr(b,T))*hr,g&&(M=T*(v=Math.cos(g))+b*(y=Math.sin(g)),C=k*v+O*y,b=b*v-T*y,O=O*v-k*y,T=M,k=C),h&&359.9<Math.abs(h)+Math.abs(u)&&(h=u=0,l=180-l),s=ka(Math.sqrt(T*T+b*b+w*w)),o=ka(Math.sqrt(O*O+E*E)),g=fr(k,O),f=2e-4<Math.abs(g)?g*hr:0,d=R?1/(R<0?-R:R):0),r.svg&&(M=t.getAttribute("transform"),r.forceCSS=t.setAttribute("transform","")||!le(Sd(t,mr)),M&&t.setAttribute("transform",M))),90<Math.abs(f)&&Math.abs(f)<270&&(I?(s*=-1,f+=u<=0?180:-180,u+=u<=0?180:-180):(o*=-1,f+=f<=0?180:-180)),e=e||r.uncache,r.x=i-((r.xPercent=i&&(!e&&r.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-i)?-50:0)))?t.offsetWidth*r.xPercent/100:0)+"px",r.y=n-((r.yPercent=n&&(!e&&r.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-n)?-50:0)))?t.offsetHeight*r.yPercent/100:0)+"px",r.z=a+"px",r.scaleX=ka(s),r.scaleY=ka(o),r.rotation=ka(u)+L,r.rotationX=ka(h)+L,r.rotationY=ka(l)+L,r.skewX=f+L,r.skewY=c+L,r.transformPerspective=d+"px",(r.zOrigin=parseFloat(N.split(" ")[2])||!e&&r.zOrigin||0)&&(F[gr]=Pr(N)),r.xOffset=r.yOffset=0,r.force3D=Y.force3D,r.renderTransform=r.svg?Er:Ve?Rr:Sr,r.uncache=0,r},Pr=function _firstTwoOnly(t){return(t=t.split(" "))[0]+" "+t[1]},Sr=function _renderNon3DTransforms(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Rr(t,e)},Ar="0deg",Dr="0px",zr=") ",Rr=function _renderCSSTransforms(t,e){var r=e||this,i=r.xPercent,n=r.yPercent,a=r.x,s=r.y,o=r.z,u=r.rotation,h=r.rotationY,l=r.rotationX,f=r.skewX,c=r.skewY,d=r.scaleX,p=r.scaleY,_=r.transformPerspective,m=r.force3D,g=r.target,v=r.zOrigin,y="",T="auto"===m&&t&&1!==t||!0===m;if(v&&(l!==Ar||h!==Ar)){var b,w=parseFloat(h)*lr,x=Math.sin(w),k=Math.cos(w);w=parseFloat(l)*lr,b=Math.cos(w),a=re(g,a,x*b*-v),s=re(g,s,-Math.sin(w)*-v),o=re(g,o,k*b*-v+v)}_!==Dr&&(y+="perspective("+_+zr),(i||n)&&(y+="translate("+i+"%, "+n+"%) "),!T&&a===Dr&&s===Dr&&o===Dr||(y+=o!==Dr||T?"translate3d("+a+", "+s+", "+o+") ":"translate("+a+", "+s+zr),u!==Ar&&(y+="rotate("+u+zr),h!==Ar&&(y+="rotateY("+h+zr),l!==Ar&&(y+="rotateX("+l+zr),f===Ar&&c===Ar||(y+="skew("+f+", "+c+zr),1===d&&1===p||(y+="scale("+d+", "+p+zr),g.style[mr]=y||"translate(0, 0)"},Er=function _renderSVGTransforms(t,e){var r,i,n,a,s,o=e||this,u=o.xPercent,h=o.yPercent,l=o.x,f=o.y,c=o.rotation,d=o.skewX,p=o.skewY,_=o.scaleX,m=o.scaleY,g=o.target,v=o.xOrigin,y=o.yOrigin,T=o.xOffset,b=o.yOffset,w=o.forceCSS,x=parseFloat(l),k=parseFloat(f);c=parseFloat(c),d=parseFloat(d),(p=parseFloat(p))&&(d+=p=parseFloat(p),c+=p),c||d?(c*=lr,d*=lr,r=Math.cos(c)*_,i=Math.sin(c)*_,n=Math.sin(c-d)*-m,a=Math.cos(c-d)*m,d&&(p*=lr,s=Math.tan(d-p),n*=s=Math.sqrt(1+s*s),a*=s,p&&(s=Math.tan(p),r*=s=Math.sqrt(1+s*s),i*=s)),r=ka(r),i=ka(i),n=ka(n),a=ka(a)):(r=_,a=m,i=n=0),(x&&!~(l+"").indexOf("px")||k&&!~(f+"").indexOf("px"))&&(x=ce(g,"x",l,"px"),k=ce(g,"y",f,"px")),(v||y||T||b)&&(x=ka(x+v-(v*r+y*n)+T),k=ka(k+y-(v*i+y*a)+b)),(u||h)&&(s=g.getBBox(),x=ka(x+u/100*s.width),k=ka(k+h/100*s.height)),s="matrix("+r+","+i+","+n+","+a+","+x+","+k+")",g.setAttribute("transform",s),w&&(g.style[mr]=s)};ja("padding,margin,Width,Radius",function(e,r){var t="Right",i="Bottom",n="Left",o=(r<3?["Top",t,i,n]:["Top"+n,"Top"+t,i+t,i+n]).map(function(t){return r<2?e+t:"border"+t+e});kr[1<r?"border"+e:e]=function(e,t,r,i,n){var a,s;if(arguments.length<4)return a=o.map(function(t){return wr(e,t,r)}),5===(s=a.join(" ")).split(a[0]).length?a[0]:s;a=(i+"").split(" "),s={},o.forEach(function(t,e){return s[t]=a[e]=a[e]||a[(e-1)/2|0]}),e.init(t,s,n)}});var Fr,Ir,Lr,Br={name:"css",register:Vd,targetTest:function targetTest(t){return t.style&&t.nodeType},init:function init(t,e,i,n,a){var s,o,u,h,l,f,c,d,p,_,m,g,v,y,T,b,w,x=this._props,k=t.style,O=i.vars.startAt;for(c in Ne||Vd(),this.styles=this.styles||Pd(t),b=this.styles.props,this.tween=i,e)if("autoRound"!==c&&(o=e[c],!mt[c]||!cc(c,e,i,n,t,a)))if(l=typeof o,f=kr[c],"function"===l&&(l=typeof(o=o.call(i,n,t,a))),"string"===l&&~o.indexOf("random(")&&(o=rb(o)),f)f(this,t,c,o,i)&&(T=1);else if("--"===c.substr(0,2))s=(getComputedStyle(t).getPropertyValue(c)+"").trim(),o+="",Et.lastIndex=0,Et.test(s)||(d=_a(s),(p=_a(o))?d!==p&&(s=ce(t,c,s,p)+p):d&&(o+=d)),this.add(k,"setProperty",s,o,n,a,0,0,c),x.push(c),b.push(c,0,k[c]);else if("undefined"!==l){if(O&&c in O?(s="function"==typeof O[c]?O[c].call(i,n,t,a):O[c],r(s)&&~s.indexOf("random(")&&(s=rb(s)),_a(s+"")||"auto"===s||(s+=Y.units[c]||_a(wr(t,c))||""),"="===(s+"").charAt(1)&&(s=wr(t,c))):s=wr(t,c),h=parseFloat(s),(_="string"===l&&"="===o.charAt(1)&&o.substr(0,2))&&(o=o.substr(2)),u=parseFloat(o),c in _r&&("autoAlpha"===c&&(1===h&&"hidden"===wr(t,"visibility")&&u&&(h=0),b.push("visibility",0,k.visibility),_d(this,k,"visibility",h?"inherit":"hidden",u?"inherit":"hidden",!u)),"scale"!==c&&"transform"!==c&&~(c=_r[c]).indexOf(",")&&(c=c.split(",")[0])),m=c in ur){if(this.styles.save(c),w=o,"string"===l&&"var(--"===o.substring(0,6)){if("calc("===(o=Sd(t,o.substring(4,o.indexOf(")")))).substring(0,5)){var M=t.style.perspective;t.style.perspective=o,o=Sd(t,"perspective"),M?t.style.perspective=M:$d(t,"perspective")}u=parseFloat(o)}if(g||((v=t._gsap).renderTransform&&!e.parseTransform||Cr(t,e.parseTransform),y=!1!==e.smoothOrigin&&v.smooth,(g=this._pt=new we(this._pt,k,mr,0,1,v.renderTransform,v,0,-1)).dep=1),"scale"===c)this._pt=new we(this._pt,v,"scaleY",v.scaleY,(_?ma(v.scaleY,_+u):u)-v.scaleY||0,xd),this._pt.u=0,x.push("scaleY",c),c+="X";else{if("transformOrigin"===c){b.push(gr,0,k[gr]),o=ge(o),v.svg?oe(t,o,0,y,0,this):((p=parseFloat(o.split(" ")[2])||0)!==v.zOrigin&&_d(this,v,"zOrigin",v.zOrigin,p),_d(this,k,c,Pr(s),Pr(o)));continue}if("svgOrigin"===c){oe(t,o,1,y,0,this);continue}if(c in Mr){ye(this,v,c,h,_?ma(h,_+o):o);continue}if("smoothOrigin"===c){_d(this,v,"smooth",v.smooth,o);continue}if("force3D"===c){v[c]=o;continue}if("transform"===c){Ae(this,o,t);continue}}}else c in k||(c=yr(c)||c);if(m||(u||0===u)&&(h||0===h)&&!pr.test(o)&&c in k)u=u||0,(d=(s+"").substr((h+"").length))!==(p=_a(o)||(c in Y.units?Y.units[c]:d))&&(h=ce(t,c,s,p)),this._pt=new we(this._pt,m?v:k,c,h,(_?ma(h,_+u):u)-h,m||"px"!==p&&"zIndex"!==c||!1===e.autoRound?xd:Bd),this._pt.u=p||0,m&&w!==o?(this._pt.b=s,this._pt.e=w,this._pt.r=Ad):d!==p&&"%"!==p&&(this._pt.b=s,this._pt.r=zd);else if(c in k)ee.call(this,t,c,s,_?_+o:o);else if(c in t)this.add(t,c,s||t[c],_?_+o:o,n,a);else if("parseTransform"!==c){S(c,o);continue}m||(c in k?b.push(c,0,k[c]):"function"==typeof t[c]?b.push(c,2,t[c]()):b.push(c,1,s||t[c])),x.push(c)}T&&be(this)},render:function render(t,e){if(e.tween._time||!je())for(var r=e._pt;r;)r.r(t,r.d),r=r._next;else e.styles.revert()},get:wr,aliases:_r,getSetter:function getSetter(t,e,r){var i=_r[e];return i&&i.indexOf(",")<0&&(e=i),e in ur&&e!==gr&&(t._gsap.x||wr(t,"x"))?r&&Ye===r?"scale"===e?Hd:Gd:(Ye=r||{})&&("scale"===e?Id:Jd):t.style&&!u(t.style[e])?Ed:~e.indexOf("-")?Fd:ue(t,e)},core:{_removeProperty:$d,_getMatrix:ne}};Fe.utils.checkPrefix=yr,Fe.core.getStyleSaver=Pd,Lr=ja((Fr="x,y,z,scale,scaleX,scaleY,xPercent,yPercent")+","+(Ir="rotation,rotationX,rotationY,skewX,skewY")+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(t){ur[t]=1}),ja(Ir,function(t){Y.units[t]="deg",Mr[t]=1}),_r[Lr[13]]=Fr+","+Ir,ja("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(t){var e=t.split(":");_r[e[1]]=Lr[e[0]]}),ja("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(t){Y.units[t]="px"}),Fe.registerPlugin(Br);var Nr=Fe.registerPlugin(Br)||Fe,Ur=Nr.core.Tween;e.Back=rr,e.Bounce=nr,e.CSSPlugin=Br,e.Circ=or,e.Cubic=Qe,e.Elastic=er,e.Expo=sr,e.Linear=$e,e.Power0=Xe,e.Power1=qe,e.Power2=Ge,e.Power3=Ze,e.Power4=We,e.Quad=He,e.Quart=Je,e.Quint=Ke,e.Sine=ar,e.SteppedEase=ir,e.Strong=tr,e.TimelineLite=Gt,e.TimelineMax=Gt,e.TweenLite=te,e.TweenMax=Ur,e.default=Nr,e.gsap=Nr;if (typeof(window)==="undefined"||window!==e){Object.defineProperty(e,"__esModule",{value:!0})} else {delete e.default}});
;
/* 由 ~/.agent-shared/ui-kit/build.py 从 motion.src.js 和 tokens.json 生成，不要直接改 */
/* KitMotion：动效的共用调用方式。build.py 把 tokens.json 的曲线和时长填进下面的 M，生成 motion.js。
   不要改生成出来的 motion.js，改这里或 tokens.json。规则在 sections/1-interaction.md「动效」。
   - CSS 页面：直接写 var(--ease-spring) var(--dur-spring)，不用这个文件。
   - GSAP（作品集）：页面里写 ease: 'ease-spring'、duration: KitMotion.s('dur-spring')。旧名字 ui.out / ui.inOut / ui.move / ui.spring 照旧能用。
   - 脚本（WAAPI、requestAnimationFrame）：KitMotion.css('ease-move')、KitMotion.ms('dur-move')、KitMotion.ease('ease-spring')(t)。
   - 跟手的东西松手：KitMotion.release({ from, to, velocity, onUpdate, onDone })，手指速度当初速度。 */
(function () {
  var M = {"dur-tip": "125ms", "dur-fast": "150ms", "dur-press": "160ms", "dur-toast": "200ms", "dur-max": "500ms", "dur-large": "300ms", "dur-pop": "380ms", "dur-move": "400ms", "dur-spring": "500ms", "dur-highlight": "1600ms", "loop-spin": "1000ms", "loop-shimmer": "2000ms", "ease-out": "cubic-bezier(0.23, 1, 0.32, 1)", "ease-in-out": "cubic-bezier(0.77, 0, 0.175, 1)", "ease-move": "cubic-bezier(0.38, 0.7, 0.125, 1)", "ease-spring": "linear(0, 0.034, 0.114, 0.215, 0.321, 0.423, 0.516, 0.599, 0.671, 0.732, 0.783, 0.825, 0.86, 0.888, 0.911, 0.93, 0.944, 0.956, 0.966, 0.973, 0.979, 0.983, 0.987, 0.99, 0.992, 0.994, 0.995, 0.996, 0.997, 0.998, 0.998, 0.999, 1)", "ease-pop": "linear(0, 0.018, 0.065, 0.132, 0.212, 0.298, 0.386, 0.473, 0.555, 0.631, 0.7, 0.762, 0.815, 0.862, 0.901, 0.933, 0.959, 0.98, 0.996, 1.008, 1.017, 1.023, 1.026, 1.028, 1.028, 1.028, 1.026, 1.024, 1.022, 1.019, 1.017, 1.014, 1.012, 1.01, 1.008, 1.006, 1.005, 1.004, 1.003, 1.002, 1)", "ease-long": "cubic-bezier(0.4, 0, 0.2, 1)"};   // { 'ease-out': 'cubic-bezier(…)', 'dur-spring': '500ms', … }

  function bezier(x1, y1, x2, y2) {
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      var lo = 0, hi = 1, t = x;
      for (var i = 0; i < 26; i++) { t = (lo + hi) / 2; var xt = 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t; if (xt < x) lo = t; else hi = t; }
      return 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
    };
  }
  function piecewise(pts) {   // CSS linear() 的点等距分布时的插值
    var n = pts.length - 1;
    return function (x) { if (x <= 0) return pts[0]; if (x >= 1) return pts[n]; var f = x * n, i = Math.floor(f); return pts[i] + (pts[i + 1] - pts[i]) * (f - i); };
  }
  function parse(v) {
    var m = /cubic-bezier\(([^)]*)\)/.exec(v);
    if (m) return bezier.apply(null, m[1].split(',').map(Number));
    m = /linear\(([^)]*)\)/.exec(v);
    if (m) return piecewise(m[1].split(',').map(Number));
    if (v === 'linear') return function (x) { return x; };
    return bezier(0.25, 0.1, 0.25, 1);   // ease
  }

  var cache = {};
  var K = {
    tokens: M,
    css: function (name) { if (!(name in M)) throw new Error('KitMotion：没有 ' + name); return M[name]; },
    ms: function (name) { return parseFloat(K.css(name)); },
    s: function (name) { return K.ms(name) / 1000; },
    ease: function (name) { return cache[name] || (cache[name] = parse(K.css(name))); },
    /* 松手弹簧：Telegram iOS 面板松手的 customSpring(damping 124) 压进 350ms，阻尼比 0.92，不回弹。
       正在动时再按住，调返回值的 stop()，拿到当前位置和速度接着跟手。 */
    release: function (o) {
      var w = 19.17, z = 0.924, y = o.from, v = o.velocity || 0, to = o.to, raf = 0, last = performance.now(), done = false;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { o.onUpdate(to); if (o.onDone) o.onDone(); return { stop: function () { return { value: to, velocity: 0 }; } }; }
      function step(now) {
        var dt = Math.min(0.25, (now - last) / 1000) / (o.slow || 1), n = Math.ceil(dt / 0.002) || 1, h = dt / n; last = now;
        for (var i = 0; i < n; i++) { v += (-w * w * (y - to) - 2 * z * w * v) * h; y += v * h; }
        if (Math.abs(y - to) < 0.3 && Math.abs(v) < 5) { y = to; v = 0; done = true; o.onUpdate(y); if (o.onDone) o.onDone(); return; }
        o.onUpdate(y); raf = requestAnimationFrame(step);
      }
      raf = requestAnimationFrame(step);
      return { stop: function () { cancelAnimationFrame(raf); return { value: y, velocity: done ? 0 : v }; } };
    },
    /* 把曲线注册进 GSAP：新名字和 CSS 变量同名，旧名字指到对应的新曲线 */
    gsap: function (g) {
      if (!g || g.__kitMotion) return; g.__kitMotion = true;
      Object.keys(M).forEach(function (n) { if (n.indexOf('ease-') === 0) g.registerEase(n, K.ease(n)); });
      var old = { 'ui.out': 'ease-out', 'ui.inOut': 'ease-move', 'ui.move': 'ease-long', 'ui.spring': 'ease-spring' };
      Object.keys(old).forEach(function (n) { g.registerEase(n, K.ease(old[n])); });
      g.defaults({ ease: 'ease-out' });
    }
  };
  window.KitMotion = K;
  if (window.gsap) K.gsap(window.gsap);
  /* 没有引 kit.css 的页面（作品集、风格文件）也能写 var(--ease-pop) var(--dur-pop)：
     用 :where(:root) 注入，优先级为 0，页面或 kit.css 自己定义了同名变量就以它们为准 */
  if (document.head && !document.getElementById('kit-motion-vars')) {
    var st = document.createElement('style'); st.id = 'kit-motion-vars';
    st.textContent = ':where(:root){' + Object.keys(M).map(function (n) { return '--' + n + ':' + M[n]; }).join(';') + '}';
    document.head.appendChild(st);
  }
})();
;
// 作品集起始项目：缩放、翻页、入场动效、终态、打印模式、Figma 抓取模式。
// 每页用 Kit.page('页号', tl => { ... }) 注册入场动画。tl 是暂停的 GSAP 时间线：
//   演示模式：每次进入页面从头播放；?scroll 保留滚进入场。
//   打印 / Figma：直接跳到 progress(1)，也就是终态。PDF 和 Figma 只拿终态。
//   减少动态（系统设置里开了）：不做任何位移，终态整页 0.3 秒淡入（UI 规范 M-15，HIG：用溶解代替运动）。
//   动效原则（UI 规范 M-14）：东西从触发它、或它在物理上所在的地方展开（胶囊从摄像头开孔里伸出来，
//   浮层从点的按钮那里展开），不从画面外随便飞进来；用不回弹的弹簧或 ease-out，不超过 0.5 秒。
//
// 页面可以直接写在 index.html 里，也可以拆成单独文件：
//   <section class="pg" data-page="04" data-name="超级岛 04" data-src="pages/04.html"></section>
//   pages/04.html 里写 <div class="cv">…</div>，可以带 <style> 和 <script>（里面的 Kit.page 照常注册）。
//   拆成文件后要用本地服务打开（pf serve），浏览器直接打开文件时读不到 pages/。
//
// 地址参数：
//   ?static          静态审阅：入场跳终态，不建循环，翻页只淡入淡出
//   ?scroll          保留滚动翻页，供滚动预览使用
//   ?print           打印模式：每页 1920×1080，终态，不缩放
//   ?only=01,04      只保留这几页（缩略图和 Figma 抓取用）
//   ?figma           Figma 抓取模式：选中的页按原尺寸竖排，终态，没有任何界面元素
//   &rows            和 ?figma 一起用：按 data-project 每个项目一行
//   &noguide         和 ?figma 一起用：不显示说明框（脚本检查用）
//   ?accent=&bg=&texture=  给所有页换皮肤（强调色、底色、背景质感），选风格工具和截图用
//
// 设计稿边界 <pf-design>（冲 2026-10-14）：作品集的风格只管容器层，案例的设计稿放进边界，原样显示。
//   <pf-design class="p04-isl" css="assets/island/island.css"> …设计稿的标签和它自己的 <style>… </pf-design>
//   <pf-design class="p04-card" src="assets/designs/card.html"></pf-design>    独立的设计稿 HTML 文件，原样装进来
//   位置、大小、入场动画写在边界本身上（容器层）；脚本里用 Kit.design(边界) 拿到里面的根元素再画、再找。
//   说明见 portfolio-kit/README.md「设计稿边界」。

// ── 设计稿边界 ────────────────────────────────────────────────
// 边界是一个 open shadow root，里面再包一层根元素 [data-pf-root]：
//   · 外面的样式规则（h1、p、svg text、rect、.cv 下的任何选择器）选不中里面。
//   · 可继承属性（字体、字号、颜色、行高、字距、填色描边……）在根元素上用 all: initial 回到初始值，
//     和设计稿单独打开时一样；外面就算直接给边界本身设了 color、font，也到不了里面。
//   · 作品集定义过的 CSS 变量（--accent、--bg、--t-body、--s-3……）在根元素上全部清空。
//   · 丝滑圆角、打印时的全页处理都不进 shadow root。
// Figma 官方抓取脚本（html-to-design capture.js）会遍历 open shadow root；PDF 照常打印。
(function () {
  if (!window.customElements || customElements.get('pf-design')) return;
  const ROOT = 'data-pf-root';
  const PRINT = /[?&](print|figma)(?=[&=]|$)/.test(location.search);
  const hosts = new Set();
  let vars = null;

  // 作品集定义过的 CSS 变量名（样式表里声明过的、写在 style 属性里的）
  function collectVars() {
    const set = new Set(['--accent', '--bg', '--fg', '--k']);
    const walk = (rules) => { for (const r of rules) {
      if (r.style) for (let i = 0; i < r.style.length; i++) if (r.style[i].startsWith('--')) set.add(r.style[i]);
      if (r.cssRules) walk(r.cssRules);
    } };
    for (const s of document.styleSheets) { try { walk(s.cssRules); } catch (e) { /* 跨域样式表读不到 */ } }
    for (const el of [document.documentElement, ...document.querySelectorAll('[style*="--"]')])
      for (let i = 0; i < el.style.length; i++) if (el.style[i].startsWith('--')) set.add(el.style[i]);
    return [...set];
  }
  function resetCss() {
    vars = vars || collectVars();
    return `:host{display:block}:host([hidden]){display:none!important}` +
      `:where([${ROOT}]){all:initial;display:block;position:relative;box-sizing:border-box;min-height:100%;${vars.map((v) => v + ':initial').join(';')}}` +
      (PRINT ? '*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}' : '');   // 和 kit.css 一样：打印时毛玻璃会让后面的元素消失
  }

  // Chrome 不认 shadow root 里的 @font-face，挪到文档上（只挪字体声明，不挪别的规则）
  const fontSeen = new Set();
  function hoistFonts(sheet) {
    let rules; try { rules = sheet && sheet.cssRules; } catch (e) { return; }
    if (!rules) return;
    let box = document.getElementById('pf-design-fonts');
    for (const r of rules) {
      if (!(r instanceof CSSFontFaceRule) || fontSeen.has(r.cssText)) continue;
      fontSeen.add(r.cssText);
      if (!box) { box = document.createElement('style'); box.id = 'pf-design-fonts'; document.head.append(box); }
      box.append(r.cssText + '\n');
    }
  }

  // 按逗号拆选择器列表（括号、方括号里的逗号不拆）
  function splitList(sel) {
    const out = []; let depth = 0, cur = '';
    for (const ch of sel) {
      if (ch === '(' || ch === '[') depth++;
      if (ch === ')' || ch === ']') depth--;
      if (ch === ',' && !depth) { out.push(cur); cur = ''; } else cur += ch;
    }
    return out.concat(cur);
  }
  // 设计稿 HTML 文件里写给 html、body、:root 的样式，改成写给边界里的根元素
  const R = `[${ROOT}]`, END = '(?=$|[\\s.#:\\[>~+])';
  function fixSelector(s) {
    s = s.trim().replace(new RegExp('^(?::root|html)' + END), R);
    s = s.replace(new RegExp('^(\\[' + ROOT + '\\](?:[.#:\\[][^\\s>~+]*)?)\\s*>?\\s*body' + END), '$1');
    return s.replace(new RegExp('^body' + END), R);
  }
  function adaptCss(text, base) {
    text = text.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (m, q, u) => /^(data:|https?:|blob:|#|\/)/.test(u) ? m : `url("${new URL(u, base).href}")`);
    const sheet = new CSSStyleSheet();
    try { sheet.replaceSync(text.replace(/@import[^;]+;/g, '')); } catch (e) { return text; }
    const walk = (rules) => { for (const r of rules) {
      if (r.selectorText != null) r.selectorText = splitList(r.selectorText).map(fixSelector).join(', ');
      if (r.cssRules) walk(r.cssRules);
    } };
    walk(sheet.cssRules);
    return [...sheet.cssRules].map((r) => r.cssText).join('\n');
  }

  async function loadSrc(sr, root, url) {
    const base = new URL(url, document.baseURI);
    const res = await fetch(base).catch(() => null);
    if (!res || !res.ok) { root.textContent = `没有读到设计稿 ${url}`; return; }
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    for (const el of doc.querySelectorAll('link[rel~="stylesheet"][href], style')) {
      let css = '', b = base;
      if (el.localName === 'style') css = el.textContent;
      else { b = new URL(el.getAttribute('href'), base); const r = await fetch(b).catch(() => null); if (r && r.ok) css = await r.text(); }
      const st = document.createElement('style'); st.dataset.from = el.localName === 'style' ? url : b.href;
      st.textContent = adaptCss(css, b);
      sr.insertBefore(st, root); hoistFonts(st.sheet);
      el.remove();
    }
    doc.querySelectorAll('script').forEach((s) => s.remove());   // 设计稿文件只放静态的标签和样式
    for (const el of doc.body.querySelectorAll('[src], [href], [poster], [xlink\\:href]'))
      for (const a of ['src', 'href', 'poster', 'xlink:href']) {
        const v = el.getAttribute(a);
        if (v && !/^(data:|https?:|blob:|#|mailto:|javascript:)/.test(v)) el.setAttribute(a, new URL(v, base).href);
      }
    const lang = doc.body.getAttribute('lang') || doc.documentElement.getAttribute('lang');
    if (lang) root.setAttribute('lang', lang);              // 设计稿文件自己的语言（影响默认字体、引号、断字）
    for (const from of [doc.documentElement, doc.body]) {   // html、body 上的 class 和 style 挪到根元素上
      if (from.className) root.classList.add(...from.className.split(/\s+/).filter(Boolean));
      if (from.getAttribute('style')) root.setAttribute('style', [root.getAttribute('style'), from.getAttribute('style')].filter(Boolean).join(';'));
    }
    root.append(...[...doc.body.childNodes].map((n) => document.importNode(n, true)));
  }

  class PfDesign extends HTMLElement {
    constructor() { super(); this.ready = new Promise((r) => { this._done = r; }); }
    connectedCallback() {
      // 直接写在 index.html 里时，连上文档那一刻子元素还没解析完，等解析完再搬
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => this.mount(), { once: true });
      else this.mount();
    }
    get root() { return this.mount(); }
    // 建 shadow root，把子元素整体搬进去。可以重复调用，只做一次
    mount() {
      if (this._root) return this._root;
      const sr = this.shadowRoot || this.attachShadow({ mode: 'open', serializable: true });
      const reset = document.createElement('style'); reset.dataset.pfReset = ''; reset.textContent = resetCss();
      const root = document.createElement('div'); root.setAttribute(ROOT, '');
      sr.append(reset);
      const waits = [];
      for (const href of (this.getAttribute('css') || '').split(/\s+/).filter(Boolean)) {
        const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL(href, document.baseURI).href;
        waits.push(new Promise((r) => { l.onload = () => { hoistFonts(l.sheet); r(); }; l.onerror = r; }));
        sr.append(l);
      }
      root.append(...this.childNodes);   // 设计稿自己的 <style> 一起搬进去，只在边界里生效
      sr.append(root);
      root.querySelectorAll('style').forEach((s) => hoistFonts(s.sheet));
      this._root = root; hosts.add(this);
      const src = this.getAttribute('src');
      if (src) waits.push(loadSrc(sr, root, src));
      Promise.all(waits)
        // 图片解码最多等 3 秒：个别环境里 decode() 一直不结束（后台标签页、内嵌浏览器），不能因此整本卡在启动前
        .then(() => Promise.all([...root.querySelectorAll('img')].map((img) => Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 3000))]))))
        .then(() => this._done());
      return root;
    }
  }
  customElements.define('pf-design', PfDesign);

  window.PfDesign = {
    // 等页面上所有边界装好（样式表、src 文件、图片）
    ready() { const list = [...document.querySelectorAll('pf-design')]; list.forEach((d) => d.mount()); return Promise.all(list.map((d) => d.ready)); },
    // 页面文件装完后重新收集一次作品集的变量，更新每个边界的清零规则
    refresh() { vars = collectVars(); const css = resetCss(); for (const h of hosts) { const s = h.shadowRoot && h.shadowRoot.querySelector('style[data-pf-reset]'); if (s) s.textContent = css; } },
    vars: () => (vars || collectVars()).slice(),
    adaptCss,
  };
})();

// 本机的 SF Rounded、SF Mono（UI 规范 T-12）：Chrome 不认 ui-rounded / ui-monospace，也不让网页按名字取系统自带的
// SF Rounded、SF Mono。冲的 Mac 上：file:// 页面直接读系统字体文件；pf 的本地服务（pf serve / check / pdf / figma）
// 从 /__sysfont/ 转发同一个文件。字体文件不复制进项目、不发布（许可）。说明见 ~/.agent-shared/snippets/sf-rounded.md
(function () {
  if (!window.FontFace || !/Mac/.test(navigator.platform || navigator.userAgent)) return;
  const base = location.protocol === 'file:' ? 'file:///System/Library/Fonts/'
    : /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && window.PF_SYSFONT !== false ? '/__sysfont/' : null;
  if (!base) return;
  for (const [name, file, style] of [['SF Rounded Local', 'SFNSRounded.ttf'], ['SF Mono Local', 'SFNSMono.ttf'], ['New York Local', 'NewYork.ttf'], ['New York Local', 'NewYorkItalic.ttf', 'italic']]) {
    const f = new FontFace(name, `url("${base}${file}")`, { weight: '1 1000', style: style || 'normal' });
    document.fonts.add(f); f.load().catch(() => {});
  }
})();

(function () {
  const KIT_BASE = 'kit/';   // 打包成单文件后 src 是空的
  const q = new URLSearchParams(location.search);
  const FIGMA = q.has('figma');
  const PRINT = q.has('print') || FIGMA;
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isStatic = () => q.has('static') || window.PF_STATIC === true || !!document.querySelector('meta[name="pf-motion"][content="static"]');
  const FADE = REDUCED && !PRINT;   // M-16：减少动态时不定格，整页淡入
  if (PRINT) document.documentElement.classList.add('print');
  if (FIGMA) document.documentElement.classList.add('figma');

  const reg = {};
  const Kit = window.Kit = {
    print: PRINT,
    get static() { return isStatic(); },
    timelines: new Map(),
    contexts: new Map(),
    errors: [],
    figma: FIGMA,
    page(id, build) { reg[id] = build; },
    // 检查用（pf order-check）：各页登记的入场函数，只读。自带翻页的作品集改写了 Kit.page 时，在自己那边把真正的入场函数也放进来
    builds: reg,
    ready: null,
    // 设计稿边界里面的根元素：Kit.design(元素) 或 Kit.design('选择器', 在哪找)。在里面画 SVG、找元素、给动画用
    design(x, scope = document) {
      const el = typeof x === 'string' ? scope.querySelector(x) : x;
      if (!el || el.localName !== 'pf-design') throw new Error('Kit.design：没找到 <pf-design> ' + x);
      return el.mount();
    },
  };

  // 静态页的视频在装片段时就停住，避免等字体加载期间先自动播放。
  function pauseVideos(root) {
    if (root.matches && root.matches('video')) { root.removeAttribute('autoplay'); root.pause(); }
    if (!root.querySelectorAll) return;
    root.querySelectorAll('video').forEach(v => { v.removeAttribute('autoplay'); v.pause(); });
    root.querySelectorAll('*').forEach(e => { if (e.shadowRoot) pauseVideos(e.shadowRoot); });
  }
  const staticVideos = new MutationObserver(ms => {
    if (!isStatic() && !PRINT) return;
    ms.forEach(m => m.addedNodes.forEach(n => pauseVideos(n)));
  });
  staticVideos.observe(document.documentElement, { childList: true, subtree: true });

  // 右侧调整栏展开时，html 上的 --side-w 是侧栏宽度：页面缩进左边剩下的区域，整页看得全（kit/tune-panel.js）
  function fit() {
    const side = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side-w')) || 0;
    const k = Math.max(.05, Math.min((innerWidth - side) / 1920, innerHeight / 1080));
    document.documentElement.style.setProperty('--k', k);
  }

  // 只保留 ?only 里的页
  function keepOnly() {
    const only = (q.get('only') || '').split(',').map(s => s.trim()).filter(Boolean);
    if (!only.length) return;
    document.querySelectorAll('.pg').forEach(pg => { if (!only.includes(pg.dataset.page)) pg.remove(); });
  }

  // 把 data-src 的页面文件装进来；里面的 <script> 按顺序执行，保证 Kit.page 在 start 之前注册
  async function loadFragments() {
    for (const pg of document.querySelectorAll('.pg[data-src]')) {
      const res = await fetch(pg.dataset.src).catch(() => null);
      if (!res || !res.ok) { pg.innerHTML = `<div class="cv"><p style="padding:96px;font:24px/1.6 system-ui;color:#c00">没有读到 ${pg.dataset.src}</p></div>`; continue; }
      pg.innerHTML = await res.text();
      for (const old of pg.querySelectorAll('script')) {
        const s = document.createElement('script');
        for (const a of old.attributes) s.setAttribute(a.name, a.value);
        s.textContent = old.textContent;
        const done = s.src ? new Promise(r => { s.onload = s.onerror = r; }) : null;
        old.replaceWith(s);
        if (done) await done;
      }
    }
  }

  // Figma 抓取：每页的画布带名字（插件读哪个属性还没确认，全部写上）；按项目分行时包一层行
  function layoutForFigma() {
    const pages = [...document.querySelectorAll('.pg')];
    for (const pg of pages) {
      const name = pg.dataset.name || `页 ${pg.dataset.page}`;
      const cv = pg.querySelector('.cv');
      if (!cv) continue;
      cv.id = name.replace(/\s+/g, '-');
      cv.dataset.name = name;
      cv.setAttribute('aria-label', name);
      cv.title = name;
    }
    const board = document.createElement('main');
    board.className = 'kit-figma-board';
    if (q.has('rows')) {
      const rows = new Map();
      for (const pg of pages) {
        const key = pg.dataset.project || '';
        if (!rows.has(key)) { const r = document.createElement('div'); r.className = 'kit-figma-row'; r.dataset.name = key; rows.set(key, r); board.append(r); }
        rows.get(key).append(pg);
      }
    } else board.append(...pages);
    document.body.prepend(board);
    if (q.has('noguide')) return;
    const guide = document.createElement('aside');
    guide.className = 'kit-figma-guide';
    guide.innerHTML = `<h2>已按原尺寸排好 ${pages.length} 页，页面大是正常的</h2>
      <ol><li>先点「知道了」，这个说明会消失，不会被抓进 Figma</li>
      <li>点 Chrome 工具栏里的 Figma 插件，选 Capture page</li>
      <li>到 Figma 画布上点一下，按 ⌘V 粘贴</li></ol><button type="button">知道了</button>`;
    const dismiss = () => guide.remove();
    guide.querySelector('button').onclick = dismiss;
    addEventListener('keydown', e => { if (e.key === 'Escape') dismiss(); });
    document.body.append(guide);
    guide.querySelector('button').focus();
  }

  // Figma 画不对的写法（P3 颜色、按尺寸摆放的纹理、遮罩、iframe）换成它能画的，见 figma-flat.js。处理完说明框的按钮才能点
  function figmaFlat() {
    const guide = document.querySelector('.kit-figma-guide'), btn = guide && guide.querySelector('button');
    if (btn) { btn.disabled = true; btn.textContent = '正在处理…'; }
    const done = (r) => {
      if (r && r.left.length) console.warn('Figma 抓取：还有没处理的', r.left);
      if (!btn) return;
      btn.disabled = false; btn.textContent = '知道了'; btn.focus();
      if (!r) return;
      const items = [r.p3Rules + r.p3Values ? 'P3 颜色换成 sRGB' : '', r.raster ? `${r.raster} 处纹理和遮罩画成图` : '', r.iframe ? `${r.iframe} 个嵌入的 Demo 换成截图` : ''].filter(Boolean);
      if (items.length) guide.querySelector('h2').insertAdjacentHTML('afterend', `<p>Figma 画不对的地方已经换好：${items.join('，')}。</p>`);
    };
    const s = document.createElement('script');
    s.src = KIT_BASE + 'figma-flat.js';
    s.onload = async () => { const r = await window.KitFigmaFlat(); Kit.figmaFlat = r; done(r); };
    s.onerror = () => { document.documentElement.dataset.figmaFlat = 'missing'; done(null); };
    document.head.append(s);
  }

  function start() {
    const pages = [...document.querySelectorAll('.pg')];
    const tls = Kit.timelines;
    const STILL = PRINT || REDUCED || isStatic();
    const deck = (window.KitDeck || document.documentElement.classList.contains('morph-deck')) && !PRINT && !q.has('scroll');
    // 丝滑圆角先处理完：SVG 里带 data-squircle 的 rect 会被换成 path，先换再建时间线，动画才拿得到新节点
    if (window.SmoothCorners) SmoothCorners.refresh();
    for (const pg of pages) {
      const build = reg[pg.dataset.page];
      if (!window.gsap) continue;
      // 先保存 context，build 抛错时仍能撤回它已经写入的状态。
      const ctx = gsap.context(() => {}, pg);
      Kit.contexts.set(pg, ctx);
      if (!build) continue;
      try {
        ctx.add(() => {
          const tl = gsap.timeline({ paused: true });
          build(tl, pg);
          tls.set(pg, tl);
          if (STILL || document.documentElement.classList.contains('morph-deck')) tl.progress(1).pause();
          if (FADE && !isStatic()) {
            const fade = gsap.timeline({ paused: true });
            fade.from(pg.querySelector('.cv'), { opacity: 0, duration: .3, ease: 'none' });
            tls.set(pg, fade);
          }
        });
      } catch (e) {
        ctx.revert(); tls.delete(pg);
        const message = String(e.message || e);
        Kit.errors.push({ page: pg.dataset.page, message });
        console.error(`Kit.page ${pg.dataset.page}：${message}`);
      }
    }
    if (isStatic() || PRINT) pauseVideos(document);
    staticVideos.disconnect();
    if (FIGMA) { layoutForFigma(); figmaFlat(); }

    if (!PRINT && !deck) {
      fit(); addEventListener('resize', fit);
      // 入场：滚进画面一半以上时播一次
      if (!STILL || FADE) {
        const io = new IntersectionObserver(es => es.forEach(e => {
          if (e.isIntersecting) { const tl = tls.get(e.target); if (tl && tl.progress() === 0) tl.play(); }
        }), { threshold: 0.5 });
        pages.forEach(p => io.observe(p));
      }
      // 方向键、空格、PageUp/Down 翻页，投屏时当演示文稿用
      const cur = () => Math.round(scrollY / innerHeight);
      const go = i => pages[Math.max(0, Math.min(pages.length - 1, i))].scrollIntoView({ behavior: 'smooth' });
      addEventListener('keydown', e => {
        const t = e.composedPath()[0];   // 设计稿边界里的输入框：e.target 会被换成边界本身，要看真正的目标
        if (t.closest && t.closest('input,textarea,select,[contenteditable]')) return;
        if (document.documentElement.classList.contains('pf-list')) return;   // 列表视图里方向键换项目（kit/tune-panel.js）
        if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(cur() + 1); }
        if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(cur() - 1); }
        if (e.key === 'Home') go(0);
        if (e.key === 'End') go(pages.length - 1);
      });
      const nav = document.createElement('div'); nav.className = 'kit-nav'; document.body.append(nav);
      const upd = () => nav.textContent = String(cur() + 1).padStart(2, '0') + ' / ' + String(pages.length).padStart(2, '0');
      addEventListener('scroll', upd, { passive: true }); upd();
    }
    document.documentElement.dataset.kitReady = '1';
  }

  Kit.ready = new Promise(r => addEventListener('DOMContentLoaded', async () => {
    keepOnly();
    await loadFragments();
    // 地址里给了皮肤就套到每一页的画布上
    for (const k of ['accent', 'bg', 'texture']) if (q.get(k)) document.querySelectorAll('.cv').forEach(cv => { cv.dataset[k] = q.get(k); });
    // 设计稿边界：等样式表和 src 文件装好；页面文件里的 <style> 也算进要清空的变量
    if (window.PfDesign) { await PfDesign.ready(); PfDesign.refresh(); }
    await document.fonts.ready;
    start();
    r();
  }));
})();

// ── 引线 Kit.callout ──────────────────────────────────────────
// 从一个元素（可以在 <pf-design> 里面）拉一根 .pf-callout 线到另一个元素或页面坐标，端点是 .pf-callout-ring 加 .pf-callout-dot。
// 位置自己量，页面不用再写 getBoundingClientRect、缩放换算和 SVG 拼接（冲 2026-11-01）。
//   const ln = Kit.callout(cv, {
//     from: { el: '.pub', side: 'bottom' },   // 起点：元素或选择器。选择器先在本页找，找不到再到本页每个 <pf-design> 里面找
//     to:   { el: '.p05-lab', side: 'top' },  // 终点：同上；也可以是页面坐标 [x, y]，或只给一个轴 { y: 332 }（另一个轴跟起点，画直线）
//     path: 'vh',                             // 走法，见下
//   });
// 走法 path：line 直线（默认）· vh 先竖后横 · hv 先横后竖 · vhv 竖横竖、hvh 横竖横（mid 给中间那段的 y 或 x，默认在两头中间）
//            curve 横向 S 弯（bend 0 到 1，默认 .5，和暗场结构 DG.leader 的 curve 一样）
//            也可以给一个函数 (a, b) => 'M… '，自己写形状：a、b 是量好的两头（这张 svg 里的坐标），零件照样管量位置、端点和箭头
// 端点 { el, side, at, gap, dx, dy }：
//   side  落在哪条边：top、bottom、left、right、center。不写就按走法定：第一段（起点）或最后一段（终点）是竖的落在上下边，横的落在左右边
//   at    沿这条边的位置，0 到 1，默认 .5（边的中点）；gap 往边外推多少 px；dx、dy 再挪多少 px（坐标端点也认 dx、dy）
//   xy    不落在边上，落在元素里的一点：[x, y] 按元素自己的 px 写（设计稿坐标），跟着元素的放大走
// 其他选项：
//   dot    端点画在哪头：'from'（默认，起点是被指的东西）、'to'、'both'、false。半径 r，默认 5
//   arrow  终点画一个箭头（true 或箭头大小，默认 6）
//   round  拐角圆角半径，默认 0（直角）
//   cls    加在整组和线上的类：风格的变体照写（.is-key、.back 这类）；页面要分组给端点上色时用 .xx .pf-callout-dot
//   align  'x' 或 'y'：把终点元素沿这个轴挪过来对齐引线（标签跟着设计稿里的按钮走）。终点元素要是绝对定位的
//   move   align 时挪哪个元素，默认是终点元素本身。终点量的是标签里的一行字、要挪的是整块标签时写它
//   svg    画进哪张 <svg>，或 svg 里的哪个 <g>。不写就用本页共用的引线层（1920×1080，盖满画布，kit.css 里的 .pf-callouts）
// 坐标一律是页面坐标：1920×1080 画布上的 px，和 CSS 的 left、top 一样。页面缩放 k、边界自己的放大、svg 的位置和 viewBox 都自动换算。
// 线只建一次：ln.g（整组）、ln.path、ln.arrow、ln.dots 一直是同一批节点，入场动画对着它们写；重量只改坐标，不换节点。
// 什么时候量：建的时候量一次；本页所有 <pf-design> 的 ready 和 document.fonts.ready 之后再量；Kit.ready 之后再量一次。
//   量的时候先把本页的入场时间线临时拨到终点，量到的是终态位置，不受入场位移影响。页面自己改了字或位置，调 ln.update()。
//   最后一次还找不到起点或终点，控制台报 Kit.callout 警告，线停在上一次量到的位置。
(function () {
  if (!window.Kit || Kit.callout) return;
  const NS = 'http://www.w3.org/2000/svg';
  const f = (v) => Math.round(v * 10) / 10;
  const mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.append(e); return e; };
  // 边：[沿 x 的比例, 沿 y 的比例, 法线 x, 法线 y]
  const SIDES = { top: [.5, 0, 0, -1], bottom: [.5, 1, 0, 1], left: [0, .5, -1, 0], right: [1, .5, 1, 0], center: [.5, .5, 0, 0] };
  const FIRST = { vh: 'v', hv: 'h', vhv: 'v', hvh: 'h', curve: 'h' };
  const LAST = { vh: 'h', hv: 'v', vhv: 'v', hvh: 'h', curve: 'h' };
  const WAYS = ['line', 'vh', 'hv', 'vhv', 'hvh', 'curve'];

  function find(cv, x) {
    if (typeof x !== 'string') return x || null;
    const hit = cv.querySelector(x);
    if (hit) return hit;
    for (const d of cv.querySelectorAll('pf-design')) { const r = d.mount().querySelector(x); if (r) return r; }
    return null;
  }
  const norm = (e) => Array.isArray(e) ? { pt: e } : (typeof e === 'string' || e instanceof Element) ? { el: e } : (e || {});

  // 本页共用的引线层
  function layer(cv) {
    let svg = cv.querySelector(':scope > svg.pf-callouts');
    if (!svg) {
      svg = mk('svg', { class: 'pf-callouts', viewBox: `0 0 ${cv.offsetWidth || 1920} ${cv.offsetHeight || 1080}`, 'aria-hidden': 'true' }, cv);
    }
    return svg;
  }

  // 量的时候把本页的入场时间线拨到终点，量完拨回去（不触发回调）
  function atEnd(cv, fn) {
    const pg = cv.closest('.pg'), tl = pg && Kit.timelines.get(pg);
    const p = tl ? tl.progress() : 1;
    if (p === 1) return fn();
    tl.progress(1, true);
    try { return fn(); } finally { tl.progress(p, true); }
  }

  function side(way, isFrom, me, other) {
    let ax = (isFrom ? FIRST : LAST)[way];
    const dx = other[0] - me[0], dy = other[1] - me[1];
    if (!ax) ax = Math.abs(dy) > Math.abs(dx) ? 'v' : 'h';
    return ax === 'v' ? (dy < 0 ? 'top' : 'bottom') : (dx < 0 ? 'left' : 'right');
  }
  function anchor(b, s, e) {
    const [fx, fy, nx, ny] = SIDES[s] || SIDES.center, at = e.at ?? .5, gap = e.gap || 0;
    return [b.l + b.w * (ny ? at : fx) + nx * gap + (e.dx || 0), b.t + b.h * (nx ? at : fy) + ny * gap + (e.dy || 0)];
  }
  function route(way, a, b, o) {
    if (way === 'vh') return [a, [a[0], b[1]], b];
    if (way === 'hv') return [a, [b[0], a[1]], b];
    if (way === 'vhv') { const m = o.mid ?? (a[1] + b[1]) / 2; return [a, [a[0], m], [b[0], m], b]; }
    if (way === 'hvh') { const m = o.mid ?? (a[0] + b[0]) / 2; return [a, [m, a[1]], [m, b[1]], b]; }
    if (way === 'curve') { const dx = (b[0] - a[0]) * (o.bend ?? .5); return [a, [a[0] + dx, a[1]], [b[0] - dx, b[1]], b]; }
    return [a, b];
  }
  // 折线，拐角按 r 倒圆（不超过相邻两段各一半）
  function poly(p, r) {
    p = p.filter((q, i) => !i || Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) > .05);
    let d = `M${p[0][0]} ${p[0][1]}`;
    for (let i = 1; i < p.length; i++) {
      const [x, y] = p[i], nx = p[i + 1];
      if (r && nx) {
        const [px, py] = p[i - 1], l1 = Math.hypot(x - px, y - py), l2 = Math.hypot(nx[0] - x, nx[1] - y), rr = Math.min(r, l1 / 2, l2 / 2);
        d += ` L${f(x - (x - px) / l1 * rr)} ${f(y - (y - py) / l1 * rr)} Q${x} ${y} ${f(x + (nx[0] - x) / l2 * rr)} ${f(y + (nx[1] - y) / l2 * rr)}`;
      } else d += ` L${x} ${y}`;
    }
    return d;
  }

  Kit.callout = function (scope, o = {}) {
    const cv = scope.closest('.cv') || scope;
    const way = o.path || 'line';
    const own = typeof way === 'function';
    if (!own && !WAYS.includes(way)) throw new Error(`Kit.callout：走法只能是 ${WAYS.join('、')} 或一个函数，收到 ${way}`);
    // svg 也可以给一个 <g>（不带 transform）：画进这个 g，坐标按它所在的 <svg> 算
    const host = o.svg ? find(cv, o.svg) : layer(cv);
    if (!host) throw new Error(`Kit.callout：没找到 svg ${o.svg}`);
    const svg = host.ownerSVGElement || host;
    const dotAt = o.dot === undefined ? 'from' : o.dot, r = o.r ?? 5, cls = o.cls ? ' ' + o.cls : '';
    const g = mk('g', { class: 'pf-callout-g' + cls }, host);
    const path = mk('path', { class: 'pf-callout' + cls }, g);
    const arrow = o.arrow ? mk('path', { class: 'pf-callout pf-callout-arrow' + cls }, g) : null;
    const ends = (dotAt === 'both' ? ['from', 'to'] : dotAt ? [dotAt] : []).map((w) =>
      [w, mk('circle', { class: 'pf-callout-ring', r }, g), mk('circle', { class: 'pf-callout-dot', r }, g)]);
    const ln = { g, path, arrow, dots: ends.flatMap(([, a, b]) => [a, b]), from: null, to: null, update };

    function update(last) {
      return atEnd(cv, () => {
        const c = cv.getBoundingClientRect(), k = c.width / cv.offsetWidth || 1;
        const end = (spec) => {
          const e = norm(spec), el = e.el ? find(cv, e.el) : null, dx = e.dx || 0, dy = e.dy || 0;
          if (e.el && !el) return { miss: e.el };
          if (!el) { const p = e.pt || (e.x != null && e.y != null ? [e.x, e.y] : null); return { e, pt: p && [p[0] + dx, p[1] + dy] }; }
          const q = el.getBoundingClientRect(), b = { l: (q.left - c.left) / k, t: (q.top - c.top) / k, w: q.width / k, h: q.height / k };
          // xy：元素里的一点，按元素自己的 px 写（设计稿坐标），跟着元素的放大走
          if (e.xy) return { e, el, pt: [b.l + e.xy[0] * (el.offsetWidth ? b.w / el.offsetWidth : 1) + dx, b.t + e.xy[1] * (el.offsetHeight ? b.h / el.offsetHeight : 1) + dy] };
          return { e, el, b };
        };
        const A = end(o.from), B = end(o.to);
        const miss = A.miss || B.miss;
        if (miss) { if (last) console.warn(`Kit.callout：没找到 ${miss}，线停在上一次量到的位置`); return false; }
        if (!A.b && !A.pt && !B.b && !B.pt) throw new Error('Kit.callout：起点和终点不能都只给一个轴');
        const mid = (E) => E.b ? [E.b.l + E.b.w / 2, E.b.t + E.b.h / 2] : E.pt;
        let ca = mid(A), cb = mid(B);
        if (!ca) ca = [A.e.x ?? cb[0], A.e.y ?? cb[1]];
        if (!cb) cb = [B.e.x ?? ca[0], B.e.y ?? ca[1]];
        let a = A.b ? anchor(A.b, A.e.side || side(way, true, ca, cb), A.e) : A.pt;
        let b = B.b ? anchor(B.b, B.e.side || side(way, false, cb, ca), B.e) : B.pt;
        if (!a) a = [(A.e.x ?? b[0]) + (A.e.dx || 0), (A.e.y ?? b[1]) + (A.e.dy || 0)];
        if (!b) b = [(B.e.x ?? a[0]) + (B.e.dx || 0), (B.e.y ?? a[1]) + (B.e.dy || 0)];
        // 终点元素（或 move 指定的元素）挪过来对齐引线：改它的 left 或 top（不用 transform，入场动画的位移照常叠在上面）
        const mv = o.move ? find(cv, o.move) : B.el;
        if (o.align && mv) {
          const i = o.align === 'x' ? 0 : 1, d = a[i] - b[i];
          if (Math.abs(d) > .05) {
            const el = mv, cs = getComputedStyle(el);
            // 绝对定位元素的计算值就是它现在的 left、top（px，不取整）
            if (i === 0) { el.style.right = 'auto'; el.style.left = (parseFloat(cs.left) || 0) + d + 'px'; }
            else { el.style.bottom = 'auto'; el.style.top = (parseFloat(cs.top) || 0) + d + 'px'; }
            b = i === 0 ? [a[0], b[1]] : [b[0], a[1]];
          }
        }
        ln.from = a; ln.to = b;
        // 页面坐标换成这张 svg 自己的坐标
        const s = svg.getBoundingClientRect(), vb = svg.viewBox && svg.viewBox.baseVal;
        const sl = (s.left - c.left) / k, st = (s.top - c.top) / k;
        const sx = vb && vb.width && s.width ? vb.width / (s.width / k) : 1, sy = vb && vb.height && s.height ? vb.height / (s.height / k) : 1;
        const m = ([x, y]) => [f((vb ? vb.x : 0) + (x - sl) * sx), f((vb ? vb.y : 0) + (y - st) * sy)];
        const p = own ? [m(a), m(b)] : route(way, a, b, o).map(m);
        path.setAttribute('d', own ? way(p[0], p[1]) : way === 'curve' ? `M${p[0].join(' ')} C${p[1].join(' ')} ${p[2].join(' ')} ${p[3].join(' ')}` : poly(p, o.round || 0));
        if (arrow) {
          // 自己写的形状：箭头尖放在路径真正的终点，方向取终点前 1px
          const n = own && path.getTotalLength(), pt = (l) => { const v = path.getPointAtLength(l); return [f(v.x), f(v.y)]; };
          const t = own ? pt(n) : p[p.length - 1];
          const q = own ? pt(Math.max(0, n - 1)) : [...p].reverse().find((v) => Math.hypot(v[0] - t[0], v[1] - t[1]) > .5) || p[0];
          const L = Math.hypot(t[0] - q[0], t[1] - q[1]) || 1, ux = (t[0] - q[0]) / L, uy = (t[1] - q[1]) / L, z = o.arrow === true ? 6 : o.arrow;
          arrow.setAttribute('d', `M${f(t[0] - z * ux - z * uy)} ${f(t[1] - z * uy + z * ux)} L${t[0]} ${t[1]} L${f(t[0] - z * ux + z * uy)} ${f(t[1] - z * uy - z * ux)}`);
        }
        for (const [w, ring, dot] of ends) {
          const [x, y] = w === 'to' ? p[p.length - 1] : p[0];
          for (const n of [ring, dot]) { n.setAttribute('cx', x); n.setAttribute('cy', y); }
        }
        return true;
      });
    }

    update();
    Promise.all([...cv.querySelectorAll('pf-design')].map((d) => d.ready)).then(() => document.fonts.ready).then(() => update());
    if (Kit.ready) Kit.ready.then(() => update(true));
    return ln;
  };
})();
;
// 演示模式（源码预览和 pf html 共用）：
//   一次只显示一页；前进、后退、页码点、键盘、横划都能翻页；页和页之间有过渡；
//   每次进入一页都从头播一遍这一页的入场动画（kit 的 Kit.page 时间线）；
//   页面可以注册循环动画，入场播完后反复播，方便看清界面细节：
//     (window.DeckLoops ||= {})['06'] = (pg) => gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1 }) …
//   循环可以从任何状态开始（比如先清空再一条条长出来）：进这一页时循环先停在它的第一帧，入场长出来的就是这一帧；
//   入场播完才开始循环；离开时原地停住，翻完再回到第一帧。录屏视频同样：进页停在第 0 秒，入场播完才播，离开就停。
//   页面里不要写加载就自己跑的循环（repeat: -1 不登记、setInterval）和 autoplay 视频的依赖：翻到时可能正播到一半（周锐作品集 x08 连线先于列表出现，2026-10-27）。pf check 的 motion 会查。
// 键盘：← → ↑ ↓ 空格 PageUp PageDown 翻页；Home / End 第一页、最后一页；R 重播这一页；L 开关循环。
// 地址带 #p06 打开第 6 页，翻页时地址跟着变，刷新后停在同一页。
(function () {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KM = window.KitMotion;   // 纯透明度用普通曲线，避免回弹。
  window.KitDeck = {};
  const q = new URLSearchParams(location.search);
  const BAR = 64;   // 底部导航占的高度，画布缩放时让出来
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 无痕模式等 */ } } };
  window.DeckLoops = window.DeckLoops || {};

  function fit() {
    const k = Math.min(innerWidth / 1920, (innerHeight - BAR) / 1080);
    document.documentElement.style.setProperty('--k', k);
    document.documentElement.style.setProperty('--deck-bar', BAR + 'px');
  }

  // 图标用圆团（~/.agent-shared/icons/圆团），标了 data-yt，圆团发布时自动刷新图形和线宽，不要手改
  const icon = {
    prev: '<svg data-yt="back" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.35 4.5 L7.24 11.52 A0.67 0.67 0 0 0 7.24 12.48 L14.35 19.5"/></svg>',
    next: '<svg data-yt="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.83 5.92 L15.47 11.57 A0.6 0.6 0 0 1 15.47 12.43 L9.83 18.07"/></svg>',
    replay: '<svg data-yt="undo" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="matrix(-1 0 0 1 24 0)"><path d="M20.53 13.97 A8.75 8.75 0 1 1 20.22 9.01 M20.75 4.68 L20.75 8.4 A0.67 0.67 0 0 1 20.07 9.08 L16.85 9.08"/></g></svg>',
  };

  function init() {
    if (q.has('print') || q.has('figma') || q.has('scroll') || document.documentElement.classList.contains('morph-deck')) return;
    const STATIC = Kit.static || q.has('static') || window.PF_STATIC === true || !!document.querySelector('meta[name="pf-motion"][content="static"]');
    document.documentElement.classList.add('deck');
    fit(); addEventListener('resize', fit);
    // 只认页面本身（section.pg）：页里的零件也可能叫 pg，周锐作品集 x13 的进度条被当成一页，翻到就是一整屏黑（2026-10-26）
    const pages = [...document.querySelectorAll('section.pg')];
    const tls = Kit.timelines || new Map();
    if (STATIC) tls.forEach(tl => tl.progress(1).pause());
    const loops = new Map();
    if (!pages.length) return;
    let cur = -1, loopOn = !STATIC && !REDUCED && store.get('deck-loop') !== '0', busy = null, turn = 0;
    Object.assign(window.KitDeck, { loops, current: () => pages[cur] });
    const cv0 = pages[0] && pages[0].querySelector('.cv');
    if (cv0) document.documentElement.style.setProperty('--deck-accent', getComputedStyle(cv0).getPropertyValue('--accent').trim() || '#ecebe6');

    // 导航条
    const bar = document.createElement('nav');
    bar.className = 'deck-bar'; bar.setAttribute('aria-label', '翻页');
    const title = (pg, i) => pg.dataset.title || pg.dataset.name || `第 ${i + 1} 页`;
    bar.innerHTML =
      `<button class="deck-prev" aria-label="上一页" title="上一页（←）">${icon.prev}</button>` +
      `<div class="deck-dots">${pages.map((pg, i) => `<button aria-label="${title(pg, i)}" title="${title(pg, i)}"><i></i></button>`).join('')}</div>` +
      `<button class="deck-next" aria-label="下一页" title="下一页（→）">${icon.next}</button>` +
      `<span class="deck-sep"></span><span class="deck-title"></span><span class="deck-sep"></span>` +
      `<button class="deck-replay" aria-label="重播这一页" title="重播这一页（R）">${icon.replay}</button>` +
      `<button class="deck-loop" aria-pressed="false" title="循环播放界面动画（L）"><span class="pill"></span><span class="t">循环</span></button>`;
    document.body.append(bar);
    const hint = document.createElement('div'); hint.className = 'deck-hint'; hint.textContent = '← → 翻页　R 重播　L 循环'; document.body.append(hint);
    const $ = (s) => bar.querySelector(s);
    const dots = [...bar.querySelectorAll('.deck-dots button')];

    // 停在 0.001 秒而不是 0：GSAP 停在 0 秒时不执行第 0 秒的 set，元素会留在原稿的终态，循环一开始又跳回第一帧
    const rewind = (t) => { t.pause(); t.time(0.001, true); };
    // 录屏视频多在设计稿边界里面，要连 shadowRoot 一起找
    const vids = (pg) => [...pg.querySelectorAll('video'), ...[...pg.querySelectorAll('pf-design')].flatMap((d) => (d.shadowRoot ? [...d.shadowRoot.querySelectorAll('video')] : []))];
    const vidRewind = (pg) => vids(pg).forEach((v) => { v.pause(); try { v.currentTime = 0; } catch (e) { /* 还没加载 */ } });
    const vidPlay = (pg) => vids(pg).forEach((v) => { const r = v.play(); if (r && r.catch) r.catch(() => {}); });
    pages.forEach((pg) => vids(pg).forEach((v) => { v.removeAttribute('autoplay'); v.pause(); }));
    function makeLoop(pg, make) {
      const ctx = Kit.contexts && Kit.contexts.get(pg);
      const build = () => loops.set(pg, make(pg));
      if (ctx) ctx.add(build); else build();
    }
    function prepLoop(pg) {
      vidRewind(pg);
      const make = window.DeckLoops[pg.dataset.page];
      if (STATIC || !loopOn || !make || (Kit.errors || []).some(e => e.page === pg.dataset.page)) return;
      if (!loops.has(pg)) makeLoop(pg, make);
      const t = loops.get(pg);
      if (t) rewind(t);
    }
    function stopLoop(pg) { const t = loops.get(pg); if (t) t.pause(); vids(pg).forEach((v) => v.pause()); }
    function resetLoop(pg) { const t = loops.get(pg); if (t) rewind(t); vidRewind(pg); }
    // 关掉循环、打开列表：循环整段撤掉，元素回到原稿的终态；下次进页再新建
    function dropLoop(pg) { const t = loops.get(pg); if (t) { t.pause(0); if (t.revert) t.revert(); else t.kill(); loops.delete(pg); } vids(pg).forEach((v) => v.pause()); }
    // 用户自己点了这一页的可点元素：演示光标让位，这一页这次浏览里不再自动轮播，停在用户选的状态上。
    // 按 R 重播、或把 L 循环关掉再打开，会恢复演示。
    const userTook = new Set();
    const DEMO_UI = '.js-cursor, .js-ripple, .f3-cursor, .f3-ripple';
    function takeOver(pg) {
      if (STATIC || userTook.has(pg)) return;
      userTook.add(pg);
      const ui = [...pg.querySelectorAll(DEMO_UI)];
      const t = loops.get(pg);
      if (t) {
        t.pause();
        // 停下时正在半路的补间直接走完（进度条、宽度等落到位），按压缩小的元素弹回原大小
        const pressed = new Set();
        t.getChildren(true, true, false).forEach((tw) => {
          const p = tw.totalProgress();
          if (p > 0 && p < 1) tw.totalProgress(1);
          if (p > 0 && tw.vars && tw.vars.scale !== undefined) tw.targets().forEach((el) => { if (!ui.includes(el)) pressed.add(el); });
        });
        pressed.forEach((el) => { if (gsap.getProperty(el, 'scale') < 1) gsap.to(el, { scale: 1, duration: .2, ease: 'power2.out' }); });
      }
      if (ui.length) gsap.to(ui, { opacity: 0, duration: .2, ease: 'power2.out', overwrite: 'auto' });
    }
    function startLoop(pg) {
      if (STATIC || pg !== pages[cur] || (Kit.errors || []).some(e => e.page === pg.dataset.page)) return;
      vidPlay(pg);
      const make = window.DeckLoops[pg.dataset.page];
      if (userTook.has(pg)) return;
      if (STATIC || !loopOn || !make || (Kit.errors || []).some(e => e.page === pg.dataset.page)) return;
      if (!loops.has(pg)) { makeLoop(pg, make); if (loops.get(pg)) rewind(loops.get(pg)); }
      const t = loops.get(pg);
      if (t) t.play();
    }
    function enter(pg, complete = () => {}) {
      const tl = tls.get(pg);
      stopLoop(pg);
      if (STATIC) { if (tl) tl.progress(1).pause(); complete(); return; }
      prepLoop(pg);
      if (!tl || !tl.duration()) { complete(); return; }
      tl.pause(0, true);
      tl.eventCallback('onComplete', () => complete());
      if (busy) busy.kill();
      busy = gsap.delayedCall(REDUCED ? 0 : .22, () => tl.restart());
    }
    function resetPage(pg) {
      stopLoop(pg); resetLoop(pg);
      const tl = tls.get(pg);
      if (tl) { tl.eventCallback('onComplete', null); if (STATIC) tl.progress(1).pause(); else tl.pause(0, true); }
      pg.classList.remove('on');
      gsap.set(pg, { opacity: 0, clearProps: 'transform' });
    }
    function syncBar() {
      const pg = pages[cur];
      dots.forEach((d, i) => d.setAttribute('aria-current', String(i === cur)));
      $('.deck-title').innerHTML = `<b>${String(cur + 1).padStart(2, '0')} / ${String(pages.length).padStart(2, '0')}</b>${(pg.dataset.title || '').replace(/^\d+\s*/, '')}`;
      $('.deck-prev').disabled = cur === 0;
      $('.deck-next').disabled = cur === pages.length - 1;
      const has = !!window.DeckLoops[pg.dataset.page];
      const lb = $('.deck-loop');
      lb.disabled = STATIC || !has;
      lb.hidden = STATIC;
      lb.setAttribute('aria-pressed', String(has && loopOn));
      lb.title = has ? '循环播放界面动画（L）' : '这一页没有循环动画';
    }
    function go(i) {
      i = Math.max(0, Math.min(pages.length - 1, i));
      if (i === cur) return;
      const prev = pages[cur], next = pages[i], ticket = ++turn;
      if (busy) { busy.kill(); busy = null; }
      const html = document.documentElement;
      delete html.dataset.deckSettled;
      html.dataset.deckPage = next.dataset.page;
      // 中断上一轮：隐藏页复位，旧页先停住，淡出后再复位。
      pages.forEach(pg => {
        gsap.killTweensOf(pg);
        const tl = tls.get(pg);
        if (tl) { tl.pause(); tl.eventCallback('onComplete', null); }
        stopLoop(pg);
        if (pg !== prev && pg !== next) resetPage(pg);
      });
      cur = i;
      let faded = false, entered = false;
      const settled = () => {
        if (ticket !== turn || !faded || !entered) return;
        pages.forEach(pg => { if (pg !== next) { gsap.killTweensOf(pg); resetPage(pg); } });
        html.dataset.deckSettled = '1';
        startLoop(next);
      };
      const duration = REDUCED ? .3 : KM ? KM.s('dur-large') : .3;
      const ease = KM ? KM.ease('ease-out') : 'power2.out';
      if (prev) gsap.to(prev, { opacity: 0, duration, ease, onComplete: () => { if (ticket === turn && prev !== pages[cur]) resetPage(prev); } });
      gsap.set(next, { opacity: 0, clearProps: 'transform' });
      next.classList.add('on');
      gsap.to(next, { opacity: 1, duration, ease, onComplete: () => { faded = true; settled(); } });
      enter(next, () => { entered = true; settled(); });
      syncBar();
      try { history.replaceState(null, '', '#p' + next.dataset.page); } catch (e) { /* file:// 也能翻页 */ }
    }
    function replay() {
      userTook.delete(pages[cur]);
      delete document.documentElement.dataset.deckSettled;
      const ticket = turn;
      enter(pages[cur], () => { if (ticket === turn) { document.documentElement.dataset.deckSettled = '1'; startLoop(pages[cur]); } });
    }

    $('.deck-prev').onclick = () => go(cur - 1, -1);
    $('.deck-next').onclick = () => go(cur + 1, 1);
    dots.forEach((d, i) => { d.onclick = () => go(i); });
    $('.deck-replay').onclick = replay;
    $('.deck-loop').onclick = () => {
      if (STATIC) return;
      loopOn = !loopOn; store.set('deck-loop', loopOn ? '1' : '0');
      const pg = pages[cur], tl = tls.get(pg);
      if (loopOn) userTook.delete(pg);
      if (loopOn) { if (!tl || tl.progress() === 1) startLoop(pg); } else { dropLoop(pg); vidPlay(pg); }
      syncBar();
    };
    addEventListener('keydown', (e) => {
      const t = e.composedPath()[0];
      if (t.closest && t.closest('input,textarea,select,[contenteditable]')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.documentElement.classList.contains('pf-list')) return;   // 列表视图自己处理方向键
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(cur + 1, 1); }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); go(cur - 1, -1); }
      else if (e.key === 'Home') go(0, -1);
      else if (e.key === 'End') go(pages.length - 1, 1);
      else if (e.key === 'r' || e.key === 'R') replay();
      else if (e.key === 'l' || e.key === 'L') $('.deck-loop').click();
    });
    // 用户在当前页点了按钮、选项这类可点的东西，就把这一页的演示交给用户
    addEventListener('pointerdown', (e) => {
      if (STATIC || e.button > 0 || document.documentElement.classList.contains('pf-list')) return;
      const pg = pages[cur];
      const t = e.composedPath()[0];
      if (!pg || !(t instanceof Element) || !pg.contains(e.target) || t.closest('.deck-bar')) return;
      const clickable = t.closest('button, a, [role="button"], [data-goto], input, select, label, summary') || getComputedStyle(t).cursor === 'pointer';
      if (clickable) takeOver(pg);
    }, true);
    // 触屏横划翻页；滚轮一次翻一页（隔 0.7 秒才认下一次）
    let sx = null, sy = null;
    addEventListener('pointerdown', (e) => { if (e.target.closest('.deck-bar')) return; sx = e.clientX; sy = e.clientY; });
    addEventListener('pointerup', (e) => {
      if (sx === null) return;
      if (document.documentElement.classList.contains('pf-list')) { sx = null; return; }
      const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    });
    let wheelAt = 0;
    addEventListener('wheel', (e) => {
      if (document.documentElement.classList.contains('pf-list')) return;   // 列表视图自己处理滚轮
      if (Math.abs(e.deltaY) < 24 && Math.abs(e.deltaX) < 24) return;
      const now = Date.now(); if (now - wheelAt < 700) return; wheelAt = now;
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      go(cur + (d > 0 ? 1 : -1), d > 0 ? 1 : -1);
    }, { passive: true });

    // 调整栏的「单页｜列表」靠这两个函数知道当前页、点卡片跳回单页（作品集自带翻页时由它自己提供，这里不覆盖）
    // 列表视图打开时，所有页跳到入场动画的终态（演示模式只播过当前页，其余页停在开头，字和图都是透明的）；关掉时当前页重新入场
    new MutationObserver(() => {
      const listing = document.documentElement.classList.contains('pf-list');
      if (listing === wasListing) return; wasListing = listing;
      if (listing) {
        // 列表中途打开时，旧页淡出的回调也不能再把入场复位。
        turn++; if (busy) busy.kill();
        pages.forEach((pg) => {
          gsap.killTweensOf(pg); dropLoop(pg);
          pg.classList.toggle('on', pg === pages[cur]);
          gsap.set(pg, { opacity: pg === pages[cur] ? 1 : 0, clearProps: 'transform' });
          const tl = tls.get(pg);
          if (tl) { tl.eventCallback('onComplete', null); tl.progress(1).pause(); }
        });
        document.documentElement.dataset.deckSettled = '1';
      }
      else if (pages[cur]) replay();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    let wasListing = false;
    if (!window.WowoDeck) window.WowoDeck = { current: () => pages[cur], jump: (id) => { const i = pages.findIndex((p) => p.dataset.page === id); if (i >= 0) go(i); } };
    addEventListener('hashchange', () => { const id = decodeURIComponent(location.hash.slice(2)); const i = pages.findIndex(p => p.dataset.page === id); if (i >= 0) go(i); });
    const m = (location.hash || '').match(/^#p(\w+)$/);
    const start = m ? pages.findIndex((p) => p.dataset.page === m[1]) : 0;
    go(start < 0 ? 0 : start, 1);
  }

  addEventListener('DOMContentLoaded', () => { Kit.ready.then(init); });
})();
;
/* smooth-corners.js：iOS / macOS 式连续曲率圆角（丝滑圆角、squircle），网页里默认就用。
   冲 2026-10-08 定，2026-10-14 升级：以后做开发，圆角一律用丝滑圆角；嵌套圆角必须同心。

   ── 怎么接入 ──
   一行：在页面的 head 里加一个 script 标签，src 写 smooth-corners.js（放 body 末尾也行），或把整个文件内联。
   CSS 照常写设计稿上的 border-radius（按 Figma 里的数值写），不用写别的。之后动态出现的元素也会自动处理。
   chong-ui-kit 的 kit.js、portfolio-kit 的作品集起始项目已经自带，不用再引。

   ── 它做了什么 ──
   - 标准：Figma「corner smoothing 60%」（和 Apple 的连续曲率圆角一致：弯曲从直边上 1.6 倍半径处开始，曲率连续）。
   - 支持 CSS corner-shape 的浏览器（Chrome / Edge 139+）：给元素加 corner-shape: superellipse(k)，半径乘 m。
     k、m 是用数值拟合找的（拟合脚本 smooth-corners-fit.py）：平滑 60% 时 k = 1.32、m = 1.197，
     和 Figma 曲线的最大偏差 0.0044 倍半径（半径 40px 时 0.18px）。旧版的 squircle × 1.8 偏差是它的 3 倍多。
   - 空间不够时和 Figma 一样自动降低平滑度。
   - 圆形保持正圆。胶囊（2026-10-14 改）用 Apple 的连续胶囊 Capsule(style: .continuous)：两端不是正半圆，
     直边进入端头有一段平滑过渡。CSS 里写成每个角的椭圆圆角（长边方向约 1.085r，短边方向 r）+ superellipse(1.06)，
     和 Apple 的路径最大偏差 0.0074r；SVG 用 SmoothCorners.capsule 画精确路径。（Figma 60% 的胶囊是正半圆，和 Apple 不同。）
   - 嵌套同心：子元素贴着父元素的角（离父元素边的距离小于父元素圆角）、且设计稿满足「内圆角 = 外圆角 − 间距」时，
     子元素的曲线跟父元素同一形状，半径按「父元素实际半径 − 间距」重算，放大后内外仍然平行。
     父元素是正圆或胶囊时，子元素也保持正圆。
   - 不支持 corner-shape 的浏览器（Safari、Firefox）：保持普通圆角，不用 clip-path 兜底。
     理由：普通圆角和 Figma 60% 曲线的位置偏差只有 0.0125 倍半径（半径 40px 时 0.5px），差在曲率不在轮廓；
     clip-path 会裁掉阴影、描边外沿和焦点框，还要逐个元素跟着尺寸重算，代价远大于收益。

   ── 怎么排除 ──
   在元素或祖先元素上加 data-no-squircle：里面全部保持原样（比如作品集里要原样还原的非平滑圆角设计稿）。
   作品集的设计稿边界 <pf-design> 里面一律不处理（冲 2026-10-14：设计稿原样还原）。设计稿本身就是连续曲率圆角时，
   在它自己的样式里写 corner-shape: superellipse(1.32)，border-radius 乘 1.197（等于 Figma 平滑 60%），不靠这个脚本。

   ── SVG ──
   - <rect x y width height rx data-squircle> 会被自动换成同位置的 <path>（class、fill、stroke 等属性都保留）。
     data-squircle="0.8" 可以指定平滑度，默认 0.6。rx 不写就是 0。
   - 自己算路径：SmoothCorners.path(宽, 高, 圆角, 平滑度=0.6) 返回 SVG 路径字符串，在 (0,0) 起画；
     圆角可以是数字，或 [左上, 右上, 右下, 左下]。哪个浏览器都能用（比如 Safari 里要精确形状的大图形就用它）。
   - Apple 原样的连续曲率：SmoothCorners.apple(宽, 高, 圆角, x, y) 和 SmoothCorners.capsule(宽, 高, x, y)，
     是 SwiftUI RoundedRectangle / Capsule(style: .continuous) 的路径逐点移植（宽高相等时 capsule 返回正圆）。
     带 data-squircle 的 SVG rect 如果 rx ≥ 短边一半，自动换成 capsule 路径。
   - SmoothCorners.refresh()：强制重算全页（一般不用，改了 class、尺寸、新增元素都会自动处理）。
     尺寸变了只重算这个元素和贴着它的那层子元素，输出不变不写样式（2026-10-18）；改 class、新增元素、窗口变化才整棵重算。
   - SmoothCorners.params(平滑度) 返回 { k, m }；SmoothCorners.smoothing 是当前默认平滑度。

   ── 同心检查（开发时用）──
   在 <html> 上加 data-squircle-check，或网址加 ?squircle-check，或运行 SmoothCorners.check()：
   页面上父子都有圆角、子元素贴着父元素的角，而「内圆角 ≠ 外圆角 − 间距」（差超过 1px）时，控制台给出警告，
   写明元素、现在的值和应该改成多少。SmoothCorners.check() 同时返回问题列表。不支持 corner-shape 的浏览器里也能查。

   ── 其他环境 ──
   - 全页平滑度：<html data-squircle-smoothing="0.6">。
   - Figma 抓取（网址带 ?figma，作品集的抓取页就是）：不处理，元素保持设计稿圆角，进 Figma 后是普通圆角，
     在 Figma 里给图层设 corner smoothing 60% 即可。SVG 的 data-squircle 照常换成路径（路径进 Figma 是矢量）。
   - 打印和 Chrome 导出 PDF：平滑圆角保留，是矢量（PDF 里是贴合 superellipse 的裁剪路径，2026-10-14 实测）。
     脚本在 beforeprint 时同步处理一遍；自己用 Playwright 的 page.pdf 时，打印前先运行 SmoothCorners.refresh()。

   SVG 路径算法移植自 figma-squircle（https://github.com/phamfoo/figma-squircle ，MIT，Copyright (c) 2021 Tien Pham），
   其算法源自 Figma 博客 Desperately seeking squircles 和 MartinRGB 的 Figma_Squircles_Approximation。 */
(function () {
  if (window.SmoothCorners) return;   // 引了两次时只跑一份
  var root = document.documentElement;
  var DEFAULT_S = parseFloat(root.getAttribute('data-squircle-smoothing'));
  if (!(DEFAULT_S >= 0)) DEFAULT_S = 0.6;

  // ── 拟合表：平滑度 s → superellipse(k)、半径倍数 m（smooth-corners-fit.py，最大偏差都在 0.007 倍半径以内）
  var TABLE = [[0, 1, 1], [0.1, 1.0104, 1.0059], [0.2, 1.0314, 1.0161], [0.3, 1.0693, 1.0360], [0.4, 1.1264, 1.0686],
    [0.5, 1.2088, 1.1197], [0.6, 1.3225, 1.1971], [0.7, 1.4746, 1.3129], [0.8, 1.6690, 1.4823], [1.0, 1.7996, 1.6488]];
  function params(s) {
    s = Math.max(0, Math.min(1, +s || 0));
    for (var i = 1; i < TABLE.length; i++) {
      if (s <= TABLE[i][0]) {
        var a = TABLE[i - 1], b = TABLE[i], t = (s - a[0]) / (b[0] - a[0]);
        return { k: a[1] + (b[1] - a[1]) * t, m: a[2] + (b[2] - a[2]) * t };
      }
    }
    return { k: TABLE[TABLE.length - 1][1], m: TABLE[TABLE.length - 1][2] };
  }

  // ── SVG 路径：移植自 figma-squircle（MIT）
  function cornerParams(R, s, budget) {
    var p = (1 + s) * R;
    if (R > 0) { s = Math.max(0, Math.min(s, budget / R - 1)); p = Math.min(p, budget); }
    var rad = Math.PI / 180, arc = 90 * (1 - s);
    var arcLen = Math.sin(arc / 2 * rad) * R * Math.SQRT2;
    var p34 = R * Math.tan((90 - arc) / 4 * rad);
    var c = p34 * Math.cos(45 * s * rad), d = c * Math.tan(45 * s * rad);
    var b = (p - arcLen - c - d) / 3;
    return { a: 2 * b, b: b, c: c, d: d, p: p, R: R, L: arcLen };
  }
  function budgets(w, h, r) {        // 每个角能用的空间，大角先分（figma-squircle 的 distributeAndNormalize）
    var names = ['tl', 'tr', 'br', 'bl'];
    var adj = { tl: [['tr', w], ['bl', h]], tr: [['tl', w], ['br', h]], br: [['bl', w], ['tr', h]], bl: [['br', w], ['tl', h]] };
    var rad = { tl: r[0], tr: r[1], br: r[2], bl: r[3] }, bud = { tl: -1, tr: -1, br: -1, bl: -1 };
    names.slice().sort(function (x, y) { return rad[y] - rad[x]; }).forEach(function (n) {
      var v = Math.min.apply(null, adj[n].map(function (a) {
        if (rad[n] === 0 && rad[a[0]] === 0) return 0;
        return bud[a[0]] >= 0 ? a[1] - bud[a[0]] : rad[n] / (rad[n] + rad[a[0]]) * a[1];
      }));
      bud[n] = v; rad[n] = Math.min(rad[n], v);
    });
    return names.map(function (n) { return [rad[n], bud[n]]; });
  }
  function f(v) { return +v.toFixed(3); }
  function path(w, h, r, s) {
    s = s == null ? DEFAULT_S : +s;
    var rs = Array.isArray(r) ? r.map(Number) : [+r || 0, +r || 0, +r || 0, +r || 0];
    var bd;
    if (rs[0] === rs[1] && rs[1] === rs[2] && rs[2] === rs[3]) {
      var B = Math.min(w, h) / 2, R0 = Math.min(rs[0], B);
      bd = [[R0, B], [R0, B], [R0, B], [R0, B]];
    } else bd = budgets(w, h, rs);
    var P = bd.map(function (x) { return cornerParams(x[0], s, x[1]); });
    var tl = P[0], tr = P[1], br = P[2], bl = P[3];
    function seg(q, sx, sy, horizontalFirst) {   // 一个角：贝塞尔 + 圆弧 + 贝塞尔（相对坐标）
      if (!q.R) return horizontalFirst ? 'l ' + f(sx * q.p) + ' 0' : 'l 0 ' + f(sy * q.p);
      var a = q.a, b = q.b, c = q.c, d = q.d;
      if (horizontalFirst) {
        return 'c ' + f(sx * a) + ' 0 ' + f(sx * (a + b)) + ' 0 ' + f(sx * (a + b + c)) + ' ' + f(sy * d) +
          ' a ' + f(q.R) + ' ' + f(q.R) + ' 0 0 1 ' + f(sx * q.L) + ' ' + f(sy * q.L) +
          ' c ' + f(sx * d) + ' ' + f(sy * c) + ' ' + f(sx * d) + ' ' + f(sy * (b + c)) + ' ' + f(sx * d) + ' ' + f(sy * (a + b + c));
      }
      return 'c 0 ' + f(sy * a) + ' 0 ' + f(sy * (a + b)) + ' ' + f(sx * d) + ' ' + f(sy * (a + b + c)) +
        ' a ' + f(q.R) + ' ' + f(q.R) + ' 0 0 1 ' + f(sx * q.L) + ' ' + f(sy * q.L) +
        ' c ' + f(sx * c) + ' ' + f(sy * d) + ' ' + f(sx * (b + c)) + ' ' + f(sy * d) + ' ' + f(sx * (a + b + c)) + ' ' + f(sy * d);
    }
    return ['M', f(w - tr.p), 0, seg(tr, 1, 1, true), 'L', f(w), f(h - br.p), seg(br, -1, 1, false),
      'L', f(bl.p), f(h), seg(bl, -1, -1, true), 'L', 0, f(tl.p), seg(tl, 1, -1, false), 'Z'].join(' ');
  }
  function pathAt(x, y, w, h, r, s) {   // 起点平移到 (x, y)：只改绝对坐标的 M、L
    var d = path(w, h, r, s);
    if (!x && !y) return d;
    return d.replace(/([ML]) (-?[\d.]+) (-?[\d.]+)/g, function (_, c, a, b) { return c + ' ' + f(+a + x) + ' ' + f(+b + y); });
  }

  // ── Apple 连续曲率（SwiftUI RoundedRectangle / Capsule 的 style: .continuous），原样移植（冲 2026-10-14）
  // 来源：在本机用 SwiftUI 的 Path 把 Capsule(style: .continuous)、RoundedRectangle(cornerRadius:style: .continuous)
  // 的路径逐段打出来（Xcode 自带的 swift，macOS 上的 SwiftUI 和 iOS 同一套），按圆角 r 归一化得到下面的常数：
  // - 每个角三段三次贝塞尔；从直边上离角 1.528665r 处开始弯（比 Figma 平滑 60% 的 1.6r 略短），曲率从 0 连续升起。
  // - 中间那段固定不变；靠两条边的两段在「这条边的一半 < 1.528665r」时把起点收到边的中点，
  //   控制点在两组值之间按可用长度 L（以 r 为单位，1 到 1.528665）线性插值。
  // - 胶囊就是 r = 短边一半：长边方向照常从 1.528665r 处开始弯，短边方向收进半高里，
  //   所以两端不是正半圆，直边进入端头有一段平滑过渡（和 Capsule(style: .continuous) 逐点一致，误差 < 0.0001r）。
  var AE = 1.52866495, AP = [0.63149399, 0.0749114], AM = [0.37282401, 0.16906001];
  function actl(L) {                  // 靠边那段的两个控制点（离角的距离，以 r 为单位）
    var t = Math.max(0, Math.min(1, (L - 1) / (AE - 1)));
    return [0.96 + t * (1.08849 - 0.96), 0.82 + t * (0.86840701 - 0.82)];
  }
  // 一个角：角点 (cx, cy)，u 是来时那条边从角往回的方向，v 是去的那条边的方向
  function acorner(cx, cy, ux, uy, vx, vy, r, Lu, Lv, first) {
    function pt(a, b) { return f(cx + (a * ux + b * vx) * r) + ' ' + f(cy + (a * uy + b * vy) * r); }
    if (!(r > 0)) return (first ? 'M ' : 'L ') + pt(0, 0);
    var cu = actl(Lu), cv = actl(Lv);
    return (first ? 'M ' : 'L ') + pt(Lu, 0) +
      ' C ' + pt(cu[0], 0) + ' ' + pt(cu[1], 0) + ' ' + pt(AP[0], AP[1]) +
      ' C ' + pt(AM[0], AM[1]) + ' ' + pt(AM[1], AM[0]) + ' ' + pt(AP[1], AP[0]) +
      ' C ' + pt(0, cv[1]) + ' ' + pt(0, cv[0]) + ' ' + pt(0, Lv);
  }
  // SmoothCorners.apple(宽, 高, 圆角, x=0, y=0)：Apple 连续曲率圆角矩形的路径。圆角可以是数字或 [左上, 右上, 右下, 左下]，
  // 超过短边一半时按短边一半算（= 连续胶囊）
  function apple(w, h, r, x, y) {
    x = +x || 0; y = +y || 0;
    var rs = Array.isArray(r) ? r.map(Number) : [+r || 0, +r || 0, +r || 0, +r || 0];
    var hw = w / 2, hh = h / 2;
    rs = rs.map(function (v) { return Math.max(0, Math.min(v || 0, hw, hh)); });
    function L(half, v) { return v > 0 ? Math.min(AE, half / v) : 0; }
    var tl = rs[0], tr = rs[1], br = rs[2], bl = rs[3];
    return [
      acorner(x + w, y, -1, 0, 0, 1, tr, L(hw, tr), L(hh, tr), true),
      acorner(x + w, y + h, 0, -1, -1, 0, br, L(hh, br), L(hw, br)),
      acorner(x, y + h, 1, 0, 0, -1, bl, L(hw, bl), L(hh, bl)),
      acorner(x, y, 0, 1, 1, 0, tl, L(hh, tl), L(hw, tl)), 'Z'].join(' ');
  }
  // SmoothCorners.capsule(宽, 高, x=0, y=0)：连续胶囊（= Capsule(style: .continuous)）。宽高相等时返回正圆：圆形一律保持正圆
  function capsule(w, h, x, y) {
    x = +x || 0; y = +y || 0;
    if (Math.abs(w - h) < 0.5) {
      var r = Math.min(w, h) / 2, cx = x + w / 2, cy = y + h / 2;
      return 'M ' + f(cx + r) + ' ' + f(cy) + ' A ' + f(r) + ' ' + f(r) + ' 0 1 1 ' + f(cx - r) + ' ' + f(cy) +
        ' A ' + f(r) + ' ' + f(r) + ' 0 1 1 ' + f(cx + r) + ' ' + f(cy) + ' Z';
    }
    return apple(w, h, Math.min(w, h) / 2, x, y);
  }
  // CSS 里的胶囊（只有 corner-shape 能用）：每个角写成椭圆圆角「长边方向 a·r / 短边方向 r」+ superellipse(k)，
  // a、k 按「长边 ÷ 短边」查表（拟合脚本同目录 smooth-corners-fit.py 的 capsule 一节）。和 Apple 连续胶囊的最大偏差 0.0074r，
  // 正半圆是 0.0138r（r = 短边一半）
  var CAP = [[1, 1, 1], [1.1, 1.0076, 1], [1.2, 1.0264, 1.0138], [1.3, 1.0463, 1.0295], [1.4, 1.0643, 1.0442], [AE, 1.0854, 1.0618]];
  function capParams(ratio) {
    var L = Math.max(1, Math.min(AE, ratio));
    for (var i = 1; i < CAP.length; i++) if (L <= CAP[i][0]) {
      var a = CAP[i - 1], b = CAP[i], t = (L - a[0]) / (b[0] - a[0]);
      return { a: a[1] + (b[1] - a[1]) * t, k: a[2] + (b[2] - a[2]) * t };
    }
    return { a: CAP[CAP.length - 1][1], k: CAP[CAP.length - 1][2] };
  }

  var SUPPORTED = !!(window.CSS && CSS.supports && CSS.supports('corner-shape', 'superellipse(2)'));
  var FIGMA = /[?&]figma(&|=|$)/.test(location.search);
  var APPLY = SUPPORTED && !FIGMA;
  var CHECK = root.hasAttribute('data-squircle-check') || /[?&]squircle-check(&|=|$)/.test(location.search);
  var CORNERS = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'];
  var LONG = ['top-left', 'top-right', 'bottom-right', 'bottom-left'];
  var NAMES = ['左上', '右上', '右下', '左下'];
  var state = new WeakMap();          // 元素 → { inline, inlineShape, design, out, applied, warned }
  var issues = [], ro = null;

  function radii(cs) { return CORNERS.map(function (c) { return cs['border' + c + 'Radius']; }); }
  function toPx(v, w, h) {             // '12px' → 12；'50%' → 按短边换算；椭圆（两个值）→ null
    if (v.indexOf(' ') >= 0) return null;
    if (v.indexOf('%') >= 0) return parseFloat(v) / 100 * Math.min(w, h);
    return parseFloat(v) || 0;
  }
  function restore(el, st) {
    el.style.setProperty('border-radius', st.inline);
    el.style.setProperty('corner-shape', st.inlineShape);
  }
  function roundedAncestor(el) {
    for (var p = el.parentElement, i = 0; p && i < 8; p = p.parentElement, i++) {
      var s = state.get(p);
      if (s && s.design && s.design.some(function (r) { return r > 0; })) return p;
    }
    return null;
  }

  // 重算的范围（2026-10-18 改：以前尺寸一变就把整棵子树恢复原样再重读，大页面上一次要几十毫秒）
  // STYLE：行内 style 被改了，只看这个元素的圆角是不是被别人改掉
  // GEO：父元素的输出变了，按上次读到的设计稿圆角重算位置和同心，不恢复、不重读
  // SIZE：ResizeObserver 报尺寸变了，尺寸真变了才按 GEO 重算
  // FULL：class 改了、新加的元素、refresh()：恢复成设计稿圆角重新读，子元素全部重算
  var STYLE = 0, GEO = 1, SIZE = 2, FULL = 3;
  function rounded(el) { var s = state.get(el); return !!(s && s.design && s.design.some(function (r) { return r > 0; })); }

  // 处理一个元素：0 没重算，1 重算了但输出没变，2 输出变了（变了就要重算子元素）
  function fix(el, mode) {
    if (el.nodeType !== 1) return 0;
    if (el.tagName === 'rect' && el.hasAttribute('data-squircle')) { svgRect(el); return 0; }
    if (!APPLY && !CHECK || el instanceof SVGElement || el.closest('[data-no-squircle], pf-design')) return 0;
    var st = state.get(el);
    if (mode === SIZE && st && el.offsetWidth === st.w && el.offsetHeight === st.h) return 0;   // 刚开始观察时也会报一次，尺寸其实没变
    var cs = getComputedStyle(el), raw = radii(cs), key = raw.join('|'), restored = false;
    if (st && key === st.applied) {
      if (mode === STYLE) return 0;
      if (mode === FULL || !st.raw) { restore(el, st); raw = radii(getComputedStyle(el)); key = raw.join('|'); restored = true; }   // 读回设计稿上的圆角
      else raw = st.raw;                                       // 只是尺寸或父元素变了：设计稿圆角没变，恢复再读会让浏览器多排一次版
    } else if (st || raw.some(function (v) { return v !== '0px'; })) {
      st = st || {};
      st.inline = el.style.getPropertyValue('border-radius');  // 别人改过行内样式，以新的为准
      st.inlineShape = el.style.getPropertyValue('corner-shape');
      state.set(el, st); restored = true;
    } else return 0;

    var w = el.offsetWidth, h = el.offsetHeight;
    st.raw = raw; st.w = w; st.h = h;
    var r = raw.map(function (v) { return toPx(v, w, h); });
    var prevOut = st.out ? st.out.join() : '';
    if (!w || !h || r.some(function (v) { return v === null; }) || r.every(function (v) { return v === 0; })) {
      if (!restored && st.out) { restore(el, st); key = radii(getComputedStyle(el)).join('|'); }   // 之前写过平滑圆角，先撤掉
      st.design = r.map(function (v) { return v || 0; }); st.out = null; st.applied = key;
      if (ro) ro.observe(el);
      return prevOut !== '' ? 2 : 1;
    }
    var half = Math.min(w, h) / 2, out = [];
    r = r.map(function (v) { return Math.min(v, half); });   // 按实际生效的半径算（999px 的胶囊写法 = 短边一半）
    st.design = r;
    var pa = roundedAncestor(el), ps = pa && state.get(pa), er, pr, sc;
    if (pa) { er = el.getBoundingClientRect(); pr = pa.getBoundingClientRect(); sc = pr.width ? pa.offsetWidth / pr.width : 1; }

    for (var i = 0; i < 4; i++) {
      var ri = r[i], done = false;
      if (ri <= 0) { out.push(['0px', 'round']); continue; }
      if (ri >= half - 0.5) {
        // 圆形保持正圆；胶囊（长短边差 1px 以上）用连续胶囊：椭圆圆角「长边方向 a·r / 短边方向 r」+ superellipse(k)，见 capParams
        if (Math.abs(w - h) < 1) { out.push([raw[i], 'round']); continue; }
        var cp = capParams(Math.max(w, h) / Math.min(w, h)), rl = (half * cp.a).toFixed(2) + 'px', rsh = half.toFixed(2) + 'px';
        out.push([w > h ? rl + ' ' + rsh : rsh + ' ' + rl, cp.k > 1.001 ? 'superellipse(' + cp.k.toFixed(3) + ')' : 'round', 'capsule']);
        continue;
      }
      // 嵌套：子元素贴着父元素这个角时，按「外 − 间距」处理
      if (pa && ps.design[i] > 0) {
        var gx = ((i === 0 || i === 3) ? er.left - pr.left : pr.right - er.right) * sc;
        var gy = ((i < 2) ? er.top - pr.top : pr.bottom - er.bottom) * sc;
        var R = ps.design[i];
        if (gx > -0.5 && gy > -0.5 && gx < R && gy < R && Math.abs(gx - gy) <= 2) {
          var g = (gx + gy) / 2, want = Math.max(0, R - g);
          if (Math.abs(ri - want) <= 1) {
            var po = ps.out && ps.out[i];
            if (po && po[1] !== 'round' && !po[2]) {      // 跟父元素同一条曲线，半径 = 父元素实际半径 − 间距（父元素是胶囊时走下一支）
              out.push([Math.max(0, parseFloat(po[0]) - g).toFixed(2) + 'px', po[1]]);
              done = true;
            } else if (po) {                                         // 父元素是正圆、胶囊，或子元素本身是圆：保持正圆
              out.push([ri.toFixed(2) + 'px', 'round']);
              done = true;
            }
          } else if (CHECK) warn(el, pa, i, ri, R, g, want, st);
        }
      }
      if (done) continue;
      var s =Math.max(0, Math.min(DEFAULT_S, half / ri - 1)), km = params(s);   // 空间不够时降平滑度（同 Figma）
      out.push([Math.min(ri * km.m, half).toFixed(2) + 'px', 'superellipse(' + km.k.toFixed(3) + ')']);
    }
    st.out = out;
    if (!restored && out.join() === prevOut) return 1;   // 输出没变就不写样式
    if (APPLY) {
      el.style.setProperty('border-radius', '0px');   // 先清掉简写，再逐角写（胶囊的角是椭圆圆角，简写里写不下逐角的两个值）
      LONG.forEach(function (n, j) { el.style.setProperty('border-' + n + '-radius', out[j][0]); });
      el.style.setProperty('corner-shape', out.map(function (o) { return o[1]; }).join(' '));
      st.applied = radii(getComputedStyle(el)).join('|');
    } else st.applied = key;
    if (ro) ro.observe(el);
    return out.join() !== prevOut ? 2 : 1;
  }

  function warn(el, pa, i, ri, R, g, want, st) {
    var id = i + ':' + ri + ':' + R + ':' + g.toFixed(1), seen = st.warned && st.warned[id];
    (st.warned = st.warned || {})[id] = 1;
    var msg = '[丝滑圆角] 嵌套圆角不同心（' + NAMES[i] + '角）：内圆角 ' + +ri.toFixed(2) + 'px，外圆角 ' + +R.toFixed(2) +
      'px，间距 ' + +g.toFixed(2) + 'px。内圆角应为 ' + +want.toFixed(2) + 'px（外圆角 − 间距），或把外圆角改成 ' + +(ri + g).toFixed(2) + 'px。';
    issues.push({ el: el, parent: pa, corner: NAMES[i], inner: ri, outer: R, gap: g, expected: want, message: msg });
    if (!seen) console.warn(msg, el, pa);
  }

  var SVGNS = 'http://www.w3.org/2000/svg';
  function svgRect(el) {
    if (!el.parentNode || el.closest('[data-no-squircle], pf-design')) return;
    var A = function (n) { return el.getAttribute(n); };
    if (/%/.test([A('x'), A('y'), A('width'), A('height'), A('rx'), A('ry')].join())) return;   // 百分比尺寸不处理
    var w = parseFloat(A('width')), h = parseFloat(A('height'));
    if (!(w > 0 && h > 0)) return;
    var x = parseFloat(A('x')) || 0, y = parseFloat(A('y')) || 0;
    var rx = parseFloat(A('rx') != null ? A('rx') : A('ry')) || 0;
    var s = parseFloat(A('data-squircle')); if (!(s >= 0)) s = DEFAULT_S;
    var p = document.createElementNS(SVGNS, 'path');
    Array.prototype.forEach.call(el.attributes, function (a) {
      if (!/^(x|y|width|height|rx|ry|data-squircle)$/.test(a.name)) p.setAttribute(a.name, a.value);
    });
    // 胶囊（rx ≥ 短边一半、宽高不等）用 Apple 连续胶囊；正圆保持正圆；其余按 Figma 平滑 s
    p.setAttribute('d', rx >= Math.min(w, h) / 2 - 0.01 ? capsule(w, h, x, y) : pathAt(x, y, w, h, rx, s));
    p.setAttribute('data-squircle-rect', [x, y, w, h, rx, s].join(' '));
    el.parentNode.replaceChild(p, el);
  }

  // FULL 往下全部重算。输出变了、或尺寸变了的元素，往下按 GEO 重算离它最近的那层有圆角的子元素
  // （子元素到角的距离可能跟着变；中间隔着没有圆角的包裹层也算，最多 8 层，同 roundedAncestor）。GEO 只读不写，输出没变就停
  function walk(el, mode, depth) {
    var res = fix(el, mode), next, d = 8;
    if (mode === FULL) next = FULL;
    else if (res === 2 || (mode === SIZE && res)) next = GEO;
    else if (mode === GEO && depth > 0 && !rounded(el)) { next = GEO; d = depth - 1; }
    else return;
    for (var c = el.firstElementChild, n; c; c = n) { n = c.nextElementSibling; walk(c, next, d); }   // 先记下一个：SVG rect 会被换成 path，换完原节点就没有兄弟了
  }

  // 只处理新出现或改过的元素，动画每帧改样式时不扫全页
  var pending = new Map(), queued = false, mo = null;
  function flush() {
    queued = false;
    var list = Array.from(pending); pending.clear();
    // 按文档顺序，先父后子：父元素先算完，子元素的 SIZE 再来时尺寸已经记过，不重复算
    list.sort(function (a, b) { return a[0] === b[0] ? 0 : a[0].compareDocumentPosition(b[0]) & 4 ? -1 : 1; });
    var full = [];
    list.forEach(function (e) {
      if (!e[0].isConnected || full.some(function (p) { return p.contains(e[0]); })) return;   // 已经不在页面上（SVG rect 换成了 path），或已经在整棵重算的子树里
      if (e[1] === FULL) full.push(e[0]);
      walk(e[0], e[1], 8);
    });
    if (mo) mo.takeRecords();         // 丢掉自己写样式引起的记录
  }
  function add(el, mode) {
    if (!el || el.nodeType !== 1) return;
    pending.set(el, pending.has(el) ? Math.max(pending.get(el), mode) : mode);
    if (!queued) { queued = true; requestAnimationFrame(flush); }
  }
  function start() {
    if (!APPLY && !CHECK) {                       // 只换 SVG 的 data-squircle
      document.querySelectorAll('rect[data-squircle]').forEach(svgRect);
    }
    mo = new MutationObserver(function (recs) {
      recs.forEach(function (r) {
        if (r.type === 'childList') r.addedNodes.forEach(function (n) { add(n, FULL); });
        else if (r.attributeName === 'style') add(r.target, STYLE);
        else add(r.target, FULL);
      });
    });
    var attrs = APPLY || CHECK ? ['class', 'style', 'data-no-squircle', 'data-squircle'] : ['data-squircle'];
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: attrs });
    if (!APPLY && !CHECK) return;
    if (window.ResizeObserver) ro = new ResizeObserver(function (es) {
      es.forEach(function (e) { add(e.target, SIZE); });   // 只重算尺寸真变了的这个元素；它的输出变了才往下带子元素
    });
    window.addEventListener('resize', function () { add(document.body, FULL); });   // 窗口变了：vw、clamp 写的圆角会变，整页重读
    window.addEventListener('beforeprint', function () { SmoothCorners.refresh(); });   // 打印、导出 PDF 前同步处理完
    SmoothCorners.refresh();
  }

  window.SmoothCorners = {
    path: path,
    apple: apple,
    capsule: capsule,
    capParams: capParams,
    params: params,
    smoothing: DEFAULT_S,
    supported: SUPPORTED,
    refresh: function () {
      if (!document.body) return;
      if (APPLY || CHECK) { pending.set(document.body, FULL); flush(); }
      else document.querySelectorAll('rect[data-squircle]').forEach(svgRect);   // 不支持 corner-shape 时也把 SVG 圆角换掉
    },
    check: function () {
      CHECK = true; issues = [];
      if (document.body) { walk(document.body, FULL, 8); if (mo) mo.takeRecords(); }
      if (!issues.length) console.info('[丝滑圆角] 嵌套圆角都同心。');
      return issues.map(function (x) { return x; });
    }
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
;
// 页面标签和网格检查层（冲 2026-10-26，周锐 Xbot 第六版定的，2026-10-26 搬进 kit）。
// 冲：「放在大标题上方，和大标题左对齐，做成胶囊形状，浅灰底色。要稍微设计一下，别做得太简单。」
// 页面里写：<div class="pf-tag" data-n="04"><span data-copy="04.页签.组"></span><b data-copy="04.页签.名"></b></div>
// 脚本做三件事：
//   1. 找到这一页的大标题，把标签放到标题正上方、左边缘和标题对齐；标题居中时标签也居中。
//      标题怎么找：标签上写了 data-title=".选择器" 就用它；否则依次找 [data-pf-title]、.pf-title、.apple-h1、.apple-h2、h1、h2，先找 .cv 的直接子元素，找不到再往里找（设计稿边界 pf-design 里的不算）。
//      标签离标题多远：CSS 变量 --pf-tag-gap（默认 58，由各风格的 css 定）。
//   2. 在页号外画一圈细弧，表示阅读进度：弧长 = 全册页码 / 全册页数，从第一页到最后一页连续递增；圆里的数字和页脚页码（.apple-folio 最后一格）也写全册页码。
//      冲 2026-10-26（周锐作品集）：「填充比例要和当前页在全册里的位置严格对应，从第一页到最后一页连续递增，读者才能看出这是进度。」
//      全册顺序：index.html 里写了 window.PF_BOOK（页号数组）就用它，否则按 index.html 里 section.pg 的先后。旧版按「本项目第几页 / 本项目页数」画，每个项目从零开始。
//      不在全册顺序里的页，退回标签上写的 data-n、data-total。
//   3. 给标签加 data-sc-skip，pf style-check 不把它算进这一页的字级和字数。
// 网址加 ?grid：每页叠一层网格和基准线，审对齐用。栏和基准线从 CSS 变量读（.cv 上）：
//   --pf-grid-margin（默认 120）、--pf-grid-cols（12）、--pf-grid-gutter（40）、--pf-grid-y（"58 116 200 300 340 980 1036"）。
//   数值和规则写在作品集目录的 排版网格.md；pf gridshot <目录> 带网格逐页截图。
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const TITLES = ['[data-pf-title]', '.pf-title', '.apple-h1', '.apple-h2', 'h1', 'h2'];
  const book = () => window.PF_BOOK || [...document.querySelectorAll('section.pg')].map((s) => s.dataset.page);
  // 全册页码：这一页在全册顺序里排第几（从 1 起），不在表里返回 null
  const pageNo = (cv) => { const sec = cv.closest('section.pg'); const i = sec ? book().indexOf(sec.dataset.page) : -1; return i >= 0 ? i + 1 : null; };
  const num = (el, name, d) => { const v = parseFloat(getComputedStyle(el).getPropertyValue(name)); return isNaN(v) ? d : v; };
  // 单文件里各页是陆续装进来的，第一次算时后面的页可能还不在，所以每次页面变化都重算；值变了才改写（改写本身会触发 MutationObserver）
  function ring(tag, cv) {
    const bn = pageNo(cv), n = bn || parseInt(tag.dataset.n, 10) || 1, T = bn ? book().length : (parseInt(tag.dataset.total, 10) || book().length || 1), r = 13, C = 2 * Math.PI * r;
    let box = tag.querySelector('.pf-tag-n');
    if (!box) {
      box = document.createElement('i'); box.className = 'pf-tag-n';
      box.innerHTML = `<svg viewBox="0 0 30 30" width="30" height="30" aria-hidden="true">`
        + `<circle cx="15" cy="15" r="${r}" class="trk"/>`
        + `<circle cx="15" cy="15" r="${r}" class="arc" transform="rotate(-90 15 15)"/></svg><em></em>`;
      tag.prepend(box);
    }
    const arc = box.querySelector('.arc'), em = box.querySelector('em');
    const da = `${(C * Math.min(n, T) / T).toFixed(2)} ${C.toFixed(2)}`, txt = String(n).padStart(2, '0');
    if (arc.getAttribute('stroke-dasharray') !== da) arc.setAttribute('stroke-dasharray', da);
    if (em.textContent !== txt) em.textContent = txt;
  }
  function title(cv, tag) {
    const sels = tag.dataset.title ? [tag.dataset.title] : TITLES;
    for (const s of sels) { const t = cv.querySelector(`:scope > ${s}`); if (t) return t; }
    for (const s of sels) { const t = [...cv.querySelectorAll(s)].find((e) => !e.closest('pf-design, .pf-tag')); if (t) return t; }
    return null;
  }
  function place(cv) {
    const tag = cv.querySelector(':scope > .pf-tag');
    if (!tag) return;
    ring(tag, cv); tag.dataset.scSkip = '';
    // 页脚页码换成全册页码。只在不同时才写：写 textContent 会触发下面的 MutationObserver，无条件写会每帧自己触发自己（周锐作品集掉到 12 帧就是这个原因）
    const fo = cv.querySelector(':scope > .apple-folio span:last-child'), bn = pageNo(cv), want = bn && String(bn).padStart(2, '0');
    if (fo && want && fo.textContent !== want) fo.textContent = want;
    const t = title(cv, tag);
    if (!t) return;
    // 标题可能包在别的容器里：沿 offsetParent 一层层加到 .cv。不用 getBoundingClientRect，入场动画里的位移和翻页缩放不影响结果
    let top = 0, left = 0, e = t;
    while (e && e !== cv) { top += e.offsetTop; left += e.offsetLeft; e = e.offsetParent; }
    const w = t.offsetWidth;
    tag.style.top = (top - num(tag, '--pf-tag-gap', 58)) + 'px';
    const centered = getComputedStyle(t).textAlign === 'center';
    tag.style.left = (centered ? left + (w - tag.offsetWidth) / 2 : left) + 'px';
  }
  function grid(cv) {
    if (cv.querySelector(':scope > .pf-grid')) return;
    const W = cv.offsetWidth || 1920, H = cv.offsetHeight || 1080;
    const m = num(cv, '--pf-grid-margin', 120), n = num(cv, '--pf-grid-cols', 12), g = num(cv, '--pf-grid-gutter', 40);
    const ys = (getComputedStyle(cv).getPropertyValue('--pf-grid-y').replace(/["']/g, '').trim() || '58 116 200 300 340 980 1036').split(/[\s,]+/).map(Number);
    const cw = (W - 2 * m - (n - 1) * g) / n;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'pf-grid'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    let s = '';
    for (let i = 0; i < n; i++) s += `<rect x="${m + i * (cw + g)}" y="0" width="${cw}" height="${H}" fill="rgba(255,59,48,.06)"/>`;
    ys.forEach((y) => { s += `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="rgba(0,122,255,.45)" stroke-width="1"/>`; });
    svg.innerHTML = s; cv.append(svg);
  }
  const showGrid = /[?&]grid\b/.test(location.search);
  const run = () => document.querySelectorAll('.cv').forEach((cv) => { place(cv); if (showGrid) grid(cv); });
  new MutationObserver(() => requestAnimationFrame(run)).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', run);
  (document.fonts && document.fonts.ready || Promise.resolve()).then(run);
  window.PageTag = { run };
})();
;
/* kit/lensmark-live.js — 自动构建：共享单 WebGL2 多品牌实时渲染核心 + 3D 液态金属玻璃局部氛围屏保（零外部依赖） */
(function (global) {
  'use strict';

  const R2_GLSL = "#version 300 es\n// 路线二：在 Codex 的 2.5D 透镜拟合上重做材质。\n// 1. 白色内容用 4 倍分辨率的距离场取样，边缘按屏幕像素宽度抗锯齿，放大也不露台阶。\n// 2. 色散按波长连续取样，波长换成颜色用相机三通道响应（红 615/30、绿 528/40、蓝 470/26 nm），每个子帧错开波长。\n// 3. 表面散射：越靠近玻璃边缘（越斜）取样越模糊，拉伸出来的彩色边自然衰减，不被边框硬切。\n// 4. 玻璃边缘是几条清楚的细线（外沿双线、内倒角线、侧壁淡线），不是一片灰雾。\nprecision highp float;\nuniform float uTime;          // 场景时间\nuniform float uBeat;         // 跟着音乐的起音：每个拍点上色散和玻璃高光鼓一下再衰减\nuniform float uJit;           // 本子帧的波长错位 0–1\nuniform vec2 uSub;            // 本子帧的亚像素偏移（像素）\nuniform sampler2D noteSDF;\nuniform sampler2D wordSDF;\nuniform vec4 lens0, lens1, lens2, lens3, lens4, lens5;\nuniform vec4 lens7;           // 字标段开头的径向放大：液滴把内容往外推的量、放大倍数的倒数、内容中心 xy\nuniform vec4 lens6;           // 拟合出的逐帧微调：内容平移 xy、内容缩放 z\nuniform vec3 wn;              // 相机响应归一，白光合成后还是白\nuniform float P[96];          // 外观参数，见 r2.js 的 LOOK\nuniform float TR[64];\nuniform float uT;             // 输出时间（不受收尾时间加速影响），弹簧放大用\nuniform vec4 lens7W;          // 变形用：1.50 秒字标段开头的径向放大参数（音符段里也要用到）\nuniform float uIconS, uIconRest, uIconGrow, uWordS, uWordZ, uNote;   // Lensmark：图标缩放、液体段临时加粗（遮罩像素）、字标缩放、是否原版音符\nuniform vec2 uRes;\nuniform vec4 uView;           // 画幅（按 1080 宽的参考像素）\nuniform float uTrChan;       // 过渡段当前画哪个颜色通道（0 红 / 1 绿 / 2 蓝），其他时间为 1\nuniform float uPxScale;      // 内部渲染分辨率 / 画布分辨率，正常为 1，降分辨率兜底时小于 1\nuniform float RW;             // 变形用：1.50 秒字标透镜半径   // 20–23：调试用的分层开关（默认 1）         // 1.43–1.72 秒过渡的独立参数（不参与外观拟合），见 r2.js 的 TRV\nin vec2 vUV;\nout vec4 fragColor;\n\n#define NL 8\nconst float PI = 3.14159265;\nfloat bell(float x, float w) { return exp(-x * x / (w * w)); }\nfloat ease(float a, float b, float t) { return smoothstep(a, b, t); }\nfloat superRadius(vec2 p, float n) { return pow(pow(abs(p.x), n) + pow(abs(p.y), n), 1.0 / n); }\n\n// 距离场：单位是原遮罩像素（1/340 透镜单位），内部为正。遮罩四周留了 24 像素白边。\nfloat sdfAt(sampler2D s, vec2 q, vec2 extentPx) {\n    vec2 px = q * 340.0 + extentPx * 0.5 + 24.0;          // 原遮罩像素坐标\n    vec2 uv = px / (extentPx + 48.0);\n    vec2 c = clamp(uv, vec2(0), vec2(1));\n    float d = texture(s, c).r;\n    return d - length((uv - c) * (extentPx + 48.0));       // 出界部分按距离继续往外\n}\nfloat grow(float t) { return uIconGrow * (1.0 - smoothstep(.95, 1.25, t)); }\nfloat iconScale(float t) { return mix(uIconS, uIconRest, smoothstep(.95, 1.25, t)); }\nfloat noteD(vec2 q) { float s = iconScale(uTime); return sdfAt(noteSDF, q / s, vec2(305, 390)) * s + grow(uTime); }\nfloat wordD(vec2 q) { return sdfAt(wordSDF, q / uWordS, vec2(722, 160)) * uWordS; }\n// 边缘覆盖率：w 是半个过渡宽度（遮罩像素），近似高斯模糊过的边\nfloat cover(float d, float w) { return clamp(0.5 + 0.5 * tanh(1.2 * d / max(w, 1e-4)), 0.0, 1.0); }\n\nvec3 cam(float l) {\n    return vec3(exp(-0.5 * pow((l - 615.0) / 30.0, 2.0)), exp(-0.5 * pow((l - 528.0) / P[87], 2.0)), exp(-0.5 * pow((l - 470.0) / 26.0, 2.0)));\n}\n// 色散坐标：柯西色散 n = A + B/λ²，按 400–700 nm 归一到 [-1, 1] 的跨度，平均位置为 0（白光重心不动）\nfloat specS(float l) { float k = 1.0 / (l * l); float c = -2.0 * (k - 3.0e-6) / (6.25e-6 - 2.0408e-6); float lin = (l - 550.0) / 150.0; return mix(lin, c, P[46]); }\nfloat lamAt(int i) { return 400.0 + 300.0 * (float(i) + uJit) / float(NL); }\n\nstruct Optics { vec2 q; float r; float edge; float live; float vis; };\nOptics iconField(vec2 point, float t) {\n    float size = lens0.x, n = lens0.y;\n    vec2 p = point / size;\n    float r = superRadius(p, n);\n    float f = pow(min(r, 1.3), lens1.z);\n    vec2 q = vec2(p.x * (lens0.z - lens1.x * f), p.y * (lens0.w - lens1.y * f));\n    q += vec2(lens1.w, lens2.x) + vec2(lens2.y * p.y, lens2.z * p.x);\n    q += vec2(lens2.w, lens3.x) * r * r;\n    q.y += lens3.y * p.x * p.y;\n    q.x += lens3.z * p.x * p.y + lens3.w * p.y * p.y + lens4.x * p.x * p.y * p.y + lens4.y * p.x * p.x * p.x;\n    q.y += lens4.z * p.x * p.x + lens4.w * p.y * p.y * p.y + lens5.x * p.y * p.x * p.x + lens5.y * p.x * p.x * p.x;\n    q /= lens5.w;\n    q = q * lens6.z + lens6.xy;\n    float live = 1.0 - ease(2.02, 3.0, lens5.z);\n    return Optics(q, r, pow(min(r, 1.10), 6.0), live, 1.0);\n}\n\n// 一条细线：d 是到线中心的距离（像素），w 是半宽（像素）。用解析的像素覆盖率，细到 1 像素也不闪。\nfloat thin(float d, float w) { return bell(d, w); }\n// 超椭圆的法线方向（屏幕坐标，y 向下）\nvec2 boxNormal(vec2 p, float n) { vec2 a = abs(p) + 1e-5; return normalize(sign(p) * pow(a, vec2(n - 1.0))); }\nfloat lobe(vec2 nrm, vec2 dir, float k) { return pow(max(dot(nrm, normalize(dir)), 0.0), k); }\n\n// 液面色散（2026-11-09 换算法，照开源版的物理）：一点的偏移 D 由液面坡度决定，每个波长的折射率略不同，偏移就按比例略不同。\n// 颜色和形状来自同一个偏移场，液面弯，颜色就弯。D 用「这一点的实际取样位置 − 整块液面的平均放大」算，平的中间不出色，陡的边上才散开。\n// 一个波长穿过液面后，在 Logo 平面上的偏移（斯涅尔定律）。depth 是 Logo 在液面下多深，n 是这个波长的折射率\nvec2 refractOffset(vec3 N, float z, float depth, float n) { vec3 T = refract(vec3(0, 0, -1), N, 1.0 / n); return T.xy * (z + depth) / max(-T.z, 1e-3); }\nfloat oilIndex(float nm, float disp) { return max(1.05, 1.47 + disp * (550.0 - nm) / 150.0); }   // 对称的线性光谱：红和蓝等幅散开，才有完整的彩虹\nfloat rimProfile(float rho, float F, float E) { return rho >= 1.0 ? 0.0 : pow(1.0 - pow(rho, F), E); }\nfloat iconZ(vec2 p) {\n    float size = lens0.x, n = lens0.y;\n    vec2 d = p / size;\n    float rho = superRadius(d, n), r2 = dot(d, d);\n    return .075 * size * exp(-.3 * r2 - .5 * r2 * r2) * rimProfile(rho, 5.0, 1.0);\n}\n\nvec3 iconShade(vec2 p, float t) {\n    Optics o = iconField(p, t);\n    float sizePx = lens0.x * 340.0;\n    vec2 radial = normalize(p + vec2(1e-4));\n    vec2 nrm = boxNormal(p / lens0.x, lens0.y);\n    // 到玻璃外沿的像素距离（里面为正）。超椭圆半径对边缘的法向距离近似成比例，够用。\n    float g = length(vec2(dFdx(o.r), dFdy(o.r))) + 1e-6;\n    float dpx = (1.0 - o.r) / g / uPxScale;   // 换算成原分辨率的像素：降分辨率兜底时玻璃细线和外发光保持原来的粗细\n    float early = 1.0 - ease(.02, .88, lens5.z);\n    // —— 透射：白色音符经透镜折射，按波长连续色散 ——\n    float qs = length(vec2(length(dFdx(o.q)), length(dFdy(o.q)))) * 340.0 * 0.7071;   // 一个屏幕像素对应几个遮罩像素\n    // 液面：超椭圆的圆顶，边上陡。每个波长各走一次折射，彩边跟着液面的弯度\n    float izh = .004;\n    float iz0 = iconZ(p), izx = iconZ(p + vec2(izh, 0)) - iconZ(p - vec2(izh, 0)), izy = iconZ(p + vec2(0, izh)) - iconZ(p - vec2(0, izh));\n    vec2 igrad = vec2(izx, izy) / (2.0 * izh); igrad *= min(1.0, 1.6 / max(length(igrad), 1e-5));\n    vec3 iN = normalize(vec3(-igrad, 1.0));\n    float idisp = P[90] * o.live * (1.0 + P[85] * uBeat) * dot(igrad, igrad) / (dot(igrad, igrad) + P[91] * P[91]);\n    vec2 imid = refractOffset(iN, iz0, 1.8, oilIndex(550.0, idisp));\n    float w = clamp(0.5 * qs, 0.3, P[47]) + P[2] + P[94] * 340.0 * length(refractOffset(iN, iz0, 1.8, oilIndex(440.0, idisp)) - imid);\n    vec3 tr = vec3(0);\n    for (int i = 0; i < NL; i++) {\n        float l = lamAt(i);\n        tr += cover(noteD(o.q + refractOffset(iN, iz0, 1.8, oilIndex(l, idisp)) - imid), w) * cam(l);\n    }\n    tr *= wn / float(NL);\n    // 球形阶段：音符后半被球体挡住、音符头有一团暖色高光（沿用 Codex 拟合的形状）\n    float obscured = smoothstep(.06, .30, p.x) * smoothstep(-.55, -.30, p.y + .3 * p.x * p.x) * (1. - smoothstep(.15, .36, p.y));\n    tr *= 1. - uNote * obscured * early;\n    tr *= 1. - uNote * early * smoothstep(.10, .23, p.x) * smoothstep(.20, .32, p.y);\n    vec2 headP = mat2(.6428, .7660, -.7660, .6428) * (p - vec2(.40, .42));\n    float headR = length(headP / vec2(.245, .125));\n    vec3 head = vec3(1. - smoothstep(.99, 1.06, headR), 1. - smoothstep(.90, 1.01, headR), 1. - smoothstep(.70, .87, headR));\n    tr += uNote * head * vec3(1., .96, .70) * early;\n    // 外沿：透射光在玻璃边缘之前几像素内柔和地收掉，不是刀切\n    float ap = clamp((dpx - P[52]) / P[53], 0.0, 1.0); ap = ap * ap * (3.0 - 2.0 * ap);\n    vec3 col = tr * vec3(P[8], P[9], P[10]) * P[79] * ap;   // 白色过曝（原片的白是削顶的）：少了绿和蓝的边缘照样是亮红亮橙\n    // —— 玻璃本身：几条细线 ——\n    float s = sizePx / 340.0;                                       // 线的位置随容器大小缩放\n    float hl = lobe(nrm, vec2(-1, -1), 2.0);                        // 左上：主光\n    float lf = lobe(nrm, vec2(-1, .15), 3.0);                       // 左侧\n    float bt = lobe(nrm, vec2(.1, 1), 3.0);                         // 下方\n    float rt = lobe(nrm, vec2(1, -.4), 4.0);                        // 右侧\n    float rimW = P[11] * (.25 + .75 * hl) + P[12] * (lf + bt) + P[13] * rt;\n    float lines = rimW * (thin(dpx - P[14], P[15]) + .55 * thin(dpx - P[16] * s, P[15]));\n    float bev = P[17] * (.15 + hl + .6 * bt) * thin(dpx - P[18] * s, P[19]);\n    float walls = P[20] * (lf + .7 * bt + .25) * (thin(dpx + P[21] * s, P[23]) + .8 * thin(dpx + P[22] * s, P[23]) + .6 * thin(dpx + (P[21] + P[22]) * s, P[23]));\n    float far = P[24] * lf * thin(dpx + P[25] * s, P[26]);\n    float fade = .03 + .97 * o.live * o.live;                                // 收缩前玻璃慢慢消失\n    float glass = (lines + bev + walls + far) * (1.0 - P[73] * early) * fade * (1.0 + P[86] * uBeat);\n    col += vec3(.62, .74, .88) * glass;\n    // 容器里面：深蓝灰的环境光（玻璃上表面反射的影棚环境），左上亮一些\n    float grad = clamp(.5 - .35 * (p.x + p.y) / max(lens0.x, .3), 0.0, 1.2);\n    col += vec3(.27, .45, 1.0) * (P[55] + P[56] * grad) * ease(-2.0, 6.0, dpx) * (1.0 - .7 * early) * fade;\n    // 容器外：厚玻璃板的侧壁和周围液体把环境光带出来一圈，向外慢慢暗下去\n    float outside = exp(-max(-dpx, 0.0) / P[58]) * (1.0 - ease(-2.0, 6.0, dpx));\n    col += vec3(.37, .69, 1.0) * P[57] * outside * (.6 + .4 * grad) * (1.0 - .7 * early) * fade;\n    // 球形阶段的紫灰薄片\n    float sheet = bell(p.x - .22, .55) * bell(p.y + .37, .60) * .060 * early;\n    col += vec3(.65, .40, .74) * sheet * (1. - smoothstep(.90, 1., o.r));\n    float appear = ease(P[71], P[72], t);                          // 原片 0.13 秒只是一个很淡的泡，到 0.2 秒才亮起来\n    return col * appear * appear;\n}\n\n// —— 液面涟漪（沿用 Codex 的解析波包）——\nvec4 rippleState;\nvec2 rippleDirection;\nvec4 liquidRipple(vec2 p, float t) {\n    if (t <= 1.49 || t >= 3.32) return vec4(0);\n    float age = max(t - 1.16, 0.0);\n    float r = length(p);\n    rippleDirection = p / max(r, .00001);\n    float travel = max(t - 1.50, 0.0);\n    float front = .31 + 1.02 * min(travel, .70) + .34 * (1.0 - exp(-3.0 * max(travel - .70, 0.0)));\n    float width = .235 + .045 * age;\n    float k = 46.0 / (1.0 + .18 * age);\n    float d = r - front + .055;\n    float phase = k * (r - front);\n    float gate = ease(1.49, 1.53, t) * (1.0 - ease(2.75, 3.32, t));\n    float amplitude = .046 * exp(-1.65 * age) / sqrt(1.0 + 4.0 * r) * gate;\n    float envelope = amplitude * exp(-d * d / (width * width));\n    float L = -2.0 * d / (width * width) - 2.0 / (1.0 + 4.0 * r);\n    float cs = cos(phase), sn = sin(phase);\n    float slope = envelope * (L * cs - k * sn);\n    return vec4(envelope * cs, slope * ease(.025, .12, r), 0.0, envelope);\n}\n\nvec2 wordField(vec2 point, float t) {\n    vec2 p = point / lens0.x;\n    float r = length(p);\n    float f = pow(min(r, 1.3), lens1.z);\n    vec2 q = vec2(p.x * (lens0.z - lens1.x * f), p.y * (lens0.w - lens1.y * f));\n    q += vec2(lens1.w, lens2.x) + vec2(lens2.y * p.y, lens2.z * p.x);\n    q += vec2(lens2.w, lens3.x) * r * r;\n    q.y += lens3.y * p.x * p.y;\n    q.x += lens3.z * p.x * p.y + lens3.w * p.y * p.y + lens4.x * p.x * p.y * p.y + lens4.y * p.x * p.x * p.x;\n    q.y += lens4.z * p.x * p.x + lens4.w * p.y * p.y * p.y + lens5.x * p.y * p.x * p.x + lens5.y * p.x * p.x * p.x;\n    float turn = (1. - ease(0.0, .42, lens5.z)) * P[40] * exp(-r * r * .7);\n    q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q;\n    q += .012 * sin(r * 25. - t * 25.) * vec2(sin(t * 5.), cos(t * 5.)) * (1. - ease(.1, .45, lens5.z));\n    return q * lens6.z + lens6.xy;\n}\n\n// 液面弯月面上反射的三块柔光板：宽而柔的亮带，不画成一圈圈硬线\nvec3 studio(vec2 p, float R, float t) {\n    vec2 dir = normalize(p + vec2(.0001));\n    float theta = atan(dir.y, dir.x);\n    float x = length(p) / R + .010 * sin(theta * 3. + t * 9.);\n    float slope = 2.8 * bell(x - .985, .026);\n    slope += P[41] * sin((x - .72) * 48. + .6 * sin(theta * 3. + t * 6.)) * bell(x - .84, .15);\n    vec3 normal = normalize(vec3(-dir * slope - rippleDirection * rippleState.y, 1.));\n    vec3 rf = reflect(vec3(0, 0, -1), normal);\n    float a = pow(max(dot(rf, normalize(vec3(-.40, .23, .9))), 0.), 64.);\n    float b = pow(max(dot(rf, normalize(vec3(.50, -.34, .8))), 0.), 100.);\n    float c = pow(max(dot(rf, normalize(vec3(.58, .48, .65))), 0.), 130.);\n    float fresnel = .04 + .96 * pow(1. - normal.z, 5.);\n    float mask = smoothstep(.50, .67, x) * (1. - smoothstep(1.02, 1.08, x));\n    return vec3(.52, .70, .93) * (a * .65 + b * .25 + c * .18) * mask * (.15 + fresnel);\n}\n\nvec3 wordSpectral(vec2 q, vec2 dir, float disp, float w) {\n    vec3 c = vec3(0);\n    for (int i = 0; i < NL; i++) {\n        float l = lamAt(i);\n        c += cover(wordD(q + dir * disp * specS(l)), w) * cam(l);\n    }\n    return c * wn / float(NL);\n}\nvec2 wordTwist(vec2 p, float t, float R) {\n    float r = length(p);\n    float tw = TR[30] * ease(1.49, 1.56, t) * (1.0 - ease(TR[31], TR[32], t)) * exp(-pow(r / (R * TR[33]), 2.0)) * (1.0 + .35 * sin(r / R * 14.0 - t * 9.0));\n    return mat2(cos(tw), sin(tw), -sin(tw), cos(tw)) * p;\n}\nvec2 wordMap(vec2 p, float t, float R) {\n    vec2 pt = wordTwist(p, t, R);\n    // 谷底以后的放大：以「u」为原点，带过冲的弹簧，从中间往两边依次启动（冲 2026-10-23：spring + stagger）。\n    // 每个点按离「u」的水平距离推迟启动，离得越远越晚；倍数从谷底 TR[52] 弹到 1，过冲约 15%\n    vec2 uc = vec2(TR[53], TR[54]);\n    float dly = TR[55] * abs(pt.x - uc.x) / 1.06;                        // 1.06：「u」到最远一端的距离\n    float tau = max(uT - TR[56] - dly, 0.0), om = 6.2832 / TR[57], ze = TR[58], wd = om * sqrt(max(1.0 - ze * ze, 1e-6));\n    // 阻尼比 ≥ 1 用临界阻尼：只升不降，最后一帧就是最大尺寸（冲 2026-10-23：放大到最大就停，不回缩）\n    float spr = ze >= 1.0 ? 1.0 - exp(-om * tau) * (1.0 + om * tau) : 1.0 - exp(-ze * om * tau) * (cos(wd * tau) + ze * om / wd * sin(wd * tau));\n    // TR[59] > 0：改用有结束时间的缓出（冲 2026-10-23：单词和周边波纹同一刻收尾）。启动按离「u」的距离交错，\n    // 但每个点都在 TR[59] 秒同时到达最大，前快后慢，最后轻轻落定\n    if (TR[59] > 0.0) { float xe = clamp((uT - TR[56] - dly) / max(TR[59] - TR[56] - dly, .05), 0.0, 1.0); spr = 1.0 - pow(1.0 - xe, TR[60]); }\n    float sLoc = mix(TR[52], 1.0, spr);\n    vec2 ptS = uT >= TR[56] - .2 ? uc + (pt - uc) / sLoc : pt;\n    vec2 qw = wordField(ptS, t);\n    if (lens6.w < .999) {\n        float rd = P[60] / 340.0;\n        float re = length(pt - vec2(0, TR[48]));\n        float f = lens7.y * (re + lens7.x * rd * exp(-max(re - rd, 0.0) / (1.5 * rd))) * (1.0 + P[66] * re * re / (R * R));\n        qw = mix(normalize(pt - vec2(0, TR[48]) + vec2(1e-5)) * f + lens7.zw, qw, lens6.w);   // TR[48]：开头曲线下字整体下移，和最终位置同高，交接时字不上下滑\n    }\n    return qw;\n}\nfloat wordRim(float R) { return mix(R * 1.03, TR[41] * .96, ease(1.95, 2.25, uTime)) + TR[41] * .12 * ease(2.3, 2.75, uTime); }   // 液面边缘先卡在字端内侧，字被圆形切开成弧，之后慢慢放开\n// 字标段的液面：圆顶加一列从字端往外走的波（回声）。全部在同一个高度场里，波是圆的，回声就是弧\nfloat wordZ(vec2 p, float R) {\n    float r = length(p), rho = r / wordRim(R), st = ease(1.75, 2.2, uTime);   // 液面的陡边跟着字的两端走，色散才落在字上\n    float H = .12 * ease(1.72, 2.0, uT) * (1.0 - ease(2.5, 3.03, uT));\n    float z = H * rimProfile(rho, mix(2.0, 11.67, st), mix(.8, 2.84, st));\n    float eE = TR[41], dist = r - eE - .02 - .25 * max(uT - 2.18, 0.0), wv = ease(2.18, 2.45, uT) * (1.0 - ease(2.75, 3.03, uT));\n    return z + P[95] * wv * exp(-dist * dist / (.08 * .08)) * exp(-p.y * p.y / (.26 * .26)) * cos(6.2832 * dist / .075);   // 只在字的高度范围里，不折全圈\n}\nvec2 wordFlat(vec2 p, float t, float R) {\n    float e = .35 * R;\n    vec2 xp = wordMap(vec2(e, 0), t, R), xn = wordMap(vec2(-e, 0), t, R), yp = wordMap(vec2(0, e), t, R), yn = wordMap(vec2(0, -e), t, R);\n    return (xp + xn + yp + yn) * .25 + (xp - xn) / (2.0 * e) * p.x + (yp - yn) / (2.0 * e) * p.y;\n}\nvec3 wordShade(vec2 p, float t) {\n    float r = length(p), R = lens0.x, x = r / R;\n    float settle = ease(1.80, 2.10, t), visible = 1.0 - ease(3.0, 3.36, t);\n    vec2 pt = wordTwist(p, t, R);\n    vec2 qw = wordMap(p, t, R);\n    vec2 q = qw + rippleDirection * (P[64] * rippleState.y / (1.0 + .5 * abs(rippleState.y)));\n    q = mix(q, pt, (1.0 - uNote) * smoothstep(2.62, 3.03, uT));   // 落定时字回到精确位置：最后一帧和输入完全一致\n    vec2 dir = normalize(p + vec2(.0001));\n    // 液面取代拟合场的边缘：边上的形状和颜色都由这一个液面折射出来。里面保留拟合的运动（弹簧放大、交错）\n    float dm = ease(1.70, 1.95, t);\n    float rimMix = dm * smoothstep(.45 * R, .92 * R, r);\n    vec2 base = rimMix > 0.0001 ? mix(q, wordFlat(p, t, R), rimMix) : q;\n    float wzh = .004;\n    float wz0 = wordZ(p, R), wzx = wordZ(p + vec2(wzh, 0), R) - wordZ(p - vec2(wzh, 0), R), wzy = wordZ(p + vec2(0, wzh), R) - wordZ(p - vec2(0, wzh), R);\n    vec2 wgrad = vec2(wzx, wzy) / (2.0 * wzh); wgrad *= min(1.0, 1.4 / max(length(wgrad), 1e-5));\n    vec3 wN = normalize(vec3(-wgrad, 1.0));\n    float wdisp = P[92] * (1.0 + P[85] * uBeat) * dot(wgrad, wgrad) / (dot(wgrad, wgrad) + P[93] * P[93]);\n    vec2 wmid = refractOffset(wN, wz0, 1.8, oilIndex(550.0, wdisp));\n    float qs = length(vec2(length(dFdx(base)), length(dFdy(base)))) * 340.0 * 0.7071;\n    float w = clamp(0.5 * qs, 0.3, P[47]) + P[31] + P[94] * 340.0 * length(refractOffset(wN, wz0, 1.8, oilIndex(440.0, wdisp)) - wmid);\n    vec3 c = vec3(0);\n    for (int i = 0; i < NL; i++) {\n        float l = lamAt(i);\n        c += cover(wordD(mix(base, pt, (1.0 - uNote) * smoothstep(2.62, 3.03, uT)) + dm * refractOffset(wN, wz0, 1.8, oilIndex(l, wdisp))), w) * cam(l);\n    }\n    c *= wn / float(NL);\n    // 透镜中心的小液滴（原片 1.58–1.85 秒）：贴着字标的一滴液体，字标在它的焦距以内，成的是正立的放大像。\n    // 越靠液滴边缘放大得越多，所以里面的「music」中间窄、两边宽，是一条横穿液滴中间的纯白字带；\n    // 字以外是暗的，上方一块边缘很利的高光；轮廓不规整，左边和月牙形的暗区连在一起，看不出一颗规整的球\n    float dg = TR[29] * ease(TR[1], TR[2], t) * (1.0 - ease(P[62], P[62] + .08, t));   // 2026-10-23 关掉：单独画的液滴像贴纸，中间的暗处改由漩涡扭出来\n    if (dg > .001) {\n        float rd = P[60] / 340.0 * (.35 + .65 * ease(1.5, 1.72, t));\n        float th = atan(p.y, p.x);\n        float rdA = rd * (1.0 + .04 * sin(3.0 * th + 1.3) + .03 * sin(5.0 * th - .7 + 3.0 * t) + .08 * smoothstep(.3, 1.0, -cos(th)));   // 不规整的轮廓，左边鼓出去\n        float dd = r / rdA, s = min(dd, 1.0);\n        float mag = 1.0 + 2.6 * s * s;   // 越靠边放大越多\n        vec3 inner = wordSpectral(p / P[61] / mag + vec2(0, .005), dir, .015 * s, (1.6 + 0.5 * qs / P[61]) / mag);\n        vec3 dark = vec3(.004, .006, .010) + vec3(.05, .07, .10) * pow(s, 4.0);   // 字以外：接近黑，只有贴着边缘略亮\n        vec2 h1 = (p / rd - vec2(.02, -.50)) / vec2(.22, .13);\n        float spec = smoothstep(1.0, .6, length(h1)) * 1.3;   // 上方一块边缘利落的高光\n        float inside = 1.0 - smoothstep(.92, 1.0, dd);\n        vec3 drop = max(inner, dark) + vec3(spec);\n        c = mix(c, drop, inside * dg);\n    }\n    float aperture = mix(1.0 - smoothstep(.97, 1.02, r / wordRim(R)), 1.0, ease(2.5, 2.95, uT));   // 字只在液面范围里显示，边缘是弧   // 原片 2.8 秒字标两端还收在透镜里，透镜 3.0 秒以后才散开\n    c *= vec3(P[8], P[9], P[10]) * aperture * P[59] * P[79];\n    c *= 1. - P[65] * (1. - settle) * smoothstep(.45, .72, abs(p.y) / R);\n    float theta = atan(p.y, p.x);\n    float xx = x + .008 * sin(theta * 3. + t * 12.) * visible;\n    float angular = .10 + .55 * pow(max(0.0, cos(theta + .7)), 10.0) + .33 * pow(max(0.0, cos(theta - 3.9)), 12.0);\n    // 透镜外圈：一圈柔和的亮边（原片是柔光，不是几道硬线）\n    float rings = bell(xx - 1.0, P[33]) * .15 + bell(xx - .87, P[34]) * .05 + bell(xx - .76, P[34]) * .05;\n    rings *= mix(1.0, P[83], settle) * visible;\n    c += vec3(.38, .64, .90) * rings * angular * P[35] * TR[20];\n    c += studio(p, R, t) * visible * mix(P[36], P[82], settle) * TR[21];\n    // 字标段开头透镜轮廓上有一道细的蓝色亮弧（原片 1.5–1.8 秒），左侧和右上亮。只贴着轮廓：又宽又软的光带会把透镜画成一个发光的圆盘\n    c += mix(vec3(.22, .55, 1.0), vec3(.12, .80, 1.0), P[88] * smoothstep(-.9, .9, sin(theta * 2.0 + 1.0))) * P[84] * (1. - ease(1.68, 1.90, t)) * bell(xx - .975, .025) * (.3 + angular * 2.0) * (1. - smoothstep(.98, 1.04, xx)) * ease(1.49, 1.53, t);\n    float card = pow(max(0., cos(theta + .65)), 9.) * .09 + pow(max(0., cos(theta - 2.2)), 12.) * .035;\n    c += vec3(.42, .65, .88) * bell(xx - .84, .075) * card * (1. - settle) * TR[23];\n    c += vec3(.16, .30, .46) * .013 * (1. - smoothstep(.80, 1.10, xx)) * (1. - settle);\n    float side = bell(abs(p.x) - R * .98, R * .035) * bell(p.y, R * .23) * P[37] * visible;\n    c += vec3(.12, .57, 1.0) * side;\n    // 弯月面把字标两端再折射一次：左右两端拉出彩色的扇形\n    vec2 ghostUV = vec2(sign(p.x) * (2.0 * R * .95 - abs(p.x)), p.y) + vec2(-1, 5) / 340.0;\n    float ghostWidth = mix(.09, .018, ease(2.60, 3.0, t));\n    float ghostWindow = bell(abs(p.x) - R * 1.025, ghostWidth);\n    if (TR[40] > 0.001) { vec3 ghost = wordSpectral(ghostUV, vec2(sign(p.x), 0.0), P[38], 1.5); c += ghost * ghostWindow * P[39] * visible * ease(2.25, 2.65, t) * TR[40]; }   // 2026-10-23 关掉（TR[40]=0）：拖开的彩色模糊换成下面的回声条纹\n    // 涟漪经过时的反光\n    if (rippleState.w > .000001) {\n        vec3 n = normalize(vec3(-rippleDirection * rippleState.y, 1.0));\n        vec3 ray = reflect(vec3(0, 0, -1), n);\n        vec3 a = normalize(vec3(-.40, .23, .9)), b = normalize(vec3(.50, -.34, .8)), cc = normalize(vec3(.58, .48, .65));\n        float cards = .65 * max(0.0, pow(max(dot(ray, a), 0.0), 64.0) - pow(a.z, 64.0));\n        cards += .25 * max(0.0, pow(max(dot(ray, b), 0.0), 100.0) - pow(b.z, 100.0));\n        cards += .18 * max(0.0, pow(max(dot(ray, cc), 0.0), 130.0) - pow(cc.z, 130.0));\n        float fresnel = .04 + .96 * pow(1.0 - n.z, 5.0);\n        c += vec3(.52, .70, .93) * cards * (.15 + fresnel) * mix(.85, .18, ease(1.80, 2.25, t)) * TR[22];\n    }\n    return c * ease(1.48, 1.49, t);   // 切到透镜时已经是满亮：原片 1.50 秒的球和前一帧的白色音符一样亮，看起来是音符化进了液体里\n}\n\n// —— 1.43–1.72 秒：音符化进液体、再长成透镜 ——\n// 同一片液面（屏幕空间的高度场）同时决定取样位置的偏折（折射）和反光的法线。音符段和字标段都透过它取样，\n// 交接（1.50 秒）发生在两边都被扭得看不清的时候，看不出「音符变成一个球」。\n// 高度场 = 整体鼓起（把内容往中心放大）+ 偏心的同心波纹（把同一条白边反复折成亮暗弧带）\nfloat trStrength(float t) { return ease(TR[0], 1.50, t) * (1.0 - ease(TR[1], TR[2], t)); }\nfloat trRadius(float t) { return t < 1.5 ? TR[3] : lens0.x; }\n// 返回：xy 偏折（屏幕单位），z 液面在径向的坡度（给反光），w 液面范围\nvec4 trField(vec2 p, float t) {\n    float S = trStrength(t), Rb = trRadius(t);\n    vec2 c = vec2(TR[4], TR[5]);\n    vec2 d = p - c; float r = length(d); vec2 dir = d / max(r, 1e-4);\n    float inside = 1.0 - smoothstep(Rb * .85, Rb * 1.1, length(p));\n    // 波纹：波数 TR[6]，向外传播，越往外越弱；左右强弱按 TR[7]\n    float k = TR[6], ph = k * (r - TR[8] * (t - TR[0]));\n    float amp = TR[9] * S * (1.0 + TR[7] * dir.x) * smoothstep(Rb * TR[19] * .6, Rb * TR[19], r) * inside;   // 中间 TR[19] 倍半径以内不放波纹，露出暗洞\n    float slope = amp * k * cos(ph);                       // dh/dr\n    vec2 off = -dir * slope * TR[10];\n    // 整体鼓起：越靠中心取样越往里收（放大），音符段放大让小音符铺满液面\n    float bulge = TR[11] * S * (t < 1.5 ? 1.0 : TR[12]) * inside * (1.0 - smoothstep(0.0, Rb, length(p)));\n    off -= p * bulge;\n    return vec4(off, slope, inside);\n}\n// 音符变形成字标（1.42–1.50 秒）：音符和 1.50 秒放大后的字标各有一张距离场（形状里为正、外为负，单位换成屏幕像素），\n// 按比例混合后取 > 0 的区域画成白色。块数不同也能连续变过去（音符一块分开、字母几块合拢），不用配对锚点\nvec3 morphShade(vec2 p, float t, float k) {\n    Optics o = iconField(p, t);\n    float qn = length(vec2(length(dFdx(o.q)), length(dFdy(o.q)))) * 340.0 * 0.7071 + 1e-4;\n    float dN = noteD(o.q) / qn;\n    float r = length(p), rd = P[60] / 340.0;\n    float f = lens7W.y * (r + lens7W.x * rd * exp(-max(r - rd, 0.0) / (1.5 * rd))) * (1.0 + P[66] * r * r / (RW * RW));\n    vec2 qw = normalize(p + vec2(1e-5)) * f + lens7W.zw;\n    float qwS = length(vec2(length(dFdx(qw)), length(dFdy(qw)))) * 340.0 * 0.7071 + 1e-4;\n    float dW = min(wordD(qw) / qwS, (RW - r) * 340.0);   // 字标只在透镜圆里\n    float d = mix(dN, dW, k);\n    vec3 white = vec3(cover(d, 1.2)) * vec3(P[8], P[9], P[10]) * P[79];\n    return mix(iconShade(p, t), white, smoothstep(0.0, .35, k));   // 一开始和原来的音符画面一样，玻璃线随变形淡出\n}\nvec3 baseShade(vec2 p, float t) {\n    float k = ease(TR[28], 1.50, t);\n    if (t < 1.50) return k > .001 ? morphShade(p, t, k) : iconShade(p, t);\n    return wordShade(p, t);\n}\n// 过渡段的反光、乳白和轮廓。色散的三个通道由 JS 分三次画（uTrChan 0 红 / 1 绿 / 2 蓝，各写一个通道），\n// main 里只调用一次 baseShade：原来在这里调用三次，Windows（Direct3D）首次编译要约 24 秒，拆开后约 2 秒，画面逐像素一致\nvec3 trFinish(vec3 c, vec2 p, float t, vec4 f) {\n    float S = trStrength(t);\n    // 反光：同一片液面的法线反射三块柔光板，波峰上出一道道细亮弧\n    vec2 dir = normalize(p - vec2(TR[4], TR[5]) + 1e-5);\n    vec3 n = normalize(vec3(-dir * f.z * TR[14], 1.0));\n    vec3 ray = reflect(vec3(0, 0, -1), n);\n    float cards = .65 * pow(max(dot(ray, normalize(vec3(-.40, .23, .9))), 0.), 40.) + .4 * pow(max(dot(ray, normalize(vec3(.50, -.34, .8))), 0.), 60.) + .3 * pow(max(dot(ray, normalize(vec3(.58, .48, .65))), 0.), 60.);\n    c += vec3(.70, .82, 1.0) * cards * f.w * S * TR[15];\n    // 液面本身是半透明的亮玻璃：暗处被抬成浅蓝灰，越靠外圈越亮，中间的暗洞保持深色\n    float Rf = trRadius(t), rf = length(p);\n    vec3 milk = vec3(.42, .55, .72) * TR[16] * S * f.w * smoothstep(Rf * TR[17], Rf * .95, rf);\n    c = c + milk * (1.0 - min(c, vec3(1.0)));\n    // 液面轮廓：一圈细亮线，外侧偏红、内侧偏青（轮廓上的色散）\n    float e = rf / Rf - .97;\n    c += (vec3(.9, .45, .35) * bell(e - .012, .010) + vec3(.75, .88, 1.0) * bell(e, .010) + vec3(.25, .75, 1.0) * bell(e + .014, .012)) * TR[18] * S;\n    // 液面周围一圈柔和的深蓝光晕\n    float Rb = trRadius(t), rr = length(p);\n    c += vec3(.10, .22, .45) * .35 * exp(-max(rr - Rb, 0.0) / .10) * smoothstep(Rb * .6, Rb, rr) * S;\n    return c;\n}\n\nvoid main() {\n    vec2 pixel = vec2(vUV.x, 1.0 - vUV.y) * uRes + uSub * vec2(1, -1);\n    float _z = max(uView.z, 0.1);\n    vec2 p = ((pixel - uRes * .5) / 340.0) / _z + uView.xy;\n    p /= mix(1.0, uWordZ, smoothstep(1.43, 1.9, uTime));   // 字太短时整个透镜段一起缩小，字仍然碰到透镜边\n    rippleDirection = vec2(0);\n    rippleState = liquidRipple(p, uTime);\n    bool tr = uTime > TR[0] && uTime < TR[2];\n    vec4 f = vec4(0);\n    vec2 off = vec2(0);\n    if (tr) { f = trField(p, uTime); off = f.xy * (1.0 + TR[13] * trStrength(uTime) * (uTrChan - 1.0)); }   // 红 1−chi、绿 1、蓝 1+chi，和原来一样\n    vec3 c = baseShade(p + off, uTime);\n    if (tr) c = trFinish(c, p, uTime, f);\n    fragColor = vec4(max(c, vec3(0)), 1);\n}\n";
  const LOOK_DATA = {"0":0.004482294353007721,"1":0.12400876182159762,"2":0.0628069375914623,"3":1.9277686049669776,"4":3.176012495538074,"5":11.470647382183028,"6":6.668808222734083,"7":8.999906993154385,"11":0.4801788835906136,"12":0.22397327420473584,"13":0.1170819707542876,"14":0.5703846916224937,"15":1.2920535337173278,"16":3.6575869968704406,"17":0.18964022204333103,"18":36.934759542916794,"19":1.2681098508853532,"20":0.011007177225585078,"21":25.711226848938235,"22":9.23458900730066,"23":1.319838744814787,"24":0.011232301668365087,"25":81.14236087312909,"26":1.0505040529851983,"43":0.0017864891945593231,"45":0.9643457450189225,"46":0.9962873678619365,"48":15.888568031855398,"49":45.49508498347549,"50":2.0000129646630924,"51":0.5254815429233745,"54":0.06002991259474434,"55":0.0015037929156843301,"56":0.008634216167127035,"57":0.01119042606768241,"58":118.86198001271134,"75":0.5506233182680551,"76":576.8853635320324,"77":63.58759728948376,"52":4.941686455660886,"53":2.832544951104894,"79":2.999677331513616,"78":0.5544027738371524,"28":0.00011029774770671916,"29":0.2,"30":0.2713649477013879,"31":0.7366559198108247,"32":0.22929987935586496,"33":0.09401213869327348,"34":0.046360273296196644,"35":1.41307016766471,"36":0.5,"37":0.09155551032947523,"38":4.917291020705734e-05,"39":0.25,"41":0.9056578132631063,"44":0.00430827567645706,"59":0.6607778040027744,"60":55,"63":0.35,"64":0.044502950686023675,"66":-0.3,"67":0.0025291777828947487,"70":0.9495021616556004,"80":0.8670589299014438,"82":0.027103671974126105,"83":0.008808155634649322,"84":0.25,"61":0.16,"87":32.48175275295326,"88":0.47};
  const MUSIC_DATA = {"t0":0,"dt":0.00833,"lens":[[0.4,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.4,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.4,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.4,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.4,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.4,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.4,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.4,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.4,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.4,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.4,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.41595,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.45594,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.50705,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.5564,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.59108,1.98,0.47654,0.35391,0.79882,0.3107,7.52421,0.01985,0.01156,0.00922,0.03637,0.26056,-0.26157,0.10914,0.00706,-0.30359,-0.10263,0.04837,-0.05983,0.00338,-0.09376,0.10765,0.0,1.0],[0.61195,1.98139,0.44955,0.36075,0.87564,0.31219,7.6688,0.01342,0.02408,0.00592,0.02028,0.28492,-0.27596,0.07005,0.00101,-0.32609,-0.10153,0.11454,-0.06044,-0.00434,-0.0783,0.15118,0.00104,1.0],[0.6297,1.9852,0.38372,0.37742,1.06299,0.31648,8.02539,-0.00226,0.0546,-0.00218,-0.01896,0.34434,-0.31106,-0.02529,-0.01409,-0.38096,-0.09839,0.27592,-0.06193,-0.02317,-0.0406,0.25735,0.00389,1.0],[0.64506,1.99072,0.30466,0.39746,1.28802,0.32317,8.4628,-0.02109,0.09127,-0.01205,-0.06609,0.41572,-0.35322,-0.13979,-0.03308,-0.44686,-0.09363,0.46975,-0.06373,-0.04578,0.00469,0.38487,0.00803,1.0],[0.65876,1.99725,0.23794,0.41436,1.47791,0.33185,8.84995,-0.03698,0.1222,-0.02069,-0.10586,0.47594,-0.3888,-0.23642,-0.05075,-0.50247,-0.08762,0.63331,-0.06524,-0.06486,0.0429,0.49247,0.01296,1.0],[0.67155,2.0041,0.20916,0.42165,1.55982,0.3421,9.05575,-0.04383,0.13555,-0.02504,-0.12301,0.50192,-0.40414,-0.2781,-0.06193,-0.52646,-0.08074,0.70386,-0.06589,-0.0731,0.05939,0.53889,0.01815,1.0],[0.68314,2.01179,0.21202,0.40802,1.51838,0.36955,9.11661,-0.04291,0.12531,-0.02602,-0.10641,0.49992,-0.38929,-0.26403,-0.06774,-0.52284,-0.06627,0.69589,-0.06451,-0.04684,0.05266,0.51059,0.02405,1.0],[0.69325,2.02134,0.22012,0.37453,1.41648,0.4204,9.16722,-0.04034,0.09978,-0.02683,-0.06563,0.49419,-0.35217,-0.22663,-0.07295,-0.51281,-0.04161,0.67349,-0.0611,0.01768,0.0345,0.44008,0.03144,1.0],[0.70273,2.03265,0.23234,0.33421,1.29382,0.47786,9.20579,-0.03657,0.06818,-0.02743,-0.01653,0.48544,-0.30608,-0.17512,-0.07718,-0.49818,-0.0144,0.64011,-0.05699,0.09534,0.00888,0.35301,0.04025,1.0],[0.71242,2.0456,0.24755,0.30013,1.19013,0.5251,9.23047,-0.03202,0.03976,-0.02781,0.02498,0.47437,-0.26432,-0.1187,-0.08003,-0.48075,0.00773,0.59921,-0.05353,0.16099,-0.02021,0.27508,0.05038,1.0],[0.72316,2.0601,0.26465,0.28533,1.14509,0.54532,9.2394,-0.02715,0.02374,-0.02794,0.04301,0.46168,-0.24019,-0.06658,-0.08111,-0.46232,0.01714,0.55422,-0.05202,0.18951,-0.0488,0.23194,0.06175,1.0],[0.73567,2.07751,0.29554,0.29653,1.1466,0.5123,9.1572,-0.01947,0.01857,-0.02661,0.04004,0.43471,-0.23211,-0.01386,-0.07726,-0.43914,-0.00541,0.48474,-0.05786,0.15335,-0.08396,0.21718,0.07548,1.0],[0.7495,2.09891,0.34552,0.32427,1.15042,0.43056,8.95374,-0.00799,0.01503,-0.02331,0.03258,0.38836,-0.22705,0.04647,-0.06774,-0.40813,-0.06125,0.37996,-0.07233,0.0638,-0.12968,0.20473,0.09248,1.0],[0.76368,2.12348,0.40124,0.35771,1.15502,0.33199,8.70839,0.00418,0.01228,-0.01934,0.02336,0.33705,-0.22304,0.10626,-0.05625,-0.37298,-0.12859,0.26177,-0.08978,-0.04419,-0.17554,0.19512,0.11207,1.0],[0.77727,2.15042,0.44934,0.38605,1.15891,0.24848,8.50054,0.01388,0.00945,-0.01597,0.0151,0.29522,-0.21812,0.15737,-0.04653,-0.33737,-0.18564,0.15211,-0.10456,-0.13567,-0.21109,0.1889,0.13359,1.0],[0.78929,2.17889,0.47644,0.39844,1.16062,0.21197,8.40966,0.01799,0.0057,-0.0145,0.01054,0.27729,-0.21033,0.19163,-0.04227,-0.30501,-0.21058,0.07293,-0.11102,-0.17567,-0.22589,0.18662,0.15637,1.0],[0.80006,2.21016,0.48693,0.39502,1.13917,0.24086,8.57811,0.01698,-0.00034,-0.01703,0.00928,0.27776,-0.19003,0.21342,-0.04649,-0.27648,-0.18512,0.0176,-0.10463,-0.13402,-0.21776,0.19256,0.18145,1.0],[0.81091,2.24548,0.49501,0.38624,1.07897,0.31442,9.00127,0.01438,-0.00822,-0.02351,0.00814,0.27906,-0.15432,0.22999,-0.05736,-0.24874,-0.11856,-0.03224,-0.08761,-0.02867,-0.19279,0.20801,0.20988,1.0],[0.82249,2.28405,0.50012,0.37688,0.9894,0.39798,9.47595,0.01172,-0.01581,-0.03092,0.00633,0.27691,-0.11418,0.23521,-0.06971,-0.21872,-0.0366,-0.06744,-0.0659,0.08956,-0.15302,0.22368,0.24065,1.0],[0.83412,2.32528,0.50317,0.37288,0.8857,0.45218,9.78774,0.01062,-0.02108,-0.03572,0.00397,0.26591,-0.08079,0.22968,-0.077,-0.18502,0.02957,-0.08419,-0.04711,0.16475,-0.10843,0.22768,0.27274,1.0],[0.84486,2.36846,0.50412,0.37773,0.78364,0.45518,9.81961,0.01167,-0.02271,-0.03588,0.00115,0.24414,-0.06102,0.21458,-0.07536,-0.14892,0.06122,-0.08099,-0.03608,0.16604,-0.06768,0.21373,0.30515,1.0],[0.85422,2.41399,0.50238,0.39601,0.67527,0.41181,9.66539,0.01422,-0.02127,-0.03234,-0.0036,0.20407,-0.04909,0.18136,-0.06444,-0.11261,0.07149,-0.06571,-0.03034,0.10406,-0.02949,0.18,0.33845,1.0],[0.86233,2.46152,0.49958,0.42048,0.57264,0.35933,9.50273,0.01687,-0.01923,-0.02783,-0.00865,0.15354,-0.03638,0.14177,-0.04988,-0.08026,0.07988,-0.04793,-0.02608,0.03024,0.00293,0.13663,0.37353,1.0],[0.86932,2.5094,0.49807,0.43949,0.50404,0.3263,9.38935,0.01875,-0.01808,-0.02379,-0.01081,0.11105,-0.02276,0.11832,-0.0373,-0.05548,0.08741,-0.03069,-0.02319,-0.0205,0.02193,0.09665,0.40946,1.0],[0.87506,2.55637,0.49827,0.45065,0.46975,0.31794,9.33846,0.01958,-0.01803,-0.02071,-0.00987,0.08335,-0.00915,0.11429,-0.02846,-0.03882,0.09523,-0.01619,-0.02093,-0.04145,0.02914,0.06593,0.44527,1.0],[0.87934,2.60171,0.49913,0.45824,0.4507,0.32224,9.32951,0.01958,-0.01833,-0.01836,-0.00784,0.06725,0.00293,0.11866,-0.02221,-0.0283,0.10426,-0.00536,-0.01826,-0.04659,0.03236,0.04383,0.48004,1.0],[0.88211,2.64498,0.49933,0.46724,0.42764,0.32424,9.33418,0.01926,-0.01809,-0.01624,-0.00702,0.05572,0.01218,0.11843,-0.01665,-0.02089,0.11446,0.00191,-0.01461,-0.05293,0.03891,0.02676,0.51395,1.0],[0.88443,2.68658,0.49946,0.47667,0.40739,0.32546,9.33873,0.01894,-0.01766,-0.01411,-0.00677,0.04616,0.0194,0.11552,-0.01154,-0.01516,0.12399,0.00811,-0.01099,-0.06028,0.04676,0.01175,0.54772,1.0],[0.88682,2.72676,0.49997,0.48565,0.39449,0.32855,9.34073,0.01864,-0.01731,-0.01196,-0.00645,0.03841,0.02537,0.11259,-0.00699,-0.01083,0.13233,0.01429,-0.00787,-0.06663,0.05425,-0.00205,0.58095,1.0],[0.88929,2.76541,0.50086,0.49417,0.38804,0.33346,9.34043,0.01838,-0.01705,-0.00981,-0.00607,0.03218,0.0303,0.10965,-0.00302,-0.0076,0.13956,0.02041,-0.00524,-0.07196,0.06148,-0.01479,0.61323,1.0],[0.89189,2.80244,0.50207,0.5022,0.38717,0.3401,9.33808,0.01815,-0.01685,-0.00767,-0.00562,0.02723,0.03436,0.10667,0.00036,-0.00523,0.14578,0.02653,-0.0031,-0.07625,0.06852,-0.0266,0.64415,1.0],[0.89463,2.83781,0.50356,0.50972,0.39105,0.34838,9.33388,0.01793,-0.01671,-0.00555,-0.00513,0.02332,0.0377,0.10362,0.00315,-0.00352,0.1511,0.03272,-0.00142,-0.07952,0.07544,-0.03762,0.67367,1.0],[0.8975,2.87149,0.50526,0.51673,0.39893,0.35822,9.32805,0.01772,-0.0166,-0.00345,-0.00459,0.02029,0.04047,0.10049,0.00536,-0.00233,0.15563,0.03906,-0.0002,-0.08177,0.08231,-0.04797,0.70218,1.0],[0.90051,2.90348,0.50714,0.52324,0.4101,0.36951,9.32077,0.01752,-0.01652,-0.00137,-0.00401,0.01798,0.04275,0.09725,0.00699,-0.00153,0.15945,0.04559,0.00059,-0.08303,0.08919,-0.05774,0.72979,1.0],[0.90365,2.9338,0.50916,0.52925,0.42398,0.38218,9.31222,0.01731,-0.01644,0.00068,-0.0034,0.01625,0.04464,0.09388,0.00807,-0.00104,0.16268,0.05237,0.00098,-0.08332,0.09612,-0.06704,0.75663,1.0],[0.90692,2.96246,0.51129,0.53477,0.44001,0.39611,9.30256,0.0171,-0.01637,0.0027,-0.00276,0.015,0.04623,0.09037,0.0086,-0.00079,0.16541,0.0594,0.00098,-0.08266,0.10315,-0.07595,0.78282,1.0],[0.91027,2.9891,0.51357,0.53967,0.45809,0.41141,9.2914,0.01687,-0.01631,0.00465,-0.00208,0.01435,0.04742,0.08674,0.00847,-0.00082,0.16751,0.06656,0.00054,-0.0808,0.11017,-0.0843,0.80809,1.0],[0.91348,3.01231,0.51623,0.54352,0.47778,0.428,9.27606,0.01666,-0.01627,0.00642,-0.00126,0.01472,0.04784,0.08296,0.00734,-0.00135,0.16832,0.07306,-0.00062,-0.07685,0.11647,-0.09134,0.83187,1.0],[0.91635,3.03282,0.51926,0.54658,0.49599,0.44425,9.25523,0.01646,-0.01626,0.00793,-0.0003,0.01559,0.04771,0.07911,0.00559,-0.00204,0.16792,0.07835,-0.00226,-0.07154,0.1216,-0.09724,0.85475,1.0],[0.91869,3.05168,0.52261,0.54917,0.51017,0.45854,9.22798,0.01631,-0.01628,0.00916,0.0008,0.0165,0.04723,0.07525,0.00368,-0.00261,0.16645,0.08195,-0.00413,-0.06563,0.1251,-0.10212,0.87735,1.0],[0.92037,3.06993,0.52626,0.55161,0.51862,0.46958,9.19361,0.01622,-0.01633,0.01007,0.00203,0.01718,0.0465,0.07147,0.00202,-0.00294,0.16399,0.08353,-0.006,-0.05977,0.12658,-0.10605,0.90011,1.0],[0.92134,3.08848,0.53017,0.55416,0.52062,0.47652,9.15183,0.01618,-0.01642,0.01066,0.00339,0.01751,0.0456,0.06784,0.00094,-0.00296,0.16059,0.08297,-0.00768,-0.05445,0.12583,-0.10909,0.92312,1.0],[0.92166,3.10799,0.53428,0.55702,0.51651,0.47917,9.10308,0.0162,-0.01653,0.01097,0.00484,0.01745,0.04459,0.06438,0.00062,-0.0027,0.1564,0.08055,-0.00907,-0.05,0.12296,-0.11136,0.94637,1.0],[0.92157,3.12879,0.53847,0.56027,0.50789,0.47821,9.04896,0.01625,-0.01667,0.01105,0.00634,0.01707,0.04355,0.06107,0.00106,-0.00222,0.15168,0.07697,-0.01013,-0.04651,0.1185,-0.11313,0.96995,1.0],[0.92146,3.15079,0.54259,0.56388,0.49772,0.47541,8.99271,0.01629,-0.0168,0.01106,0.00781,0.01647,0.04261,0.05781,0.00204,-0.00164,0.14692,0.07347,-0.01094,-0.04378,0.1136,-0.1149,0.99381,1.0],[0.92196,3.17339,0.54638,0.56766,0.49059,0.47396,8.93985,0.01629,-0.0169,0.01125,0.00914,0.01583,0.04197,0.05444,0.00303,-0.00112,0.14292,0.07195,-0.01168,-0.0413,0.11013,-0.11745,1.01783,1.0],[0.92296,3.19578,0.54996,0.57138,0.48633,0.47395,8.88927,0.01624,-0.01696,0.01154,0.01038,0.01529,0.04149,0.05094,0.00382,-0.00071,0.13941,0.07205,-0.01247,-0.03864,0.10785,-0.12051,1.0418,1.0],[0.92392,3.21786,0.55359,0.57501,0.48102,0.47261,8.83494,0.0162,-0.01702,0.01169,0.01163,0.01488,0.04086,0.04744,0.00473,-0.00037,0.13545,0.07203,-0.0133,-0.03591,0.10498,-0.12312,1.06563,1.0],[0.92484,3.23966,0.55726,0.57855,0.47476,0.46999,8.77692,0.01615,-0.01709,0.0117,0.01289,0.01459,0.04009,0.04392,0.00576,-8e-05,0.13109,0.07199,-0.01414,-0.03314,0.10161,-0.12534,1.08932,1.0],[0.92578,3.26119,0.56094,0.58203,0.46773,0.46612,8.71537,0.01611,-0.01715,0.01157,0.01414,0.01438,0.03921,0.04038,0.00691,0.00016,0.1264,0.07203,-0.01499,-0.03037,0.09784,-0.12722,1.11289,1.0],[0.92675,3.28247,0.56461,0.58544,0.46012,0.46113,8.65049,0.01605,-0.01722,0.01133,0.01538,0.01427,0.03826,0.03683,0.0082,0.00035,0.12144,0.07223,-0.01584,-0.02761,0.0938,-0.12882,1.13633,1.0],[0.92777,3.30351,0.56826,0.58879,0.45216,0.45513,8.58254,0.01599,-0.01727,0.01097,0.01659,0.01422,0.03725,0.03325,0.0096,0.00048,0.11629,0.07268,-0.0167,-0.02487,0.08961,-0.13019,1.15965,1.0],[0.92888,3.3243,0.57187,0.59207,0.44409,0.44828,8.51183,0.01592,-0.01732,0.01053,0.01778,0.01425,0.0362,0.02967,0.01112,0.00056,0.11102,0.07342,-0.01756,-0.02215,0.08539,-0.13139,1.18285,1.0],[0.93009,3.34484,0.57543,0.59529,0.43615,0.44075,8.4387,0.01585,-0.01735,0.01001,0.01892,0.01434,0.03515,0.02607,0.01272,0.00058,0.10571,0.07451,-0.01842,-0.01944,0.08128,-0.13247,1.20592,1.0],[0.9314,3.3651,0.57892,0.59845,0.42857,0.43275,8.36354,0.01576,-0.01738,0.00942,0.02001,0.01451,0.03409,0.02248,0.0144,0.00053,0.10044,0.07597,-0.01928,-0.01673,0.07739,-0.13347,1.22886,1.0],[0.93283,3.38507,0.58234,0.60153,0.42158,0.42447,8.28673,0.01567,-0.01739,0.00879,0.02104,0.01474,0.03306,0.01889,0.01612,0.00041,0.09527,0.07779,-0.02015,-0.01402,0.07385,-0.13443,1.25166,1.0],[0.93437,3.40473,0.58568,0.60454,0.41534,0.41611,8.20868,0.01556,-0.01739,0.00814,0.022,0.01503,0.03207,0.01534,0.01786,0.00019,0.09029,0.07994,-0.02102,-0.01128,0.07074,-0.13537,1.27432,1.0],[0.93601,3.42404,0.58893,0.60746,0.41002,0.40787,8.12977,0.01546,-0.01738,0.00747,0.02289,0.0154,0.03112,0.01183,0.01961,-0.00012,0.08555,0.08238,-0.02191,-0.0085,0.06814,-0.13632,1.2968,1.0],[0.93773,3.44299,0.59211,0.61029,0.40572,0.39992,8.05038,0.01534,-0.01736,0.0068,0.0237,0.01585,0.03021,0.00838,0.02132,-0.00054,0.08112,0.08504,-0.0228,-0.00566,0.06612,-0.13728,1.31911,1.0],[0.93952,3.46155,0.5952,0.61303,0.40249,0.39242,7.97085,0.01522,-0.01732,0.00614,0.02443,0.01638,0.02937,0.00502,0.023,-0.00107,0.07704,0.08784,-0.0237,-0.00274,0.06471,-0.13826,1.34122,1.0],[0.94134,3.47969,0.59821,0.61566,0.40035,0.38552,7.89149,0.01511,-0.01727,0.00551,0.02506,0.01699,0.02858,0.00176,0.0246,-0.00173,0.07335,0.09068,-0.0246,0.00028,0.06394,-0.13922,1.36311,1.0],[0.94318,3.49741,0.60115,0.61819,0.39928,0.37934,7.81257,0.01499,-0.0172,0.00491,0.0256,0.01769,0.02784,-0.00136,0.02613,-0.00253,0.07008,0.09346,-0.02552,0.0034,0.06381,-0.14017,1.38477,1.0],[0.94499,3.51469,0.60402,0.62062,0.3992,0.37397,7.73432,0.01488,-0.01713,0.00435,0.02605,0.01848,0.02716,-0.00433,0.02756,-0.00348,0.06726,0.09608,-0.02643,0.00664,0.06429,-0.14105,1.40618,1.0],[0.94675,3.53152,0.60682,0.62293,0.40001,0.36947,7.65692,0.01478,-0.01705,0.00383,0.02639,0.01937,0.02653,-0.00713,0.02889,-0.00457,0.06491,0.09845,-0.02734,0.01001,0.06536,-0.14185,1.42732,1.00001],[0.94844,3.5479,0.60957,0.62514,0.40158,0.36588,7.5805,0.01469,-0.01695,0.00336,0.02664,0.02035,0.02594,-0.00975,0.03011,-0.00583,0.06303,0.10047,-0.02825,0.01351,0.06696,-0.14252,1.44816,1.00001],[0.95003,3.56382,0.61226,0.62723,0.40377,0.36322,7.50517,0.01461,-0.01686,0.00294,0.02679,0.02144,0.02538,-0.01216,0.03122,-0.00724,0.06161,0.10209,-0.02913,0.01715,0.06903,-0.14303,1.4687,1.00001],[0.9515,3.5793,0.61491,0.62923,0.40643,0.36148,7.43096,0.01455,-0.01675,0.00257,0.02684,0.02262,0.02486,-0.01437,0.03222,-0.00882,0.06065,0.10325,-0.02999,0.02091,0.07152,-0.14333,1.48891,1.00001],[0.95283,3.59434,0.61751,0.63112,0.40938,0.36063,7.35791,0.0145,-0.01664,0.00225,0.0268,0.0239,0.02436,-0.01637,0.03312,-0.01055,0.06014,0.10392,-0.03082,0.02479,0.07434,-0.1434,1.50878,1.00002],[0.95403,3.60895,0.62008,0.63293,0.41249,0.36064,7.286,0.01446,-0.01652,0.00196,0.02669,0.02528,0.02387,-0.01816,0.03392,-0.01244,0.06006,0.10409,-0.03162,0.02879,0.07743,-0.14321,1.52828,1.00002],[0.95509,3.62315,0.6226,0.63464,0.41561,0.36144,7.21522,0.01444,-0.0164,0.00172,0.0265,0.02675,0.02339,-0.01974,0.03463,-0.01447,0.06037,0.10378,-0.03236,0.03289,0.08071,-0.14274,1.54742,1.00003],[0.956,3.63696,0.6251,0.63628,0.41864,0.36297,7.14553,0.01443,-0.01628,0.00152,0.02624,0.0283,0.02292,-0.02113,0.03527,-0.01663,0.06106,0.10301,-0.03305,0.03708,0.08412,-0.14199,1.56616,1.00004],[0.95679,3.65039,0.62756,0.63784,0.42147,0.36518,7.07688,0.01444,-0.01616,0.00134,0.02593,0.02994,0.02245,-0.02234,0.03584,-0.01891,0.06208,0.10184,-0.03368,0.04135,0.08758,-0.14094,1.58451,1.00005],[0.95746,3.66346,0.63,0.63935,0.42406,0.36797,7.00923,0.01445,-0.01604,0.0012,0.02559,0.03165,0.02198,-0.02338,0.03634,-0.0213,0.06341,0.10033,-0.03425,0.04568,0.09104,-0.13963,1.60244,1.00007],[0.95804,3.67619,0.6324,0.6408,0.42634,0.37129,6.94255,0.01448,-0.01592,0.00108,0.02522,0.03342,0.02151,-0.02427,0.03681,-0.02376,0.06501,0.09855,-0.03475,0.05006,0.09445,-0.13806,1.61996,1.00009],[0.95854,3.68859,0.63478,0.64222,0.42832,0.37506,6.87679,0.01451,-0.0158,0.00098,0.02483,0.03525,0.02104,-0.02503,0.03723,-0.02629,0.06685,0.09658,-0.03518,0.05446,0.09776,-0.13627,1.63706,1.00011],[0.95898,3.70069,0.63712,0.64361,0.43001,0.37922,6.81196,0.01455,-0.01569,0.0009,0.02445,0.03711,0.02056,-0.02568,0.03763,-0.02886,0.06887,0.0945,-0.03554,0.05887,0.10092,-0.1343,1.65372,1.00014],[0.95938,3.7125,0.63944,0.64498,0.43143,0.38371,6.74804,0.0146,-0.01558,0.00083,0.02407,0.03901,0.02007,-0.02622,0.038,-0.03145,0.07106,0.09239,-0.03583,0.06328,0.1039,-0.1322,1.66995,1.00017],[0.95976,3.72404,0.64173,0.64635,0.43263,0.38846,6.68504,0.01464,-0.01548,0.00077,0.02372,0.04094,0.01959,-0.02667,0.03837,-0.03405,0.07336,0.0903,-0.03606,0.06766,0.10667,-0.13001,1.68574,1.00021],[0.96015,3.73532,0.64399,0.64773,0.43367,0.39342,6.62298,0.01469,-0.01538,0.00073,0.0234,0.04288,0.01911,-0.02703,0.03873,-0.03663,0.07575,0.08829,-0.03622,0.07199,0.10919,-0.12778,1.70109,1.00026],[0.96054,3.74635,0.64623,0.64914,0.43461,0.39855,6.56189,0.01474,-0.01529,0.00069,0.02312,0.04482,0.01862,-0.02731,0.03909,-0.03917,0.0782,0.08639,-0.03631,0.07627,0.11145,-0.12558,1.71601,1.00033],[0.96096,3.75715,0.64844,0.65058,0.43552,0.40381,6.50182,0.01479,-0.01521,0.00066,0.02288,0.04676,0.01814,-0.02752,0.03946,-0.04167,0.08067,0.08465,-0.03635,0.08047,0.11343,-0.12344,1.73049,1.0004],[0.9614,3.76774,0.65062,0.65207,0.43647,0.40914,6.44281,0.01484,-0.01513,0.00063,0.02268,0.04869,0.01765,-0.02765,0.03984,-0.04412,0.08313,0.08307,-0.03634,0.08457,0.1151,-0.12141,1.74455,1.00049],[0.96189,3.77812,0.65279,0.65363,0.43751,0.41453,6.38491,0.01489,-0.01507,0.00061,0.02253,0.05061,0.01717,-0.02772,0.04024,-0.0465,0.08556,0.08165,-0.03627,0.08856,0.11646,-0.11954,1.75818,1.0006],[0.96241,3.78831,0.65494,0.65527,0.43868,0.41993,6.32818,0.01494,-0.015,0.00059,0.02243,0.0525,0.0167,-0.02771,0.04065,-0.04881,0.08793,0.0804,-0.03616,0.09242,0.1175,-0.11785,1.77139,1.00072],[0.96297,3.79831,0.65707,0.65699,0.44004,0.42532,6.27265,0.01499,-0.01495,0.00058,0.02236,0.05437,0.01622,-0.02763,0.04109,-0.05104,0.09023,0.07929,-0.03602,0.09614,0.11821,-0.11637,1.78419,1.00087],[0.96357,3.80816,0.6592,0.65882,0.4416,0.43068,6.21837,0.01504,-0.0149,0.00056,0.02234,0.05622,0.01575,-0.02748,0.04156,-0.05319,0.09243,0.0783,-0.03583,0.09971,0.11859,-0.11513,1.79659,1.00105],[0.96421,3.81785,0.66133,0.66076,0.44338,0.43597,6.16538,0.0151,-0.01486,0.00055,0.02236,0.05803,0.01528,-0.02728,0.04206,-0.05527,0.09453,0.07742,-0.03561,0.10311,0.11865,-0.11413,1.8086,1.00126],[0.96489,3.8274,0.66347,0.66282,0.4454,0.44119,6.11372,0.01515,-0.01482,0.00053,0.0224,0.05982,0.01482,-0.02703,0.04259,-0.05727,0.09651,0.07663,-0.03537,0.10634,0.1184,-0.11337,1.82023,1.0015],[0.9656,3.83683,0.66563,0.66501,0.44764,0.44631,6.0634,0.0152,-0.01478,0.00051,0.02247,0.06157,0.01436,-0.02675,0.04315,-0.05918,0.09836,0.0759,-0.0351,0.10938,0.11785,-0.11285,1.83148,1.00178],[0.96635,3.84615,0.66782,0.66733,0.45009,0.45132,6.01443,0.01526,-0.01475,0.00048,0.02256,0.06329,0.0139,-0.02645,0.04374,-0.06103,0.10006,0.07522,-0.0348,0.11224,0.11704,-0.11257,1.84238,1.0021],[0.96713,3.85539,0.67006,0.66979,0.45273,0.45621,5.96683,0.01531,-0.01471,0.00045,0.02266,0.06498,0.01344,-0.02614,0.04437,-0.0628,0.10163,0.07455,-0.03449,0.1149,0.11597,-0.1125,1.85293,1.00247],[0.96795,3.86457,0.67236,0.67239,0.45553,0.46097,5.92057,0.01536,-0.01468,0.00041,0.02277,0.06663,0.01298,-0.02585,0.04503,-0.06449,0.10303,0.07389,-0.03416,0.11738,0.1147,-0.11262,1.86315,1.00289],[0.9688,3.8737,0.67475,0.67514,0.45847,0.46561,5.87565,0.01542,-0.01464,0.00036,0.02289,0.06824,0.01252,-0.02559,0.04571,-0.06612,0.10428,0.07322,-0.03381,0.11967,0.11324,-0.11291,1.87303,1.00337],[0.96969,3.88281,0.67724,0.67803,0.4615,0.47011,5.83203,0.01547,-0.0146,0.00029,0.02301,0.06981,0.01206,-0.02538,0.04642,-0.06767,0.10536,0.07252,-0.03345,0.12178,0.11164,-0.11334,1.8826,1.00391],[0.97061,3.89193,0.67985,0.68106,0.46459,0.47448,5.78966,0.01552,-0.01456,0.00021,0.02312,0.07134,0.0116,-0.02523,0.04716,-0.06916,0.10628,0.07176,-0.03307,0.12372,0.10993,-0.11388,1.89186,1.00453],[0.97157,3.9011,0.6826,0.68424,0.4677,0.47872,5.74849,0.01557,-0.01451,0.00012,0.02321,0.07283,0.01114,-0.02515,0.04791,-0.07058,0.10702,0.07092,-0.03268,0.1255,0.10815,-0.1145,1.90081,1.00521],[0.97257,3.91035,0.68553,0.68756,0.4708,0.48285,5.70845,0.01562,-0.01445,0.0,0.0233,0.07428,0.01066,-0.02514,0.04868,-0.07193,0.10757,0.06998,-0.03226,0.12714,0.10633,-0.11517,1.90947,1.00598],[0.9736,3.91972,0.68864,0.69102,0.47385,0.48687,5.66945,0.01568,-0.01439,-0.00014,0.02337,0.07568,0.01018,-0.02521,0.04945,-0.07323,0.10795,0.06892,-0.03181,0.12866,0.1045,-0.11585,1.91782,1.00683],[0.97465,3.92925,0.69195,0.69462,0.47682,0.49081,5.6314,0.01574,-0.01432,-0.00031,0.02341,0.07704,0.00969,-0.02534,0.05023,-0.07447,0.10813,0.06771,-0.03132,0.13007,0.10269,-0.1165,1.92587,1.00777],[0.97572,3.93898,0.69549,0.69836,0.4797,0.49468,5.59418,0.0158,-0.01425,-0.00051,0.02342,0.07835,0.00918,-0.02554,0.051,-0.07565,0.10812,0.06634,-0.03079,0.13141,0.10091,-0.11712,1.93363,1.00881],[0.97681,3.94897,0.69927,0.70224,0.48248,0.49852,5.55766,0.01586,-0.01417,-0.00074,0.02341,0.07961,0.00865,-0.02577,0.05176,-0.07679,0.10792,0.06479,-0.03019,0.1327,0.09919,-0.11766,1.94108,1.00995],[0.97791,3.95927,0.7033,0.70627,0.48516,0.50237,5.5217,0.01593,-0.01408,-0.001,0.02336,0.08083,0.0081,-0.02604,0.0525,-0.07787,0.10753,0.06305,-0.02951,0.13398,0.09753,-0.1181,1.94822,1.01118],[0.97901,3.96992,0.70758,0.71043,0.48775,0.50626,5.48614,0.01602,-0.014,-0.00131,0.02328,0.08199,0.00752,-0.02631,0.05322,-0.07891,0.10694,0.06113,-0.02873,0.13528,0.09594,-0.11844,1.95505,1.01253],[0.98011,3.98097,0.71213,0.71474,0.49028,0.51025,5.45082,0.01611,-0.01392,-0.00165,0.02316,0.08309,0.00692,-0.02656,0.05389,-0.0799,0.10618,0.05904,-0.02782,0.13666,0.09442,-0.11866,1.96155,1.01398],[0.98121,3.99248,0.71694,0.71919,0.49279,0.51439,5.41554,0.01621,-0.01383,-0.00202,0.02299,0.08413,0.00629,-0.02678,0.05451,-0.08085,0.10524,0.05682,-0.02676,0.13816,0.09299,-0.11874,1.96773,1.01553],[0.98229,4.0045,0.72202,0.72378,0.49533,0.51876,5.38012,0.01633,-0.01376,-0.00244,0.02279,0.08509,0.00562,-0.02693,0.05507,-0.08176,0.10414,0.05448,-0.02552,0.13982,0.09164,-0.1187,1.97358,1.0172],[0.98337,4.01708,0.72736,0.72853,0.49797,0.5234,5.34436,0.01646,-0.01369,-0.00289,0.02255,0.08598,0.00492,-0.027,0.05556,-0.08262,0.1029,0.05209,-0.02407,0.1417,0.09037,-0.11853,1.9791,1.01897],[0.98444,4.03024,0.73297,0.73342,0.50076,0.5284,5.30803,0.01661,-0.01364,-0.00336,0.02227,0.08678,0.00419,-0.02697,0.05595,-0.08342,0.10152,0.04971,-0.02239,0.14386,0.08919,-0.11825,1.9843,1.02086],[0.98552,4.04405,0.73884,0.73848,0.50376,0.53381,5.27092,0.01677,-0.0136,-0.00387,0.02195,0.08748,0.00342,-0.02682,0.05624,-0.08416,0.10004,0.04739,-0.02044,0.14634,0.0881,-0.11786,1.98919,1.02284],[0.98662,4.05852,0.74499,0.74369,0.50702,0.53969,5.23281,0.01695,-0.01357,-0.00439,0.02159,0.08806,0.00262,-0.02653,0.05641,-0.08483,0.09847,0.0452,-0.01821,0.1492,0.0871,-0.11738,1.99379,1.02492],[0.98775,4.07368,0.75143,0.74908,0.51058,0.54608,5.19347,0.01715,-0.01357,-0.00493,0.02119,0.0885,0.0018,-0.02609,0.05645,-0.08541,0.09684,0.04321,-0.01567,0.15246,0.0862,-0.11682,1.99812,1.0271],[0.98894,4.08957,0.75816,0.75465,0.51445,0.55299,5.15268,0.01736,-0.01359,-0.00547,0.02075,0.0888,0.00095,-0.0255,0.05633,-0.08588,0.09516,0.04149,-0.01282,0.15617,0.08541,-0.11621,2.00223,1.02936],[0.99021,4.10619,0.7652,0.76043,0.51859,0.56042,5.1102,0.01758,-0.01363,-0.00601,0.02027,0.08893,9e-05,-0.02473,0.05605,-0.08623,0.09345,0.0401,-0.00964,0.16033,0.08474,-0.11554,2.00615,1.0317],[0.9916,4.12356,0.77257,0.76642,0.52296,0.56832,5.06583,0.01782,-0.0137,-0.00653,0.01976,0.08886,-0.00078,-0.0238,0.05559,-0.08642,0.09173,0.03908,-0.00616,0.16496,0.08418,-0.11484,2.00993,1.03411],[0.99314,4.14168,0.7803,0.77266,0.52744,0.57663,5.01934,0.01807,-0.01379,-0.00703,0.01922,0.0886,-0.00166,-0.0227,0.05495,-0.08644,0.09,0.03847,-0.00238,0.17002,0.08375,-0.11411,2.01364,1.03658],[0.99487,4.16055,0.78842,0.77918,0.53189,0.58521,4.97056,0.01833,-0.0139,-0.0075,0.01864,0.0881,-0.00252,-0.02144,0.05412,-0.08625,0.08828,0.0383,0.00166,0.17548,0.08344,-0.11334,2.01733,1.03909],[0.99682,4.18015,0.79694,0.786,0.53613,0.59392,4.91928,0.0186,-0.01403,-0.00793,0.01804,0.08737,-0.00337,-0.02003,0.0531,-0.08583,0.08655,0.03857,0.00591,0.18127,0.08326,-0.11253,2.02108,1.04163],[0.99903,4.20047,0.8059,0.79318,0.53993,0.60255,4.86536,0.01887,-0.01418,-0.00831,0.0174,0.08638,-0.00419,-0.01848,0.05189,-0.08516,0.08481,0.03927,0.01033,0.18731,0.0832,-0.11168,2.02497,1.0442],[1.00153,4.22148,0.8153,0.80075,0.54304,0.61087,4.80864,0.01915,-0.01435,-0.00863,0.01673,0.08512,-0.00498,-0.0168,0.0505,-0.08422,0.08304,0.04038,0.01483,0.19349,0.08326,-0.11076,2.02908,1.04676],[1.00436,4.24316,0.82517,0.80874,0.54517,0.6186,4.74902,0.01943,-0.01453,-0.0089,0.01604,0.08359,-0.00572,-0.01502,0.04894,-0.08297,0.08124,0.04186,0.01936,0.19967,0.08342,-0.10975,2.03348,1.04929],[1.00753,4.26546,0.83549,0.81721,0.54605,0.62547,4.68641,0.0197,-0.01472,-0.0091,0.01532,0.08179,-0.0064,-0.01316,0.04722,-0.08143,0.07937,0.04366,0.02381,0.20571,0.08367,-0.10864,2.03825,1.05179],[1.01107,4.28834,0.84626,0.8262,0.54538,0.63115,4.62075,0.01998,-0.01491,-0.00923,0.01459,0.07973,-0.00702,-0.01124,0.04537,-0.07956,0.0774,0.0457,0.0281,0.21146,0.08401,-0.10738,2.04347,1.05421],[1.01499,4.31174,0.85746,0.83573,0.54292,0.63534,4.55202,0.02024,-0.0151,-0.0093,0.01385,0.0774,-0.00757,-0.00931,0.04342,-0.07739,0.07532,0.04792,0.03214,0.21675,0.0844,-0.10596,2.04922,1.05653],[1.01928,4.3356,0.86907,0.84583,0.53843,0.63775,4.48023,0.0205,-0.0153,-0.0093,0.01309,0.07484,-0.00804,-0.00738,0.04138,-0.07492,0.07309,0.05023,0.03584,0.22142,0.08482,-0.10435,2.05556,1.05873],[1.02395,4.35987,0.88102,0.85653,0.53173,0.6381,4.40543,0.02075,-0.01548,-0.00923,0.01234,0.07206,-0.00843,-0.0055,0.03928,-0.07217,0.07069,0.05253,0.03911,0.2253,0.08527,-0.10251,2.06255,1.06075],[1.02899,4.38446,0.89329,0.86783,0.52269,0.63615,4.32769,0.02098,-0.01566,-0.00911,0.01159,0.06909,-0.00875,-0.00369,0.03716,-0.06916,0.06809,0.05473,0.04189,0.22825,0.0857,-0.10044,2.07026,1.06255],[1.03436,4.40931,0.90581,0.87973,0.51124,0.6317,4.24713,0.0212,-0.01582,-0.00892,0.01085,0.06597,-0.00898,-0.00199,0.03505,-0.06593,0.06528,0.05672,0.0441,0.23015,0.08611,-0.0981,2.07874,1.06409],[1.04007,4.43432,0.91852,0.89219,0.4974,0.6246,4.16387,0.02139,-0.01596,-0.00869,0.01012,0.06274,-0.00913,-0.00044,0.03298,-0.06252,0.06224,0.05842,0.04571,0.23089,0.08648,-0.09549,2.08804,1.06531],[1.04607,4.45942,0.93137,0.9052,0.48123,0.61476,4.0781,0.02157,-0.01609,-0.00842,0.00942,0.05944,-0.00922,0.00095,0.03097,-0.05899,0.05897,0.05971,0.04668,0.23038,0.08678,-0.09258,2.09822,1.06615],[1.05233,4.48452,0.94429,0.91869,0.46288,0.60217,3.99,0.02173,-0.0162,-0.00811,0.00875,0.05613,-0.00923,0.00213,0.02905,-0.05537,0.05545,0.06051,0.04699,0.22859,0.08699,-0.08939,2.10931,1.06655],[1.05884,4.50952,0.95723,0.9326,0.44253,0.58687,3.89981,0.02187,-0.01628,-0.00778,0.00812,0.05284,-0.00919,0.0031,0.02724,-0.05173,0.0517,0.06074,0.04665,0.22549,0.08712,-0.08589,2.12136,1.06642],[1.06554,4.53433,0.97014,0.94685,0.42044,0.56895,3.80777,0.02199,-0.01634,-0.00743,0.00751,0.04963,-0.0091,0.00383,0.02557,-0.04811,0.04772,0.06031,0.04569,0.22111,0.08713,-0.08211,2.13441,1.0657],[1.07242,4.55886,0.98297,0.96135,0.39691,0.5486,3.71418,0.02209,-0.01638,-0.00708,0.00695,0.04653,-0.00897,0.00431,0.02405,-0.04457,0.04354,0.05916,0.04414,0.21549,0.08703,-0.07805,2.1485,1.06431],[1.07945,4.58302,0.99568,0.97599,0.37225,0.52601,3.61935,0.02216,-0.0164,-0.00672,0.00643,0.0436,-0.00881,0.00454,0.0227,-0.04115,0.03917,0.05726,0.04204,0.20871,0.08681,-0.07372,2.16368,1.06215],[1.08658,4.60671,1.00824,0.99068,0.3468,0.50147,3.52362,0.02222,-0.01639,-0.00637,0.00596,0.04086,-0.00864,0.00452,0.02153,-0.03789,0.03464,0.05458,0.03947,0.20087,0.08646,-0.06914,2.17999,1.05915],[1.0938,4.62983,1.0206,1.00528,0.3209,0.47527,3.42739,0.02226,-0.01636,-0.00605,0.00552,0.03835,-0.00846,0.00426,0.02053,-0.03484,0.02998,0.05111,0.0365,0.19209,0.08599,-0.06435,2.19747,1.05522],[1.10107,4.65231,1.03274,1.0197,0.29489,0.44776,3.33109,0.02228,-0.01631,-0.00574,0.00512,0.0361,-0.00829,0.00376,0.01972,-0.03201,0.02522,0.04688,0.0332,0.18253,0.08541,-0.05936,2.21618,1.05027],[1.10835,4.67404,1.04463,1.03382,0.2691,0.41929,3.23517,0.02228,-0.01624,-0.00547,0.00477,0.03411,-0.00812,0.00306,0.0191,-0.02943,0.02041,0.04191,0.02966,0.17234,0.08471,-0.05421,2.23615,1.04424],[1.11562,4.69495,1.05622,1.04753,0.24382,0.39023,3.14013,0.02227,-0.01616,-0.00523,0.00445,0.03241,-0.00798,0.00217,0.01864,-0.02711,0.01558,0.03628,0.02595,0.16168,0.0839,-0.04895,2.25744,1.03705],[1.12284,4.71496,1.06748,1.06072,0.21932,0.36094,3.0465,0.02225,-0.01606,-0.00502,0.00416,0.03098,-0.00786,0.00112,0.01835,-0.02505,0.01077,0.03006,0.02216,0.15072,0.08301,-0.04361,2.28006,1.02865],[1.12998,4.734,1.07837,1.07332,0.19583,0.33178,2.95484,0.02222,-0.01595,-0.00485,0.0039,0.02983,-0.00777,-5e-05,0.01822,-0.02326,0.00602,0.02336,0.01836,0.13962,0.08204,-0.03823,2.30405,1.01897],[1.13699,4.752,1.08885,1.08524,0.17356,0.3031,2.86569,0.02218,-0.01583,-0.00472,0.00367,0.02894,-0.00771,-0.00133,0.01822,-0.02173,0.00138,0.01628,0.01462,0.12856,0.08101,-0.03288,2.32941,1.00799],[1.14383,4.7689,1.09886,1.09641,0.15264,0.27521,2.77963,0.02213,-0.01571,-0.00463,0.00346,0.0283,-0.00768,-0.00267,0.01834,-0.02044,-0.00313,0.00896,0.01099,0.11767,0.07994,-0.0276,2.35614,0.99568],[1.15047,4.78466,1.10837,1.1068,0.13321,0.24839,2.69717,0.02207,-0.01558,-0.00458,0.00328,0.02787,-0.00769,-0.00404,0.01857,-0.01938,-0.00746,0.00151,0.00752,0.1071,0.07884,-0.02244,2.38419,0.98203],[1.15686,4.79926,1.11733,1.11636,0.11533,0.2229,2.61883,0.02201,-0.01544,-0.00455,0.00312,0.02764,-0.00772,-0.00541,0.01888,-0.01852,-0.01158,-0.00593,0.00426,0.09696,0.07774,-0.01744,2.41351,0.96705],[1.16298,4.81266,1.1257,1.12508,0.09905,0.19893,2.54505,0.02195,-0.01531,-0.00455,0.00297,0.02758,-0.00778,-0.00677,0.01926,-0.01785,-0.01547,-0.01326,0.00124,0.08735,0.07665,-0.01265,2.444,0.95076],[1.16878,4.82487,1.13345,1.13295,0.08436,0.17665,2.4762,0.02189,-0.01519,-0.00458,0.00284,0.02765,-0.00786,-0.00807,0.01968,-0.01734,-0.01909,-0.02034,-0.00153,0.07837,0.07559,-0.00812,2.47552,0.93322],[1.17425,4.8359,1.14056,1.13999,0.07125,0.15616,2.41257,0.02183,-0.01507,-0.00463,0.00272,0.02783,-0.00796,-0.00931,0.02014,-0.01696,-0.02245,-0.0271,-0.00404,0.07006,0.07458,-0.00388,2.50789,0.91449],[1.17936,4.84577,1.14701,1.14623,0.05966,0.13754,2.35437,0.02177,-0.01495,-0.00469,0.00262,0.02809,-0.00808,-0.01047,0.0206,-0.0167,-0.02551,-0.03344,-0.00628,0.06246,0.07362,5e-05,2.54092,0.89465],[1.18409,4.85452,1.1528,1.15169,0.04953,0.1208,2.30167,0.02172,-0.01485,-0.00476,0.00253,0.0284,-0.0082,-0.01153,0.02106,-0.01652,-0.02828,-0.03931,-0.00826,0.05561,0.07273,0.00365,2.57436,0.87382],[1.18844,4.86221,1.15795,1.15643,0.04075,0.10592,2.25448,0.02167,-0.01475,-0.00484,0.00245,0.02875,-0.00832,-0.01249,0.02151,-0.01643,-0.03076,-0.04465,-0.00998,0.04949,0.07191,0.0069,2.60794,0.85212],[1.1924,4.86888,1.16246,1.1605,0.03323,0.09286,2.21269,0.02162,-0.01466,-0.00492,0.00238,0.02911,-0.00844,-0.01335,0.02194,-0.01638,-0.03295,-0.04946,-0.01146,0.04409,0.07117,0.00981,2.64136,0.82972],[1.19598,4.87463,1.16638,1.16395,0.02686,0.08151,2.17609,0.02158,-0.01458,-0.005,0.00233,0.02947,-0.00856,-0.01411,0.02234,-0.01638,-0.03486,-0.05372,-0.01273,0.0394,0.07052,0.01238,2.67432,0.80677],[1.1992,4.87951,1.16974,1.16685,0.02152,0.07178,2.14443,0.02154,-0.01451,-0.00508,0.00228,0.02981,-0.00867,-0.01476,0.0227,-0.0164,-0.03652,-0.05744,-0.01379,0.03535,0.06994,0.01461,2.70651,0.78348],[1.20324,4.88546,1.17385,1.17028,0.01522,0.05977,2.10456,0.02149,-0.01443,-0.00519,0.00221,0.03032,-0.00884,-0.01559,0.0232,-0.0165,-0.03859,-0.06217,-0.01504,0.03032,0.0692,0.01746,2.75427,0.76416],[1.20809,4.89192,1.17834,1.17392,0.00856,0.04661,2.06018,0.02143,-0.01433,-0.00533,0.00215,0.03095,-0.00904,-0.01649,0.02378,-0.01665,-0.04089,-0.06745,-0.01637,0.02479,0.06836,0.02066,2.83137,0.74642],[1.21245,4.89679,1.18173,1.17662,0.00364,0.03662,2.0261,0.02139,-0.01425,-0.00545,0.00209,0.03147,-0.00921,-0.01719,0.02425,-0.0168,-0.04265,-0.07152,-0.01735,0.02057,0.06771,0.02312,2.92019,0.71967],[1.2156,4.89942,1.18356,1.17805,0.00103,0.0312,2.00746,0.02136,-0.01421,-0.00552,0.00207,0.03176,-0.0093,-0.01756,0.02452,-0.01689,-0.04361,-0.07374,-0.01787,0.01827,0.06736,0.02448,2.98621,0.67548],[1.21712,4.9,1.18396,1.17837,0.00046,0.03,2.00329,0.02136,-0.0142,-0.00553,0.00206,0.03183,-0.00933,-0.01765,0.02458,-0.01691,-0.04382,-0.07423,-0.01799,0.01776,0.06728,0.02478,3.0,0.61886],[1.21797,4.9,1.18396,1.17837,0.00046,0.03,2.00329,0.02136,-0.0142,-0.00553,0.00206,0.03183,-0.00933,-0.01765,0.02458,-0.01691,-0.04382,-0.07423,-0.01799,0.01776,0.06728,0.02478,3.0,0.55745],[1.21866,4.9,1.18396,1.17837,0.00046,0.03,2.00329,0.02136,-0.0142,-0.00553,0.00206,0.03183,-0.00933,-0.01765,0.02458,-0.01691,-0.04382,-0.07423,-0.01799,0.01776,0.06728,0.02478,3.0,0.49109],[1.21877,4.9,1.18396,1.17837,0.00046,0.03,2.00329,0.02136,-0.0142,-0.00553,0.00206,0.03183,-0.00933,-0.01765,0.02458,-0.01691,-0.04382,-0.07423,-0.01799,0.01776,0.06728,0.02478,3.0,0.47903],[1.21877,4.9,1.18396,1.17837,0.00046,0.03,2.00329,0.02136,-0.0142,-0.00553,0.00206,0.03183,-0.00933,-0.01765,0.02458,-0.01691,-0.04382,-0.07423,-0.01799,0.01776,0.06728,0.02478,3.0,0.47903],[1.21877,4.9,1.18396,1.17837,0.00046,0.03,2.00329,0.02136,-0.0142,-0.00553,0.00206,0.03183,-0.00933,-0.01765,0.02458,-0.01691,-0.04382,-0.07423,-0.01799,0.01776,0.06728,0.02478,3.0,0.47903],[1.21877,4.9,1.18396,1.17837,0.00046,0.03,2.00329,0.02136,-0.0142,-0.00553,0.00206,0.03183,-0.00933,-0.01765,0.02458,-0.01691,-0.04382,-0.07423,-0.01799,0.01776,0.06728,0.02478,3.0,0.47903],[0.33203,1.9908,0.21225,0.41744,-0.10445,0.49625,2.05165,-0.02491,0.07795,0.0741,0.26573,0.20783,-0.04398,-0.15343,-0.2118,-0.15686,0.57813,0.19123,-0.06123,0.27424,0.13006,-0.12527,0.04617,1.0],[0.33319,1.99073,0.21255,0.40866,-0.10579,0.49859,2.06565,-0.02527,0.07737,0.07462,0.26411,0.20835,-0.04519,-0.15423,-0.21206,-0.15759,0.57451,0.18347,-0.05988,0.27629,0.1343,-0.12432,0.04797,1.0],[0.33642,1.99054,0.21344,0.38903,-0.1095,0.50387,2.10446,-0.02617,0.07611,0.07608,0.26057,0.20966,-0.04857,-0.15648,-0.21265,-0.15961,0.5646,0.16593,-0.05609,0.28191,0.14509,-0.12213,0.05047,1.0],[0.34134,1.99029,0.21487,0.36545,-0.11512,0.51018,2.16368,-0.02742,0.07464,0.07833,0.25653,0.21146,-0.0538,-0.15995,-0.21334,-0.16273,0.5497,0.14465,-0.05025,0.29036,0.16,-0.11943,0.05328,1.0],[0.34765,1.99003,0.2168,0.34181,-0.12227,0.51631,2.23945,-0.02883,0.07326,0.08121,0.25281,0.21354,-0.06055,-0.16442,-0.21397,-0.16675,0.53088,0.12319,-0.04271,0.301,0.1772,-0.11669,0.05636,1.0],[0.35509,1.98977,0.21918,0.32016,-0.13061,0.52154,2.32836,-0.03029,0.07208,0.08462,0.24978,0.21572,-0.06855,-0.1697,-0.21444,-0.17151,0.50906,0.10346,-0.03378,0.31327,0.19529,-0.11418,0.05965,1.0],[0.36342,1.98955,0.22198,0.30142,-0.13986,0.52554,2.42742,-0.03168,0.07117,0.08843,0.24754,0.2179,-0.07754,-0.17563,-0.21465,-0.17685,0.48502,0.08638,-0.02376,0.32666,0.21329,-0.11205,0.06323,1.0],[0.37246,1.98939,0.22518,0.28585,-0.14978,0.52817,2.53403,-0.03293,0.07049,0.09255,0.24605,0.21998,-0.0873,-0.18204,-0.21457,-0.18263,0.45941,0.07224,-0.01288,0.34076,0.23047,-0.11033,0.06724,1.0],[0.38203,1.9893,0.22873,0.27333,-0.16017,0.52948,2.64597,-0.03401,0.07,0.09689,0.24517,0.22191,-0.09764,-0.18881,-0.21418,-0.18875,0.43277,0.06096,-0.00138,0.35521,0.24639,-0.10904,0.07161,1.0],[0.392,1.9893,0.23261,0.2636,-0.17084,0.52955,2.76125,-0.03487,0.06965,0.10137,0.24475,0.22365,-0.10838,-0.19582,-0.21348,-0.19508,0.40556,0.0523,0.01054,0.36972,0.26076,-0.10814,0.07629,1.0],[0.40226,1.9894,0.23679,0.25629,-0.18166,0.52853,2.87826,-0.0355,0.0694,0.10592,0.24466,0.22518,-0.11935,-0.20295,-0.21248,-0.20153,0.37815,0.04592,0.02271,0.38403,0.27343,-0.10757,0.08123,1.0],[0.41271,1.9896,0.24125,0.25103,-0.19251,0.52659,2.99559,-0.03589,0.0692,0.11049,0.24477,0.22648,-0.13044,-0.21013,-0.2112,-0.20804,0.35083,0.04145,0.03498,0.39794,0.28437,-0.10729,0.08646,1.0],[0.42327,1.98991,0.24597,0.24749,-0.20329,0.52388,3.11205,-0.03606,0.06903,0.11502,0.24501,0.22757,-0.14151,-0.21727,-0.20966,-0.21452,0.32386,0.03856,0.04722,0.4113,0.29362,-0.10724,0.0921,1.0],[0.43387,1.99032,0.25091,0.24536,-0.21391,0.52053,3.22668,-0.03601,0.06887,0.11947,0.2453,0.22843,-0.15248,-0.2243,-0.2079,-0.22091,0.29743,0.03696,0.05931,0.42399,0.30125,-0.10737,0.09813,1.0],[0.44419,1.99072,0.25678,0.24079,-0.225,0.51088,3.33761,-0.03483,0.0693,0.1246,0.23639,0.22763,-0.16228,-0.22947,-0.20429,-0.2289,0.27119,0.02925,0.07041,0.43607,0.30778,-0.10283,0.10451,1.0],[0.45372,1.99089,0.26477,0.22964,-0.23769,0.48806,3.44228,-0.03108,0.07093,0.13181,0.2087,0.22297,-0.16911,-0.22963,-0.19651,-0.24155,0.2444,0.00711,0.07902,0.44778,0.31391,-0.08777,0.1112,1.0],[0.46257,1.99088,0.27448,0.21605,-0.25162,0.45885,3.54066,-0.02551,0.07295,0.14079,0.17472,0.21561,-0.17327,-0.22542,-0.18613,-0.25817,0.21738,-0.02109,0.08539,0.45899,0.31948,-0.06775,0.11824,1.0],[0.47087,1.99076,0.28551,0.2025,-0.26644,0.42791,3.63286,-0.01878,0.07487,0.15117,0.14217,0.20649,-0.17514,-0.21751,-0.17442,-0.27801,0.19045,-0.05011,0.0898,0.46961,0.32436,-0.04657,0.12572,1.0],[0.47872,1.99057,0.29754,0.19029,-0.28185,0.39805,3.719,-0.01139,0.07642,0.16264,0.11488,0.19633,-0.17503,-0.20653,-0.16232,-0.3004,0.16385,-0.07705,0.09248,0.47956,0.32849,-0.0265,0.13364,1.0],[0.4862,1.99036,0.31028,0.17998,-0.29761,0.37078,3.79925,-0.00376,0.07755,0.17493,0.09411,0.18567,-0.17325,-0.19303,-0.15048,-0.32475,0.13777,-0.10051,0.09369,0.48879,0.33186,-0.00875,0.14198,1.0],[0.49341,1.99014,0.3235,0.17173,-0.31352,0.34676,3.87384,0.00382,0.07826,0.18779,0.07961,0.17489,-0.17006,-0.17752,-0.13932,-0.35053,0.11236,-0.12004,0.09361,0.49728,0.33447,0.00617,0.15071,1.0],[0.5004,1.98995,0.337,0.16546,-0.32939,0.32608,3.94298,0.01111,0.07863,0.20101,0.0704,0.16427,-0.16573,-0.16045,-0.1291,-0.37727,0.08775,-0.13568,0.09246,0.505,0.33638,0.0182,0.1599,1.0],[0.50724,1.98981,0.35062,0.16096,-0.3451,0.30854,4.00691,0.01798,0.07872,0.21439,0.06524,0.15399,-0.16048,-0.14222,-0.11992,-0.40457,0.06403,-0.14777,0.09041,0.51197,0.33763,0.02755,0.16962,1.0],[0.51397,1.98973,0.36423,0.15801,-0.36053,0.29376,4.06591,0.02433,0.07863,0.22778,0.06293,0.1442,-0.15449,-0.12318,-0.11181,-0.43207,0.04124,-0.15676,0.08761,0.5182,0.33828,0.03454,0.17988,1.0],[0.52062,1.98972,0.37772,0.15636,-0.37558,0.28128,4.12023,0.03011,0.07842,0.24103,0.06245,0.13496,-0.14796,-0.10365,-0.10471,-0.45947,0.01945,-0.16316,0.08422,0.52371,0.3384,0.03955,0.19063,1.0],[0.52723,1.98979,0.391,0.15578,-0.3902,0.27068,4.17014,0.0353,0.07813,0.25403,0.06303,0.12631,-0.14103,-0.08389,-0.09853,-0.4865,-0.00134,-0.16742,0.08037,0.52852,0.33805,0.04297,0.20186,1.0],[0.53383,1.98996,0.40401,0.15607,-0.40433,0.26153,4.21591,0.03993,0.07782,0.26668,0.06411,0.11827,-0.13386,-0.06415,-0.09316,-0.51295,-0.02111,-0.16997,0.07616,0.53268,0.33731,0.04514,0.21364,1.0],[0.54043,1.99021,0.41671,0.15705,-0.41792,0.25349,4.25781,0.04401,0.07749,0.2789,0.06534,0.11083,-0.12656,-0.04461,-0.08848,-0.53863,-0.03986,-0.17117,0.07171,0.53622,0.33622,0.04637,0.22608,1.0],[0.54704,1.99055,0.42906,0.15859,-0.43095,0.24626,4.29609,0.04759,0.07716,0.29063,0.06651,0.10397,-0.11923,-0.02545,-0.08437,-0.5634,-0.05761,-0.17133,0.06711,0.53919,0.33484,0.04691,0.23914,1.0],[0.55375,1.99098,0.44126,0.16118,-0.44316,0.24084,4.3302,0.0506,0.0766,0.30168,0.06734,0.09769,-0.11202,-0.0069,-0.08053,-0.58686,-0.0742,-0.17125,0.06249,0.54167,0.33334,0.04683,0.25274,1.0],[0.5624,1.99127,0.46023,0.18095,-0.44683,0.26977,4.33523,0.0495,0.0694,0.30773,0.06306,0.09276,-0.10652,0.0081,-0.07194,-0.59963,-0.08433,-0.18623,0.06032,0.54516,0.3353,0.04328,0.26682,1.0],[0.57344,1.99134,0.48757,0.21483,-0.43998,0.32901,4.30437,0.04391,0.05715,0.30746,0.05487,0.08921,-0.10324,0.01863,-0.05834,-0.59887,-0.0867,-0.21394,0.06136,0.55007,0.34106,0.03673,0.28145,1.0],[0.58633,1.99126,0.52129,0.25366,-0.42456,0.40034,4.24381,0.03528,0.04392,0.30179,0.04579,0.08671,-0.10192,0.02522,-0.04195,-0.58655,-0.08276,-0.24608,0.06514,0.55608,0.34918,0.02895,0.29679,1.0],[0.60061,1.99108,0.55967,0.29229,-0.40231,0.47232,4.15907,0.02482,0.03197,0.29157,0.03754,0.08497,-0.10228,0.02838,-0.02445,-0.56449,-0.07374,-0.27783,0.07124,0.56286,0.35857,0.02104,0.31274,1.0],[0.6159,1.99084,0.60131,0.32808,-0.37468,0.53835,4.05498,0.01345,0.02228,0.27755,0.03089,0.08378,-0.1041,0.02857,-0.00703,-0.53431,-0.0607,-0.30664,0.07927,0.57017,0.36842,0.01364,0.32915,1.0],[0.63187,1.99057,0.645,0.35985,-0.34292,0.59515,3.93577,0.0019,0.01507,0.26042,0.02602,0.08298,-0.10715,0.02622,0.00951,-0.49752,-0.04454,-0.33138,0.08886,0.57779,0.37815,0.00709,0.34589,1.0],[0.64824,1.99031,0.68974,0.38732,-0.30812,0.64156,3.80518,-0.00931,0.01011,0.24081,0.02278,0.08245,-0.11124,0.02173,0.02468,-0.45544,-0.026,-0.35174,0.09971,0.58553,0.38734,0.00151,0.36299,1.0],[0.6648,1.99006,0.73474,0.41066,-0.27117,0.67779,3.6664,-0.0198,0.00696,0.21929,0.02087,0.08209,-0.11618,0.01545,0.03823,-0.40929,-0.00572,-0.36794,0.11153,0.59324,0.39575,-0.00312,0.3807,1.0],[0.68135,1.98985,0.77933,0.43029,-0.23283,0.70479,3.52219,-0.02933,0.00514,0.19633,0.01994,0.08183,-0.12182,0.0077,0.05006,-0.3601,0.01576,-0.3804,0.12407,0.60079,0.40321,-0.00687,0.39882,1.0],[0.69774,1.98968,0.823,0.44671,-0.19377,0.72385,3.37496,-0.03775,0.00424,0.17238,0.01969,0.08162,-0.12799,-0.00123,0.06023,-0.30884,0.038,-0.38966,0.1371,0.60807,0.40965,-0.00986,0.41715,1.0],[0.71385,1.98958,0.86536,0.46042,-0.15449,0.73637,3.2267,-0.045,0.0039,0.14783,0.01985,0.08142,-0.13459,-0.01107,0.06885,-0.25633,0.06063,-0.39626,0.15042,0.61502,0.41507,-0.01223,0.43547,1.0],[0.72961,1.98955,0.90609,0.4719,-0.11544,0.74369,3.0791,-0.05108,0.00387,0.12301,0.02024,0.0812,-0.14147,-0.02159,0.07608,-0.20327,0.08335,-0.40069,0.16388,0.62157,0.41948,-0.0141,0.45381,1.0],[0.74492,1.98958,0.94497,0.48157,-0.07698,0.74699,2.93359,-0.05604,0.00396,0.09821,0.02073,0.08095,-0.14856,-0.0326,0.08211,-0.1503,0.10591,-0.4034,0.17731,0.62769,0.42295,-0.01557,0.47243,1.0],[0.75975,1.98969,0.98187,0.48978,-0.0394,0.7473,2.79134,-0.05994,0.00407,0.07367,0.02123,0.08065,-0.15574,-0.0439,0.08714,-0.09794,0.12813,-0.40478,0.1906,0.63333,0.42556,-0.01675,0.49113,1.0],[0.77405,1.98987,1.01669,0.49682,-0.00291,0.74545,2.65324,-0.06288,0.00415,0.04961,0.02171,0.0803,-0.16296,-0.05534,0.09136,-0.04662,0.14983,-0.40512,0.20364,0.63849,0.42739,-0.01771,0.50964,1.0],[0.78781,1.99013,1.04938,0.50294,0.03231,0.74209,2.5201,-0.06498,0.00416,0.02619,0.02213,0.0799,-0.17013,-0.06679,0.09492,0.00327,0.1709,-0.40469,0.21633,0.64316,0.42853,-0.01851,0.52773,1.0],[0.80108,1.99045,1.08013,0.51569,0.06635,0.73528,2.39265,-0.06613,0.00431,0.00387,0.02255,0.07921,-0.17745,-0.07805,0.09679,0.05099,0.19094,-0.40248,0.22872,0.64823,0.42535,-0.02017,0.54539,1.0],[0.81429,1.99067,1.11044,0.5861,0.10109,0.70773,2.27306,-0.06483,0.00599,-0.01459,0.02323,0.07641,-0.18691,-0.08842,0.08778,0.09253,0.20726,-0.39038,0.24167,0.66115,0.38858,-0.02967,0.56295,1.0],[0.82745,1.99081,1.14034,0.6919,0.13648,0.66631,2.16173,-0.06139,0.00849,-0.02893,0.02405,0.07175,-0.19862,-0.09778,0.06999,0.12746,0.2198,-0.37196,0.25518,0.68206,0.32294,-0.04442,0.58019,1.0],[0.84046,1.99088,1.16952,0.80809,0.17206,0.61993,2.05844,-0.05647,0.01105,-0.03961,0.02486,0.06588,-0.21213,-0.10617,0.04741,0.1564,0.22914,-0.35141,0.26906,0.70919,0.23942,-0.06103,0.59689,1.0],[0.85323,1.99091,1.19776,0.92085,0.20743,0.57408,1.96295,-0.05061,0.01325,-0.04707,0.02559,0.05927,-0.22705,-0.11365,0.02299,0.17991,0.23579,-0.33117,0.28311,0.74101,0.14638,-0.0774,0.6128,1.0],[0.8657,1.99092,1.22489,1.02324,0.24226,0.53189,1.87499,-0.04425,0.01493,-0.05168,0.02619,0.05229,-0.24304,-0.12029,-0.00115,0.19855,0.24019,-0.3125,0.29717,0.77617,0.05003,-0.09234,0.62794,1.0],[0.87783,1.99094,1.25077,1.11248,0.27629,0.49486,1.79426,-0.03773,0.01609,-0.05383,0.02668,0.0452,-0.25978,-0.12614,-0.02363,0.21283,0.24272,-0.29597,0.3111,0.81351,-0.04517,-0.10529,0.64266,1.0],[0.88958,1.99097,1.27534,1.18815,0.30934,0.46342,1.7204,-0.03129,0.01678,-0.05384,0.02708,0.0382,-0.27701,-0.13125,-0.04358,0.22324,0.2437,-0.28171,0.32479,0.85208,-0.13613,-0.11608,0.6568,1.0],[0.90092,1.99103,1.29853,1.25106,0.34123,0.43738,1.65308,-0.02512,0.0171,-0.05204,0.02739,0.03141,-0.29449,-0.13567,-0.06058,0.23024,0.24342,-0.26964,0.33814,0.89103,-0.22084,-0.12481,0.67021,1.0],[0.91184,1.99111,1.32034,1.30265,0.37185,0.4162,1.59195,-0.01934,0.01716,-0.0487,0.02765,0.02493,-0.31201,-0.13948,-0.0745,0.23424,0.2421,-0.25951,0.35107,0.92968,-0.29812,-0.13167,0.68271,1.0],[0.92234,1.99124,1.34078,1.34453,0.40112,0.39917,1.53662,-0.01402,0.01705,-0.04409,0.02787,0.0188,-0.32941,-0.14271,-0.08545,0.23565,0.23997,-0.25106,0.36351,0.96747,-0.36742,-0.13696,0.69432,1.0],[0.93242,1.99141,1.35987,1.37829,0.42899,0.38556,1.48676,-0.00921,0.01683,-0.03843,0.02807,0.01306,-0.34652,-0.14542,-0.09365,0.23481,0.23718,-0.24402,0.37542,1.00397,-0.42865,-0.14094,0.70537,1.0],[0.94208,1.99162,1.37764,1.40539,0.45542,0.37467,1.44199,-0.00491,0.01657,-0.03194,0.02826,0.00772,-0.36322,-0.14766,-0.09941,0.23207,0.23389,-0.23811,0.38676,1.03883,-0.48202,-0.1439,0.71579,1.0],[0.95133,1.99188,1.39416,1.42711,0.4804,0.36589,1.40197,-0.00112,0.01628,-0.02481,0.02843,0.00278,-0.37942,-0.14947,-0.10308,0.22773,0.23023,-0.23313,0.3975,1.07179,-0.52801,-0.14606,0.72552,1.0],[0.96019,1.99219,1.40947,1.44452,0.50394,0.35871,1.36635,0.0022,0.016,-0.0172,0.02861,-0.00178,-0.39503,-0.1509,-0.10504,0.22206,0.22629,-0.22888,0.40762,1.10266,-0.56717,-0.14763,0.7345,1.0],[0.96866,1.99254,1.42365,1.45852,0.52605,0.35269,1.3348,0.00509,0.01574,-0.00926,0.02879,-0.00596,-0.40998,-0.15199,-0.1056,0.21531,0.22216,-0.2252,0.41713,1.13134,-0.60018,-0.14877,0.74275,1.0],[0.97636,1.99284,1.43451,1.45983,0.5455,0.34656,1.32151,0.00718,0.01573,-0.00161,0.02769,-0.0095,-0.42242,-0.1521,-0.10331,0.20781,0.21716,-0.21639,0.42447,1.15298,-0.62043,-0.14549,0.75044,1.0],[0.9826,1.99293,1.43829,1.43802,0.56007,0.3389,1.35187,0.00793,0.01623,0.00475,0.02401,-0.01196,-0.42906,-0.15004,-0.09591,0.19995,0.21002,-0.19603,0.4269,1.15925,-0.61767,-0.13293,0.75763,1.0],[0.98762,1.99284,1.43629,1.40565,0.57044,0.33063,1.41928,0.00769,0.01692,0.00992,0.01947,-0.0136,-0.43058,-0.1461,-0.08528,0.19188,0.20117,-0.17069,0.42503,1.15254,-0.59861,-0.11593,0.76436,1.0],[0.99166,1.99262,1.42974,1.37049,0.57724,0.32239,1.51706,0.00676,0.01758,0.01401,0.01512,-0.01463,-0.42772,-0.14061,-0.07297,0.18369,0.19102,-0.14453,0.41949,1.13525,-0.56886,-0.0978,0.77068,1.0],[0.99491,1.99232,1.41971,1.33678,0.58105,0.31454,1.63929,0.0054,0.01811,0.01715,0.0115,-0.01523,-0.42115,-0.13384,-0.06012,0.17549,0.17992,-0.11987,0.41089,1.10953,-0.53279,-0.08053,0.77662,1.0],[0.99755,1.99195,1.40709,1.30661,0.58237,0.30725,1.78079,0.00379,0.01848,0.01943,0.00878,-0.01553,-0.41148,-0.12605,-0.04752,0.16736,0.16815,-0.09782,0.39977,1.07728,-0.49367,-0.0652,0.78219,1.0],[0.99971,1.99154,1.39266,1.28079,0.58162,0.30059,1.93703,0.0021,0.01869,0.02095,0.00692,-0.01562,-0.39927,-0.11746,-0.03571,0.15937,0.15595,-0.07877,0.3866,1.04014,-0.4539,-0.05226,0.78745,1.0],[1.00153,1.99112,1.37703,1.25939,0.57919,0.29456,2.10404,0.00044,0.01877,0.02182,0.00578,-0.01559,-0.38502,-0.10828,-0.025,0.15158,0.14352,-0.0627,0.37182,0.99957,-0.41518,-0.04177,0.79245,1.0],[1.00309,1.9907,1.36075,1.24212,0.57538,0.28909,2.27842,-0.00111,0.01874,0.02211,0.0052,-0.01548,-0.36917,-0.0987,-0.01554,0.14404,0.13103,-0.04938,0.35583,0.95681,-0.37868,-0.03358,0.79726,1.0],[1.0045,1.9903,1.34424,1.22847,0.57049,0.28413,2.45727,-0.00249,0.01864,0.02191,0.00501,-0.01534,-0.35212,-0.08885,-0.00737,0.13679,0.1186,-0.03846,0.33896,0.91288,-0.34512,-0.02739,0.80188,1.0],[1.0058,1.98992,1.32784,1.21793,0.56475,0.27958,2.63804,-0.00367,0.0185,0.02128,0.00506,-0.0152,-0.33423,-0.07889,-0.00044,0.12986,0.10635,-0.02955,0.32152,0.86869,-0.3149,-0.0229,0.80626,1.0],[1.00707,1.98957,1.31184,1.20997,0.55836,0.27539,2.81866,-0.00464,0.01833,0.0203,0.00526,-0.01508,-0.31581,-0.06893,0.00535,0.12327,0.09436,-0.02231,0.30377,0.82495,-0.28818,-0.01977,0.81047,1.0],[1.00834,1.98926,1.29644,1.2041,0.55151,0.27149,2.99736,-0.00538,0.01815,0.01902,0.00553,-0.01499,-0.29712,-0.05908,0.01013,0.11703,0.0827,-0.01642,0.28594,0.78226,-0.26493,-0.0177,0.81458,1.0],[1.00964,1.989,1.28181,1.19992,0.54433,0.26782,3.17267,-0.00591,0.01798,0.0175,0.00581,-0.01493,-0.27841,-0.04941,0.01405,0.11117,0.07143,-0.01159,0.26822,0.74109,-0.24502,-0.01645,0.81866,1.0],[1.01101,1.98877,1.26806,1.19707,0.53696,0.26433,3.34341,-0.00624,0.0178,0.01579,0.00608,-0.01492,-0.25986,-0.04001,0.01725,0.10567,0.06056,-0.00761,0.2508,0.70181,-0.22823,-0.01578,0.82266,1.0],[1.01246,1.9886,1.25527,1.19528,0.52949,0.26099,3.50865,-0.00639,0.01763,0.01393,0.00633,-0.01496,-0.24165,-0.03092,0.01986,0.10054,0.05015,-0.00427,0.23379,0.66466,-0.21427,-0.01554,0.82642,1.0],[1.01399,1.98848,1.24348,1.19429,0.52202,0.25777,3.66761,-0.00637,0.01747,0.01197,0.00655,-0.01504,-0.22393,-0.02219,0.02201,0.09579,0.04019,-0.00143,0.21732,0.62987,-0.20286,-0.01559,0.83014,1.0],[1.01563,1.9884,1.23272,1.19394,0.51461,0.25466,3.81976,-0.00621,0.01732,0.00993,0.00674,-0.01517,-0.20679,-0.01387,0.02381,0.09139,0.0307,0.00102,0.20149,0.59752,-0.19369,-0.01582,0.83404,1.0],[1.01737,1.98837,1.22299,1.19406,0.50732,0.25162,3.96473,-0.00593,0.01717,0.00785,0.00691,-0.01534,-0.19034,-0.00597,0.02534,0.08735,0.02169,0.00318,0.18635,0.56769,-0.18646,-0.01617,0.83834,1.0],[1.01922,1.98839,1.21427,1.19454,0.5002,0.24866,4.10221,-0.00555,0.01703,0.00575,0.00706,-0.01555,-0.17466,0.00148,0.02668,0.08365,0.01315,0.00513,0.17198,0.54039,-0.18091,-0.01658,0.84311,1.0],[1.02116,1.98845,1.20654,1.1953,0.49328,0.24577,4.23208,-0.00509,0.01689,0.00366,0.0072,-0.01579,-0.15978,0.00848,0.02789,0.08028,0.00508,0.0069,0.1584,0.51557,-0.17677,-0.01702,0.84817,1.0],[1.0232,1.98856,1.19974,1.19625,0.48659,0.24293,4.3543,-0.00457,0.01676,0.00159,0.00732,-0.01606,-0.14575,0.01502,0.02902,0.07722,-0.00254,0.00854,0.14564,0.49319,-0.17381,-0.01746,0.85371,1.0],[1.02533,1.9887,1.19384,1.19734,0.48016,0.24015,4.4689,-0.004,0.01663,-0.00044,0.00744,-0.01637,-0.1326,0.02109,0.0301,0.07446,-0.00972,0.01008,0.13372,0.47314,-0.17181,-0.01789,0.85991,1.0],[1.02753,1.98888,1.18878,1.19853,0.47399,0.23743,4.57599,-0.0034,0.0165,-0.0024,0.00756,-0.01669,-0.12034,0.02671,0.03115,0.07198,-0.01647,0.01154,0.12264,0.45532,-0.17061,-0.01831,0.86697,1.0],[1.02982,1.9891,1.18451,1.19979,0.46809,0.23476,4.67575,-0.00278,0.01638,-0.00431,0.00768,-0.01704,-0.10895,0.03188,0.0322,0.06977,-0.02281,0.01294,0.11238,0.4396,-0.17004,-0.0187,0.87533,1.0],[1.03216,1.98935,1.18098,1.2011,0.46248,0.23214,4.76837,-0.00214,0.01626,-0.00613,0.00779,-0.0174,-0.09845,0.03662,0.03324,0.0678,-0.02875,0.01429,0.10295,0.42585,-0.16997,-0.01907,0.88553,1.0],[1.03457,1.98963,1.17811,1.20243,0.45715,0.22958,4.85412,-0.0015,0.01614,-0.00788,0.0079,-0.01778,-0.0888,0.04094,0.0343,0.06606,-0.03431,0.0156,0.09432,0.41393,-0.17028,-0.01942,0.89727,1.0],[1.03702,1.98994,1.17586,1.20378,0.4521,0.22706,4.93327,-0.00086,0.01603,-0.00954,0.00801,-0.01817,-0.07998,0.04485,0.03536,0.06454,-0.03951,0.01687,0.08646,0.40368,-0.17089,-0.01975,0.91023,1.0],[1.03951,1.99028,1.17417,1.20512,0.44733,0.2246,5.00611,-0.00023,0.01591,-0.01111,0.00811,-0.01856,-0.07198,0.04838,0.03643,0.06321,-0.04437,0.0181,0.07934,0.39497,-0.1717,-0.02007,0.92408,1.0],[1.04203,1.99064,1.17298,1.20646,0.44282,0.22219,5.07296,0.00039,0.0158,-0.01258,0.00822,-0.01897,-0.06475,0.05154,0.03751,0.06207,-0.0489,0.0193,0.07293,0.38765,-0.17267,-0.02037,0.93906,1.0],[1.04458,1.99102,1.17225,1.20779,0.43858,0.21983,5.13414,0.001,0.01569,-0.01396,0.00832,-0.01938,-0.05827,0.05436,0.03859,0.06109,-0.05313,0.02048,0.06719,0.38159,-0.17375,-0.02065,0.95615,1.0],[1.04714,1.99142,1.17192,1.20911,0.4346,0.21752,5.18997,0.00159,0.01559,-0.01525,0.00843,-0.01979,-0.05248,0.05686,0.03966,0.06026,-0.05707,0.02163,0.0621,0.37664,-0.17488,-0.02093,0.97479,1.0],[1.0497,1.99183,1.17195,1.2104,0.43085,0.21526,5.24078,0.00216,0.01548,-0.01645,0.00852,-0.02021,-0.04736,0.05906,0.04074,0.05957,-0.06074,0.02275,0.0576,0.37269,-0.17604,-0.02119,0.99435,1.0],[1.05227,1.99226,1.17229,1.21167,0.42735,0.21304,5.2869,0.00272,0.01538,-0.01756,0.00862,-0.02062,-0.04286,0.06097,0.0418,0.059,-0.06415,0.02385,0.05366,0.36961,-0.17721,-0.02145,1.01418,1.0],[1.05483,1.99271,1.17291,1.21292,0.42406,0.21088,5.32863,0.00326,0.01528,-0.01858,0.00872,-0.02104,-0.03894,0.06263,0.04286,0.05854,-0.06733,0.02492,0.05024,0.36729,-0.17837,-0.02169,1.03396,1.0],[1.05767,1.99306,1.17336,1.21128,0.42065,0.2034,5.38502,0.00346,0.01527,-0.01933,0.00832,-0.02088,-0.03535,0.06385,0.04226,0.05743,-0.06767,0.02527,0.04704,0.36194,-0.17592,-0.02108,1.05425,1.0],[1.06099,1.99324,1.17332,1.20606,0.41683,0.18888,5.47076,0.00315,0.01537,-0.01969,0.00733,-0.0198,-0.03188,0.06448,0.03919,0.05508,-0.06331,0.02469,0.04379,0.35069,-0.16788,-0.01933,1.07514,1.0],[1.06467,1.99329,1.17291,1.19947,0.41273,0.17136,5.58021,0.00248,0.01549,-0.01969,0.00618,-0.01813,-0.02857,0.06462,0.03468,0.0517,-0.05516,0.02374,0.04053,0.33479,-0.15624,-0.01708,1.09673,1.0],[1.06862,1.99323,1.17224,1.19275,0.40842,0.15339,5.70842,0.0016,0.0156,-0.01939,0.00512,-0.01608,-0.02541,0.06432,0.0295,0.04746,-0.04403,0.02272,0.03731,0.3153,-0.14254,-0.01476,1.11908,1.0],[1.07274,1.9931,1.1714,1.18657,0.40398,0.13649,5.85107,0.0006,0.01568,-0.01884,0.00426,-0.01383,-0.02243,0.06366,0.02421,0.04253,-0.03058,0.02183,0.03415,0.29315,-0.12792,-0.01259,1.14236,1.0],[1.07698,1.9929,1.17046,1.18122,0.39949,0.12144,6.00437,-0.00043,0.01572,-0.01809,0.00364,-0.0115,-0.01962,0.0627,0.01918,0.03706,-0.0154,0.02113,0.03108,0.26918,-0.11322,-0.0107,1.1667,1.0],[1.08127,1.99266,1.16947,1.1768,0.39498,0.10854,6.16505,-0.00142,0.01572,-0.01716,0.00323,-0.00918,-0.017,0.06148,0.01467,0.03119,0.00104,0.02066,0.02811,0.24406,-0.09903,-0.00915,1.19191,1.0],[1.08556,1.9924,1.16848,1.17328,0.39051,0.09778,6.33034,-0.00235,0.01569,-0.0161,0.00301,-0.00694,-0.01458,0.06006,0.0108,0.02503,0.01834,0.02042,0.02527,0.21839,-0.08573,-0.00792,1.21778,1.0],[1.08982,1.99212,1.16754,1.17057,0.38611,0.08901,6.4978,-0.00317,0.01564,-0.01494,0.00291,-0.00483,-0.01234,0.05848,0.00763,0.01868,0.03616,0.02037,0.02257,0.19267,-0.07358,-0.007,1.24411,1.0],[1.09401,1.99183,1.16666,1.16857,0.38182,0.08195,6.66542,-0.00388,0.01557,-0.0137,0.00291,-0.00285,-0.01029,0.05677,0.00516,0.01224,0.05423,0.02049,0.02002,0.16729,-0.0627,-0.00635,1.27089,1.0],[1.0981,1.99155,1.16587,1.16715,0.37764,0.07633,6.83151,-0.00446,0.0155,-0.01241,0.00297,-0.00104,-0.00842,0.05499,0.00333,0.00579,0.07233,0.02076,0.01762,0.14259,-0.05313,-0.00591,1.29841,1.0],[1.10209,1.99127,1.16519,1.16622,0.3736,0.07188,6.99465,-0.00492,0.01542,-0.01108,0.00306,0.00061,-0.00672,0.05315,0.00208,-0.00061,0.09026,0.02114,0.01538,0.11884,-0.04485,-0.00565,1.32653,1.0],[1.10594,1.99101,1.16462,1.16567,0.36972,0.06833,7.1537,-0.00526,0.01534,-0.00975,0.00316,0.00208,-0.00521,0.05128,0.00134,-0.00691,0.10788,0.0216,0.01329,0.09622,-0.0378,-0.00553,1.35504,1.0],[1.10966,1.99077,1.16418,1.16543,0.36599,0.06548,7.30775,-0.00548,0.01526,-0.00841,0.00327,0.0034,-0.00385,0.0494,0.00102,-0.01305,0.12507,0.02213,0.01137,0.07488,-0.03189,-0.0055,1.38376,1.0],[1.11324,1.99054,1.16385,1.16543,0.36243,0.06315,7.45606,-0.00561,0.01519,-0.0071,0.00337,0.00456,-0.00265,0.04753,0.00103,-0.01899,0.14175,0.0227,0.0096,0.05493,-0.02702,-0.00554,1.41266,1.0],[1.11667,1.99034,1.16365,1.16561,0.35904,0.06119,7.59809,-0.00564,0.01511,-0.00581,0.00346,0.00558,-0.00161,0.0457,0.00132,-0.02471,0.15784,0.02331,0.00799,0.03642,-0.02307,-0.00564,1.44199,1.0],[1.11995,1.99016,1.16357,1.16594,0.35582,0.0595,7.73347,-0.0056,0.01504,-0.00456,0.00354,0.00646,-0.0007,0.04391,0.0018,-0.03018,0.1733,0.02394,0.00652,0.01938,-0.01993,-0.00577,1.47162,1.0],[1.12309,1.99,1.1636,1.16637,0.35278,0.058,7.8619,-0.00549,0.01497,-0.00335,0.00362,0.00721,8e-05,0.04218,0.00243,-0.03537,0.18809,0.02457,0.0052,0.00381,-0.01749,-0.00592,1.50135,1.0],[1.12608,1.98987,1.16375,1.16687,0.3499,0.05663,7.98325,-0.00533,0.01491,-0.00219,0.00369,0.00786,0.00073,0.04051,0.00316,-0.04029,0.20219,0.02522,0.00402,-0.01031,-0.01565,-0.00609,1.53103,1.0],[1.12893,1.98976,1.16399,1.16743,0.34718,0.05534,8.09748,-0.00512,0.01484,-0.0011,0.00375,0.0084,0.00127,0.03892,0.00394,-0.04491,0.2156,0.02585,0.00297,-0.02303,-0.01432,-0.00625,1.56063,1.0],[1.13164,1.98968,1.16433,1.16803,0.34462,0.0541,8.20459,-0.00488,0.01478,-6e-05,0.00381,0.00885,0.00171,0.0374,0.00475,-0.04924,0.2283,0.02649,0.00205,-0.03439,-0.01341,-0.00642,1.59037,1.0],[1.13422,1.98961,1.16476,1.16865,0.34222,0.05291,8.30468,-0.00462,0.01472,0.00092,0.00387,0.00922,0.00205,0.03596,0.00556,-0.05328,0.24031,0.02712,0.00124,-0.04446,-0.01284,-0.00658,1.6201,1.0],[1.13668,1.98958,1.16526,1.16929,0.33997,0.05174,8.3979,-0.00434,0.01466,0.00184,0.00392,0.00951,0.0023,0.03461,0.00637,-0.05702,0.25163,0.02773,0.00055,-0.05333,-0.01255,-0.00674,1.64969,1.0],[1.13902,1.98956,1.16584,1.16994,0.33786,0.05059,8.48444,-0.00405,0.01461,0.00269,0.00398,0.00974,0.00248,0.03335,0.00715,-0.06047,0.2623,0.02834,-5e-05,-0.06107,-0.01247,-0.00689,1.67896,1.0],[1.14124,1.98956,1.16648,1.17059,0.33588,0.04946,8.56453,-0.00375,0.01455,0.00347,0.00403,0.00992,0.00258,0.03217,0.0079,-0.06365,0.27231,0.02893,-0.00055,-0.06776,-0.01258,-0.00704,1.7079,1.0],[1.14335,1.98958,1.16718,1.17123,0.33404,0.04834,8.63843,-0.00345,0.0145,0.0042,0.00408,0.01005,0.00262,0.03107,0.00862,-0.06655,0.2817,0.02952,-0.00096,-0.0735,-0.01281,-0.00719,1.73671,1.0],[1.14537,1.98961,1.16793,1.17187,0.33231,0.04724,8.70641,-0.00315,0.01444,0.00487,0.00413,0.01013,0.0026,0.03006,0.00931,-0.06919,0.29049,0.03008,-0.00129,-0.07835,-0.01314,-0.00732,1.76528,1.0],[1.14729,1.98967,1.16871,1.1725,0.33071,0.04615,8.76875,-0.00285,0.01439,0.00547,0.00418,0.01018,0.00253,0.02913,0.00996,-0.07158,0.29871,0.03064,-0.00154,-0.08241,-0.01355,-0.00746,1.79345,1.0],[1.14912,1.98974,1.16953,1.17312,0.32921,0.04509,8.82577,-0.00257,0.01434,0.00602,0.00423,0.01019,0.00242,0.02828,0.01058,-0.07374,0.30638,0.03118,-0.00173,-0.08575,-0.014,-0.00758,1.82109,1.0],[1.15087,1.98982,1.17038,1.17373,0.32782,0.04404,8.87776,-0.00228,0.01429,0.00651,0.00427,0.01018,0.00227,0.02751,0.01117,-0.07567,0.31354,0.03171,-0.00186,-0.08846,-0.01449,-0.00771,1.84814,1.0],[1.15253,1.98992,1.17125,1.17433,0.32652,0.04301,8.92502,-0.00201,0.01425,0.00695,0.00432,0.01014,0.00209,0.0268,0.01173,-0.07739,0.32019,0.03223,-0.00194,-0.09061,-0.01499,-0.00783,1.87481,1.0],[1.15413,1.99003,1.17214,1.17491,0.32532,0.04201,8.96786,-0.00175,0.0142,0.00734,0.00436,0.01008,0.00187,0.02617,0.01226,-0.07891,0.32639,0.03273,-0.00197,-0.09226,-0.0155,-0.00795,1.90103,1.0],[1.15566,1.99015,1.17304,1.17549,0.3242,0.04103,9.00658,-0.00149,0.01415,0.00769,0.00441,0.01001,0.00164,0.0256,0.01277,-0.08025,0.33214,0.03322,-0.00195,-0.09349,-0.016,-0.00806,1.92672,1.0],[1.15712,1.99028,1.17396,1.17605,0.32316,0.04006,9.04146,-0.00125,0.01411,0.00799,0.00445,0.00992,0.00139,0.0251,0.01327,-0.08142,0.33748,0.0337,-0.0019,-0.09434,-0.0165,-0.00817,1.95183,1.0],[1.15853,1.99042,1.17487,1.1766,0.32219,0.03913,9.0728,-0.00101,0.01407,0.00825,0.00449,0.00982,0.00112,0.02465,0.01374,-0.08243,0.34242,0.03417,-0.00182,-0.09487,-0.01699,-0.00828,1.97627,1.0],[1.15988,1.99056,1.17579,1.17713,0.3213,0.03821,9.10084,-0.00079,0.01402,0.00848,0.00453,0.00971,0.00084,0.02426,0.0142,-0.0833,0.34701,0.03463,-0.00171,-0.09514,-0.01746,-0.00838,2.00006,1.0],[1.16153,1.99069,1.17694,1.17939,0.31901,0.03663,9.11175,-0.00073,0.01412,0.00863,0.0042,0.00954,0.00069,0.02379,0.01385,-0.08347,0.34917,0.03351,-0.0017,-0.09454,-0.01721,-0.00804,2.02336,1.0],[1.16376,1.99077,1.17852,1.18381,0.31423,0.03417,9.09489,-0.00093,0.01439,0.00867,0.00342,0.00928,0.00078,0.02314,0.01231,-0.08252,0.34739,0.03041,-0.00189,-0.09263,-0.01583,-0.00711,2.04629,1.0],[1.16641,1.99081,1.18041,1.18904,0.30745,0.03135,9.05497,-0.0013,0.0147,0.00863,0.00253,0.00896,0.00108,0.02235,0.01007,-0.0806,0.34243,0.02651,-0.00226,-0.08967,-0.01373,-0.00593,2.06899,1.0],[1.16938,1.99083,1.18253,1.19431,0.29911,0.02849,8.99617,-0.00179,0.01498,0.00851,0.0017,0.0086,0.00155,0.02143,0.00751,-0.07788,0.33496,0.02252,-0.00277,-0.08589,-0.01121,-0.00471,2.09153,1.0],[1.17257,1.99083,1.18483,1.19923,0.28957,0.02577,8.92214,-0.00233,0.01521,0.00833,0.00102,0.00822,0.00216,0.02043,0.0049,-0.07451,0.3255,0.01882,-0.00339,-0.08151,-0.00851,-0.00357,2.11379,1.0],[1.1759,1.99082,1.18723,1.20361,0.27914,0.02331,8.83613,-0.00289,0.01538,0.0081,0.00052,0.00784,0.00289,0.01937,0.00241,-0.07062,0.31454,0.01561,-0.00411,-0.0767,-0.00577,-0.00257,2.13578,1.0],[1.1793,1.9908,1.18969,1.20741,0.26807,0.02113,8.74096,-0.00343,0.01548,0.00782,0.00019,0.00745,0.0037,0.01825,0.00017,-0.06631,0.30246,0.01293,-0.0049,-0.07161,-0.00313,-0.00175,2.15756,1.0],[1.18272,1.99077,1.19216,1.21063,0.2566,0.01925,8.63906,-0.00393,0.01553,0.00751,-1e-05,0.00707,0.00458,0.01711,-0.00176,-0.0617,0.28959,0.01077,-0.00573,-0.06638,-0.00067,-0.0011,2.17917,1.0],[1.1861,1.99073,1.19463,1.21333,0.24491,0.01762,8.53259,-0.00438,0.01555,0.00717,-0.00011,0.00671,0.0055,0.01595,-0.00335,-0.05688,0.27622,0.0091,-0.00661,-0.0611,0.00158,-0.0006,2.20062,1.0],[1.18943,1.9907,1.19705,1.21558,0.23316,0.01623,8.42335,-0.00477,0.01554,0.00682,-0.00013,0.00635,0.00645,0.0148,-0.0046,-0.05192,0.26256,0.00784,-0.0075,-0.05588,0.00358,-0.00024,2.22186,1.0],[1.19266,1.99067,1.19941,1.21745,0.22147,0.01504,8.31288,-0.0051,0.01551,0.00645,-0.00011,0.00602,0.00742,0.01365,-0.00555,-0.0469,0.24881,0.00692,-0.0084,-0.05078,0.00533,0.0,2.24293,1.0],[1.19578,1.99064,1.2017,1.219,0.20994,0.014,8.20252,-0.00536,0.01547,0.00607,-7e-05,0.0057,0.00839,0.01253,-0.00621,-0.04187,0.23512,0.00629,-0.00929,-0.04587,0.00683,0.00016,2.26384,1.0],[1.19877,1.99062,1.2039,1.22029,0.19867,0.0131,8.09335,-0.00557,0.01543,0.00569,-2e-05,0.0054,0.00934,0.01144,-0.00662,-0.03689,0.22161,0.00588,-0.01018,-0.04118,0.00808,0.00024,2.28462,1.0],[1.20162,1.9906,1.206,1.22137,0.18771,0.01229,7.98626,-0.00572,0.01539,0.00531,4e-05,0.00511,0.01028,0.01038,-0.00684,-0.03201,0.20838,0.00564,-0.01104,-0.03675,0.00912,0.00027,2.3053,1.0],[1.20432,1.99059,1.208,1.22228,0.17712,0.01157,7.88202,-0.00581,0.01536,0.00494,9e-05,0.00485,0.01119,0.00937,-0.00689,-0.02725,0.19551,0.00554,-0.01187,-0.03261,0.00995,0.00027,2.32582,1.0],[1.20688,1.99058,1.2099,1.22306,0.16693,0.0109,7.7812,-0.00586,0.01532,0.00457,0.00014,0.0046,0.01207,0.0084,-0.00681,-0.02265,0.18305,0.00554,-0.01267,-0.02877,0.0106,0.00024,2.34622,1.0],[1.20928,1.99058,1.21169,1.22373,0.15718,0.01027,7.68424,-0.00587,0.01529,0.00421,0.00018,0.00436,0.01291,0.00748,-0.00663,-0.01823,0.17106,0.00561,-0.01344,-0.02523,0.0111,0.00019,2.36652,1.0],[1.21154,1.99058,1.21337,1.22431,0.14787,0.00968,7.59152,-0.00585,0.01526,0.00387,0.00021,0.00414,0.01371,0.00661,-0.00638,-0.01402,0.15957,0.00574,-0.01416,-0.02201,0.01146,0.00013,2.38674,1.0],[1.21365,1.99059,1.21496,1.22483,0.13903,0.00912,7.50327,-0.0058,0.01523,0.00353,0.00024,0.00394,0.01446,0.00579,-0.00608,-0.01002,0.14858,0.00591,-0.01485,-0.01908,0.01171,6e-05,2.40691,1.0],[1.21562,1.99061,1.21644,1.2253,0.13065,0.00858,7.41963,-0.00573,0.0152,0.00322,0.00027,0.00374,0.01517,0.00503,-0.00576,-0.00624,0.13812,0.0061,-0.01548,-0.01646,0.01186,-1e-05,2.42697,1.0],[1.21745,1.99064,1.21783,1.22572,0.12274,0.00806,7.34072,-0.00564,0.01518,0.00292,0.0003,0.00356,0.01582,0.00432,-0.00542,-0.00269,0.12819,0.00631,-0.01608,-0.01411,0.01192,-7e-05,2.44696,1.0],[1.21916,1.99067,1.21912,1.2261,0.11528,0.00755,7.26655,-0.00553,0.01515,0.00263,0.00032,0.00339,0.01643,0.00366,-0.00508,0.00063,0.11878,0.00653,-0.01663,-0.01204,0.01193,-0.00014,2.4669,1.0],[1.22075,1.9907,1.22033,1.22646,0.10828,0.00706,7.19709,-0.00542,0.01513,0.00237,0.00034,0.00322,0.01699,0.00306,-0.00474,0.00371,0.1099,0.00676,-0.01714,-0.01023,0.01188,-0.00021,2.48682,1.0],[1.22222,1.99074,1.22146,1.2268,0.10171,0.00657,7.13229,-0.0053,0.01511,0.00212,0.00036,0.00307,0.0175,0.0025,-0.00441,0.00656,0.10152,0.00699,-0.0176,-0.00866,0.01179,-0.00027,2.50672,1.0],[1.22358,1.99079,1.22251,1.22711,0.09556,0.0061,7.07202,-0.00518,0.01508,0.00188,0.00038,0.00293,0.01797,0.00199,-0.0041,0.00919,0.09364,0.00722,-0.01802,-0.0073,0.01167,-0.00033,2.52658,1.0],[1.22485,1.99084,1.22348,1.22742,0.08982,0.00564,7.01616,-0.00505,0.01506,0.00166,0.0004,0.00279,0.01839,0.00153,-0.0038,0.01159,0.08624,0.00744,-0.0184,-0.00616,0.01153,-0.00039,2.5464,1.0],[1.22602,1.99089,1.22439,1.2277,0.08446,0.00519,6.96455,-0.00493,0.01504,0.00146,0.00042,0.00266,0.01877,0.00112,-0.00352,0.01379,0.0793,0.00767,-0.01875,-0.0052,0.01136,-0.00045,2.56623,1.0],[1.22711,1.99095,1.22524,1.22798,0.07949,0.00475,6.91703,-0.00481,0.01502,0.00128,0.00044,0.00253,0.0191,0.00074,-0.00325,0.01578,0.0728,0.00788,-0.01905,-0.00441,0.01119,-0.0005,2.58608,1.0],[1.22812,1.99101,1.22603,1.22824,0.07486,0.00432,6.8734,-0.00469,0.015,0.00111,0.00046,0.00241,0.01939,0.00041,-0.003,0.01758,0.06672,0.0081,-0.01932,-0.00377,0.01101,-0.00055,2.60597,1.0],[1.22905,1.99108,1.22677,1.2285,0.07057,0.0039,6.83347,-0.00458,0.01498,0.00095,0.00048,0.0023,0.01965,0.00011,-0.00276,0.01919,0.06105,0.00831,-0.01955,-0.00326,0.01083,-0.0006,2.62586,1.0],[1.22992,1.99114,1.22746,1.22874,0.0666,0.00349,6.79704,-0.00446,0.01496,0.00081,0.00049,0.00219,0.01987,-0.00015,-0.00253,0.02062,0.05576,0.00851,-0.01975,-0.00288,0.01064,-0.00065,2.64577,1.0],[1.23073,1.99121,1.2281,1.22898,0.06292,0.00309,6.7639,-0.00436,0.01495,0.00068,0.00051,0.00209,0.02006,-0.00039,-0.00232,0.0219,0.05084,0.00871,-0.01992,-0.0026,0.01046,-0.00069,2.66573,1.0],[1.23149,1.99128,1.22871,1.22921,0.05953,0.0027,6.73386,-0.00425,0.01493,0.00056,0.00053,0.00199,0.02022,-0.00059,-0.00212,0.02302,0.04625,0.00891,-0.02007,-0.00241,0.01028,-0.00074,2.68576,1.0],[1.23219,1.99136,1.22927,1.22944,0.0564,0.00232,6.70672,-0.00415,0.01491,0.00046,0.00055,0.00189,0.02034,-0.00076,-0.00192,0.02399,0.04199,0.0091,-0.02019,-0.00231,0.0101,-0.00078,2.70588,1.0],[1.23285,1.99144,1.22981,1.22966,0.05351,0.00195,6.68227,-0.00406,0.01489,0.00037,0.00056,0.0018,0.02045,-0.00091,-0.00174,0.02484,0.03804,0.00928,-0.02029,-0.00227,0.00993,-0.00083,2.72605,1.0],[1.23347,1.99151,1.23031,1.22987,0.05086,0.00159,6.66032,-0.00397,0.01488,0.00028,0.00058,0.00172,0.02052,-0.00103,-0.00156,0.02556,0.03436,0.00946,-0.02036,-0.00228,0.00976,-0.00087,2.74629,1.0],[1.23405,1.99159,1.23078,1.23007,0.04842,0.00124,6.64069,-0.00388,0.01486,0.00021,0.00059,0.00163,0.02058,-0.00114,-0.00138,0.02618,0.03096,0.00963,-0.02042,-0.00234,0.0096,-0.00091,2.76662,1.0],[1.2346,1.99167,1.23123,1.23028,0.04618,0.0009,6.6232,-0.0038,0.01485,0.00015,0.00061,0.00155,0.02061,-0.00122,-0.00121,0.02669,0.02781,0.0098,-0.02046,-0.00244,0.00944,-0.00094,2.78709,1.0],[1.23511,1.99175,1.23165,1.23047,0.04413,0.00056,6.60768,-0.00372,0.01483,9e-05,0.00062,0.00147,0.02063,-0.00129,-0.00105,0.02711,0.02489,0.00997,-0.02048,-0.00257,0.00929,-0.00098,2.8077,1.0],[1.2356,1.99183,1.23205,1.23066,0.04224,0.00024,6.59396,-0.00364,0.01481,4e-05,0.00064,0.00139,0.02063,-0.00135,-0.00089,0.02745,0.02219,0.01013,-0.02049,-0.00273,0.00914,-0.00102,2.8284,1.0],[1.23606,1.99191,1.23244,1.23084,0.04052,-7e-05,6.58189,-0.00357,0.0148,-0.0,0.00065,0.00132,0.02062,-0.00138,-0.00074,0.02771,0.01969,0.01028,-0.02048,-0.0029,0.009,-0.00105,2.84923,1.0],[1.2365,1.99199,1.2328,1.23102,0.03894,-0.00038,6.57132,-0.00349,0.01479,-4e-05,0.00067,0.00125,0.0206,-0.00141,-0.00059,0.02791,0.01738,0.01044,-0.02047,-0.00308,0.00887,-0.00109,2.87021,1.0],[1.23692,1.99207,1.23315,1.2312,0.0375,-0.00068,6.56212,-0.00343,0.01477,-7e-05,0.00068,0.00118,0.02056,-0.00143,-0.00045,0.02805,0.01525,0.01059,-0.02044,-0.00327,0.00873,-0.00112,2.89137,1.0],[1.23732,1.99215,1.23349,1.23137,0.03619,-0.00097,6.55416,-0.00336,0.01476,-0.0001,0.00069,0.00111,0.02052,-0.00144,-0.00031,0.02813,0.01328,0.01073,-0.02041,-0.00347,0.00861,-0.00116,2.91275,1.0],[1.23771,1.99222,1.23381,1.23153,0.03499,-0.00125,6.54731,-0.0033,0.01475,-0.00012,0.0007,0.00105,0.02047,-0.00144,-0.00017,0.02818,0.01147,0.01087,-0.02037,-0.00366,0.00848,-0.00119,2.93433,1.0],[1.23807,1.9923,1.23412,1.23169,0.0339,-0.00153,6.54147,-0.00323,0.01473,-0.00014,0.00072,0.00099,0.02041,-0.00143,-3e-05,0.02818,0.0098,0.01101,-0.02033,-0.00386,0.00837,-0.00122,2.95609,1.0],[1.23843,1.99238,1.23442,1.23185,0.0329,-0.00179,6.53653,-0.00317,0.01472,-0.00015,0.00073,0.00093,0.02034,-0.00142,0.0001,0.02815,0.00826,0.01114,-0.02028,-0.00405,0.00825,-0.00125,2.97801,1.0],[1.23877,1.99246,1.2347,1.232,0.032,-0.00205,6.5324,-0.00311,0.01471,-0.00016,0.00074,0.00087,0.02027,-0.00141,0.00023,0.02809,0.00684,0.01127,-0.02022,-0.00423,0.00814,-0.00128,3.00006,1.0],[1.23911,1.99255,1.235,1.23218,0.0311,-0.0023,6.52778,-0.00306,0.0147,-0.00017,0.00075,0.00081,0.02015,-0.00138,0.00035,0.02794,0.00551,0.01137,-0.02012,-0.0044,0.00801,-0.00131,3.02444,1.0],[1.23946,1.99268,1.23533,1.2324,0.03015,-0.00253,6.52151,-0.003,0.01469,-0.00018,0.00075,0.00075,0.01994,-0.00135,0.00047,0.02765,0.00428,0.01141,-0.01992,-0.00453,0.00786,-0.00133,3.05308,1.0],[1.23982,1.99283,1.23569,1.23267,0.02916,-0.00274,6.51367,-0.00295,0.01468,-0.00018,0.00076,0.00069,0.01965,-0.00131,0.00058,0.02723,0.00315,0.01141,-0.01965,-0.00464,0.00767,-0.00134,3.0854,1.0],[1.24018,1.99301,1.23606,1.23298,0.02813,-0.00292,6.50435,-0.0029,0.01466,-0.00018,0.00076,0.00063,0.01928,-0.00127,0.00068,0.0267,0.00212,0.01135,-0.01929,-0.00472,0.00747,-0.00134,3.12085,1.0],[1.24054,1.99321,1.23646,1.23333,0.02706,-0.00308,6.4936,-0.00285,0.01466,-0.00018,0.00075,0.00057,0.01884,-0.00122,0.00078,0.02606,0.00119,0.01124,-0.01887,-0.00476,0.00723,-0.00134,3.1589,1.0],[1.24089,1.99343,1.23686,1.23371,0.02598,-0.00322,6.48152,-0.00281,0.01465,-0.00018,0.00074,0.00051,0.01834,-0.00116,0.00086,0.02533,0.00037,0.01109,-0.01838,-0.00477,0.00698,-0.00134,3.19906,1.0],[1.24124,1.99367,1.23727,1.23411,0.02487,-0.00333,6.46817,-0.00277,0.01464,-0.00017,0.00073,0.00045,0.01778,-0.00111,0.00093,0.02452,-0.00035,0.01089,-0.01784,-0.00475,0.00672,-0.00132,3.24091,1.0],[1.24157,1.99392,1.23769,1.23453,0.02375,-0.00341,6.45362,-0.00273,0.01463,-0.00017,0.00072,0.0004,0.01717,-0.00105,0.001,0.02364,-0.00098,0.01065,-0.01724,-0.00471,0.00644,-0.0013,3.28402,1.0],[1.24189,1.99419,1.23812,1.23498,0.02261,-0.00346,6.43795,-0.0027,0.01463,-0.00016,0.0007,0.00034,0.01652,-0.00099,0.00105,0.0227,-0.00151,0.01037,-0.01659,-0.00463,0.00614,-0.00128,3.32799,1.0],[1.2422,1.99446,1.23854,1.23544,0.02147,-0.00349,6.42126,-0.00267,0.01462,-0.00015,0.00068,0.0003,0.01582,-0.00093,0.00109,0.0217,-0.00195,0.01005,-0.01591,-0.00453,0.00584,-0.00125,3.37243,1.0],[1.2425,1.99475,1.23896,1.23592,0.02031,-0.00349,6.40361,-0.00265,0.01462,-0.00015,0.00066,0.00025,0.01509,-0.00087,0.00111,0.02066,-0.00231,0.0097,-0.01519,-0.0044,0.00553,-0.00121,3.417,1.0],[1.24277,1.99504,1.23937,1.2364,0.01916,-0.00347,6.38511,-0.00263,0.01462,-0.00014,0.00063,0.00021,0.01434,-0.00081,0.00113,0.01959,-0.00258,0.00932,-0.01444,-0.00426,0.00522,-0.00117,3.46133,1.0],[1.24303,1.99534,1.23977,1.2369,0.018,-0.00342,6.36586,-0.00262,0.01462,-0.00013,0.00061,0.00017,0.01356,-0.00075,0.00114,0.01849,-0.00278,0.0089,-0.01366,-0.00409,0.0049,-0.00112,3.50513,1.0],[1.24327,1.99564,1.24017,1.2374,0.01685,-0.00335,6.34596,-0.00261,0.01462,-0.00012,0.00058,0.00013,0.01276,-0.00069,0.00113,0.01738,-0.00292,0.00847,-0.01287,-0.0039,0.00458,-0.00108,3.5481,1.0],[1.24348,1.99594,1.24055,1.23789,0.0157,-0.00325,6.32551,-0.00261,0.01462,-0.00011,0.00055,0.0001,0.01195,-0.00064,0.00112,0.01624,-0.00299,0.00801,-0.01206,-0.0037,0.00425,-0.00102,3.58996,1.0],[1.24368,1.99624,1.24092,1.23839,0.01457,-0.00314,6.30464,-0.00261,0.01462,-0.0001,0.00052,7e-05,0.01113,-0.00058,0.00109,0.01511,-0.00301,0.00753,-0.01124,-0.00349,0.00394,-0.00097,3.63049,1.0],[1.24386,1.99654,1.24128,1.23888,0.01344,-0.003,6.28345,-0.00261,0.01462,-0.0001,0.00048,5e-05,0.01031,-0.00053,0.00106,0.01397,-0.00298,0.00704,-0.01042,-0.00327,0.00362,-0.00091,3.66945,1.0],[1.24402,1.99683,1.24162,1.23937,0.01233,-0.00285,6.26208,-0.00262,0.01462,-9e-05,0.00045,3e-05,0.00949,-0.00048,0.00102,0.01284,-0.0029,0.00654,-0.0096,-0.00304,0.00331,-0.00085,3.70666,1.0],[1.24416,1.99712,1.24195,1.23984,0.01124,-0.00269,6.24064,-0.00263,0.01463,-8e-05,0.00042,1e-05,0.00867,-0.00044,0.00097,0.01172,-0.00279,0.00603,-0.00878,-0.0028,0.003,-0.00078,3.74193,1.0],[1.24428,1.99741,1.24225,1.24031,0.01017,-0.00251,6.21927,-0.00264,0.01463,-7e-05,0.00038,-1e-05,0.00787,-0.00039,0.00091,0.01063,-0.00265,0.00552,-0.00797,-0.00256,0.00271,-0.00072,3.77512,1.0],[1.24439,1.99768,1.24254,1.24076,0.00913,-0.00232,6.1981,-0.00266,0.01464,-6e-05,0.00035,-2e-05,0.00708,-0.00035,0.00085,0.00955,-0.00248,0.00501,-0.00717,-0.00232,0.00242,-0.00066,3.80611,1.0],[1.24447,1.99794,1.24281,1.2412,0.00813,-0.00212,6.17727,-0.00268,0.01464,-6e-05,0.00031,-3e-05,0.00631,-0.00031,0.00078,0.0085,-0.00229,0.0045,-0.0064,-0.00208,0.00214,-0.00059,3.83479,1.0],[1.24454,1.9982,1.24307,1.24162,0.00715,-0.00191,6.15691,-0.0027,0.01465,-5e-05,0.00028,-3e-05,0.00556,-0.00027,0.00071,0.00749,-0.00208,0.00399,-0.00564,-0.00185,0.00187,-0.00053,3.86111,1.0],[1.24459,1.99844,1.2433,1.24202,0.00622,-0.0017,6.13716,-0.00272,0.01465,-5e-05,0.00024,-4e-05,0.00484,-0.00023,0.00064,0.00652,-0.00186,0.0035,-0.00492,-0.00162,0.00162,-0.00047,3.885,1.0],[1.24463,1.99867,1.24351,1.24239,0.00533,-0.0015,6.11816,-0.00275,0.01466,-4e-05,0.00021,-4e-05,0.00416,-0.0002,0.00056,0.0056,-0.00164,0.00303,-0.00422,-0.0014,0.00138,-0.0004,3.90644,1.0],[1.24466,1.99888,1.24371,1.24275,0.0045,-0.00129,6.10006,-0.00277,0.01466,-3e-05,0.00018,-4e-05,0.00351,-0.00016,0.00049,0.00472,-0.00142,0.00257,-0.00357,-0.00119,0.00116,-0.00034,3.92543,1.0],[1.24467,1.99908,1.24388,1.24307,0.00372,-0.00109,6.083,-0.0028,0.01467,-3e-05,0.00015,-3e-05,0.0029,-0.00014,0.00041,0.0039,-0.0012,0.00214,-0.00295,-0.00098,0.00095,-0.00029,3.94202,1.0],[1.24468,1.99926,1.24403,1.24338,0.00299,-0.00089,6.06712,-0.00282,0.01468,-2e-05,0.00012,-3e-05,0.00234,-0.00011,0.00034,0.00314,-0.00098,0.00174,-0.00238,-0.0008,0.00076,-0.00023,3.95623,1.0],[1.24467,1.99943,1.24417,1.24365,0.00234,-0.00071,6.05257,-0.00284,0.01468,-2e-05,0.0001,-3e-05,0.00183,-9e-05,0.00027,0.00246,-0.00078,0.00136,-0.00186,-0.00063,0.00059,-0.00018,3.96817,1.0],[1.24467,1.99957,1.24429,1.24389,0.00175,-0.00054,6.03949,-0.00287,0.01469,-1e-05,7e-05,-2e-05,0.00137,-6e-05,0.00021,0.00184,-0.00059,0.00103,-0.00139,-0.00047,0.00044,-0.00014,3.97792,1.0],[1.24465,1.9997,1.24438,1.2441,0.00124,-0.00039,6.02803,-0.00289,0.01469,-1e-05,5e-05,-2e-05,0.00097,-5e-05,0.00015,0.0013,-0.00043,0.00073,-0.00099,-0.00033,0.00031,-0.0001,3.98564,1.0],[1.24464,1.99981,1.24446,1.24427,0.00081,-0.00026,6.01832,-0.00291,0.0147,-1e-05,3e-05,-1e-05,0.00063,-3e-05,0.0001,0.00085,-0.00028,0.00048,-0.00064,-0.00022,0.0002,-6e-05,3.99146,1.0],[1.24462,1.99989,1.24452,1.24441,0.00046,-0.00015,6.01052,-0.00292,0.0147,-0.0,2e-05,-1e-05,0.00036,-2e-05,6e-05,0.00049,-0.00016,0.00028,-0.00037,-0.00013,0.00011,-4e-05,3.99559,1.0],[1.24461,1.99995,1.24456,1.24451,0.00021,-7e-05,6.00477,-0.00293,0.0147,-0.0,1e-05,-0.0,0.00016,-1e-05,3e-05,0.00022,-7e-05,0.00013,-0.00017,-6e-05,5e-05,-2e-05,3.99822,1.0],[1.2446,1.99999,1.24459,1.24457,5e-05,-2e-05,6.00122,-0.00294,0.0147,-0.0,0.0,-0.0,4e-05,-0.0,1e-05,6e-05,-2e-05,3e-05,-4e-05,-2e-05,1e-05,-0.0,3.9996,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0],[1.24459,2.0,1.24459,1.24459,0.0,0.0,6.0,-0.00294,0.01471,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,4.0,1.0]]};
  const BRANDS = {"apple-music":{"type":"png","iconUrl":"assets/images/brand-apple-music-icon.webp","wordUrl":"assets/images/brand-apple-music-word.webp","comp":{"iconS":1,"iconRest":1,"iconGrow":0,"wordS":1,"wordZ":1,"echoX":1.01,"originX":0.05,"note":1,"orb":[0.05,0.17]}},"openai":{"type":"svg","iconSvg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" width=\"512\" height=\"512\">\n  <g transform=\"translate(66.00, 66.00) scale(15.8333)\" fill=\"#ffffff\">\n    <title>OpenAI</title><path d=\"M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z\"></path>\n  </g>\n</svg>","wordSvg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 940 320\" width=\"940\" height=\"320\">\n  <g transform=\"translate(40.00, 40.00) scale(10.0000)\" fill=\"#ffffff\">\n    <title>OpenAI</title><path d=\"M10.703 2C5.916 2 2 5.916 2 10.703c0 4.787 3.916 8.704 8.703 8.704 4.787 0 8.704-3.893 8.704-8.704A8.698 8.698 0 0010.703 2zm0 14.288c-2.973 0-5.367-2.442-5.367-5.585S7.73 5.12 10.703 5.12c2.974 0 5.367 2.441 5.367 5.584s-2.393 5.585-5.367 5.585zM28.206 6.835c-1.57 0-3.094.629-3.892 1.693v-1.45h-3.143V24h3.143v-6.116c.798.99 2.273 1.523 3.892 1.523 3.385 0 6.045-2.66 6.045-6.286 0-3.626-2.66-6.286-6.044-6.286zm-.531 9.84c-1.79 0-3.385-1.402-3.385-3.554s1.596-3.554 3.385-3.554c1.789 0 3.384 1.402 3.384 3.554s-1.595 3.554-3.384 3.554zM41.649 6.835c-3.433 0-6.141 2.684-6.141 6.286 0 3.602 2.37 6.286 6.237 6.286 3.167 0 5.198-1.91 5.827-4.062h-3.07c-.388.895-1.475 1.523-2.78 1.523-1.62 0-2.854-1.136-3.144-2.756h9.139V12.88c0-3.288-2.297-6.044-6.068-6.044zm-3.047 5.053c.339-1.523 1.596-2.514 3.12-2.514 1.619 0 2.852 1.064 2.997 2.514h-6.117zM56.081 6.835c-1.402 0-2.877.629-3.553 1.669V7.077h-3.143v12.088h3.143v-6.503c0-1.886 1.015-3.119 2.659-3.119 1.523 0 2.345 1.16 2.345 2.78v6.842h3.143v-7.35c0-2.997-1.838-4.98-4.594-4.98zM68.724 2.242l-6.841 16.923h3.36l1.45-3.699h7.785l1.45 3.7h3.41L72.543 2.241h-3.82zm-.943 10.42l2.805-7.084 2.78 7.084H67.78zM83.81 2.242h-3.191v16.923h3.19V2.242z\"></path>\n  </g>\n</svg>","comp":{"iconS":1.1,"iconRest":1,"iconGrow":0,"wordS":1.2148,"wordZ":1,"echoX":1.0087,"originX":0,"note":0,"orb":[-0.0357,0.0643]}},"claude":{"type":"svg","iconSvg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" width=\"512\" height=\"512\">\n  <g transform=\"translate(66.00, 66.00) scale(15.8333)\" fill=\"#ffffff\">\n    <title>Claude</title><path d=\"M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z\"></path>\n  </g>\n</svg>","wordSvg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1050 320\" width=\"1050\" height=\"320\">\n  <g transform=\"translate(40.00, 40.00) scale(10.0000)\" fill=\"#ffffff\">\n    <title>Claude</title><path d=\"M13.623 20.222c-3.417 0-5.753-1.901-6.855-4.827a12.992 12.992 0 01-.838-4.772c0-4.907 2.206-8.315 7.08-8.315 3.275 0 5.297 1.425 6.448 4.826h1.402l-.19-4.69C18.709 1.18 16.258.543 13.276.543c-4.2 0-7.775 1.874-9.763 5.254a11.357 11.357 0 00-1.511 5.872c0 3.753 1.777 7.08 5.113 8.926a11.95 11.95 0 005.943 1.398c3.254 0 5.835-.617 8.122-1.697l.593-5.172h-1.43c-.858 2.362-1.88 3.78-3.574 4.534-.831.373-1.88.564-3.146.564zm14.74-17.914L28.499 0h-.967L23.23 1.29v.699l1.907.882v16.142c0 1.1-.565 1.344-2.043 1.528v1.18h7.319v-1.18c-1.484-.184-2.042-.428-2.042-1.528V2.315l-.007-.007zm29.104 19.685h.565l4.95-.937v-1.208l-.695-.054c-1.157-.109-1.457-.346-1.457-1.29V9.897l.137-2.763h-.783l-4.678.672v1.181l.457.082c1.266.183 1.64.536 1.64 1.419v7.67c-1.212.937-2.369 1.527-3.744 1.527-1.525 0-2.471-.774-2.471-2.58V9.905l.136-2.763h-.804l-4.684.672v1.181l.484.082c1.266.183 1.64.536 1.64 1.418v7.08c0 3 1.703 4.426 4.412 4.426 2.07 0 3.765-1.1 5.038-2.627L57.474 22l-.007-.007zm-13.602-9.55c0-3.836-2.043-5.309-5.733-5.309-3.254 0-5.616 1.344-5.616 3.57 0 .666.238 1.175.721 1.528l2.478-.326c-.109-.746-.163-1.201-.163-1.391 0-1.263.674-1.901 2.042-1.901 2.022 0 3.044 1.419 3.044 3.7v.746l-5.106 1.527c-1.702.462-2.67.863-3.316 1.8a3.386 3.386 0 00-.476 1.9c0 2.172 1.497 3.706 4.057 3.706 1.852 0 3.493-.835 4.922-2.416.51 1.581 1.294 2.416 2.69 2.416 1.13 0 2.15-.455 3.063-1.344l-.272-.937a4.363 4.363 0 01-1.178.163c-.783 0-1.157-.617-1.157-1.826v-5.607zm-6.536 7.378c-1.396 0-2.26-.808-2.26-2.226 0-.964.456-1.528 1.43-1.854l4.139-1.31v3.965c-1.321.997-2.097 1.425-3.31 1.425zm43.095 1.235v-1.208l-.701-.054c-1.158-.109-1.45-.346-1.45-1.29V2.308L78.409 0h-.974l-4.302 1.29v.699l1.906.882V8.18a6.024 6.024 0 00-3.656-1.046c-4.276 0-7.612 3.245-7.612 8.098 0 3.998 2.397 6.761 6.346 6.761 2.042 0 3.819-.99 4.922-2.525l-.136 2.525h.571l4.95-.937zm-8.96-12.313c2.043 0 3.575 1.181 3.575 3.353v6.11a4.91 4.91 0 01-3.547 1.425c-2.928 0-4.412-2.308-4.412-5.39 0-3.462 1.695-5.498 4.385-5.498zm19.424 3.055c-.381-1.792-1.484-2.81-3.016-2.81-2.288 0-3.874 1.717-3.874 4.18 0 3.646 1.934 6.008 5.059 6.008a5.858 5.858 0 005.03-2.953l.913.245c-.408 3.163-3.281 5.525-6.808 5.525-4.14 0-6.992-3.054-6.992-7.399 0-4.378 3.098-7.46 7.237-7.46 3.09 0 5.27 1.853 5.97 5.07l-10.783 3.3V14.05l7.264-2.247v-.006z\"></path>\n  </g>\n</svg>","comp":{"iconS":1.1,"iconRest":1,"iconGrow":0,"wordS":1.0693,"wordZ":1,"echoX":1.0087,"originX":0,"note":0,"orb":[-0.1069,0]}},"gemini":{"type":"svg","iconSvg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" width=\"512\" height=\"512\">\n  <g transform=\"translate(66.00, 66.00) scale(15.8333)\" fill=\"#ffffff\">\n    <title>Gemini</title><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\"></path>\n  </g>\n</svg>","wordSvg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1060 320\" width=\"1060\" height=\"320\">\n  <g transform=\"translate(40.00, 40.00) scale(10.0000)\" fill=\"#ffffff\">\n    <title>Gemini</title><path d=\"M21.186 12.67c0 2.649-.786 4.759-2.359 6.33-1.766 1.87-4.09 2.806-6.969 2.806-2.756 0-5.088-.953-6.996-2.86C2.954 17.04 2 14.693 2 11.904c0-2.789.954-5.137 2.862-7.043C6.77 2.953 9.102 2 11.858 2c1.396 0 2.712.247 3.949.741 1.236.495 2.252 1.192 3.047 2.092l-1.749 1.748c-.583-.706-1.338-1.258-2.266-1.655a7.49 7.49 0 00-2.981-.596c-2.067 0-3.816.715-5.247 2.145-1.413 1.448-2.12 3.257-2.12 5.428s.707 3.98 2.12 5.428c1.431 1.43 3.18 2.145 5.247 2.145 1.89 0 3.463-.53 4.717-1.588 1.254-1.06 1.979-2.516 2.173-4.37h-6.89v-2.277h9.196c.088.495.132.971.132 1.43m7.652-4.633c1.946 0 3.494.629 4.645 1.886 1.15 1.257 1.726 3.018 1.726 5.282l-.027.268H24.877c.036 1.284.464 2.318 1.285 3.102.82.785 1.802 1.177 2.944 1.177 1.57 0 2.802-.784 3.694-2.354l2.195 1.07a6.54 6.54 0 01-2.45 2.595C31.503 21.688 30.32 22 29 22c-1.927 0-3.516-.66-4.765-1.98-1.249-1.319-1.873-2.986-1.873-5.001 0-1.997.606-3.66 1.82-4.988 1.213-1.329 2.766-1.993 4.657-1.993m-.053 2.247c-.928 0-1.727.285-2.396.856-.67.57-1.11 1.337-1.325 2.3h7.522c-.071-.91-.442-1.663-1.111-2.26-.67-.598-1.566-.896-2.69-.896M39.247 21.53h-2.455V8.465h2.348v1.813h.107c.374-.64.947-1.173 1.721-1.6.774-.427 1.544-.64 2.309-.64.96 0 1.806.222 2.535.667a3.931 3.931 0 011.601 1.84c1.085-1.671 2.589-2.507 4.51-2.507 1.513 0 2.678.462 3.496 1.387.819.924 1.228 2.24 1.228 3.946v8.16h-2.455v-7.786c0-1.227-.223-2.112-.668-2.654-.444-.542-1.192-.813-2.241-.813-.943 0-1.735.4-2.375 1.2-.64.8-.961 1.742-.961 2.826v7.227h-2.455v-7.786c0-1.227-.223-2.112-.668-2.654-.444-.542-1.191-.813-2.241-.813-.943 0-1.735.4-2.375 1.2-.64.8-.961 1.742-.961 2.826v7.227zM61.911 3.93c0 .48-.17.89-.508 1.228a1.675 1.675 0 01-1.23.508c-.48 0-.89-.17-1.229-.508a1.673 1.673 0 01-.508-1.228c0-.481.17-.89.508-1.229a1.675 1.675 0 011.23-.508c.48 0 .89.17 1.23.508.338.338.507.748.507 1.228m-.11 4.514v13.088h-2.857V8.443h2.857zM80 3.93c0 .48-.17.89-.508 1.228a1.675 1.675 0 01-1.23.508c-.48 0-.89-.17-1.229-.508a1.673 1.673 0 01-.508-1.228c0-.481.17-.89.508-1.229a1.675 1.675 0 011.23-.508c.48 0 .89.17 1.23.508.338.338.507.748.507 1.228m-.11 4.514v13.088h-2.857V8.443h2.857zm-16.343.022h2.349v1.813h.107c.373-.64.947-1.173 1.721-1.6a4.935 4.935 0 012.415-.64c1.601 0 2.833.458 3.696 1.373.863.916 1.294 2.218 1.294 3.907v8.213h-2.455v-8.053c-.053-2.133-1.13-3.2-3.229-3.2-.978 0-1.797.395-2.455 1.187-.658.79-.987 1.737-.987 2.84v7.226h-2.456V8.465z\"></path>\n  </g>\n</svg>","comp":{"iconS":1.2,"iconRest":1,"iconGrow":0,"wordS":1.1607,"wordZ":1,"echoX":1.0087,"originX":0,"note":0,"orb":[-0.157,0.0205]}},"grok":{"type":"svg","iconSvg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" width=\"512\" height=\"512\">\n  <g transform=\"translate(66.00, 66.00) scale(15.8333)\" fill=\"#ffffff\">\n    <title>Grok</title><path d=\"M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815\"></path>\n  </g>\n</svg>","wordSvg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 710 320\" width=\"710\" height=\"320\">\n  <g transform=\"translate(40.00, 40.00) scale(10.0000)\" fill=\"#ffffff\">\n    <title>Grok</title><path d=\"M47.419 21.645V2.457h3.033V15.12l6.415-7.369h3.678l-5.772 6.316 5.825 7.578h-3.624l-4.717-6.512-1.805-.012v6.524h-3.033zM38.22 21.968c-4.51 0-6.952-3.198-6.952-7.283 0-4.112 2.443-7.283 6.952-7.283 4.537 0 6.952 3.17 6.952 7.283 0 4.085-2.415 7.283-6.952 7.283zm-3.785-7.283c0 3.17 1.718 4.756 3.785 4.756 2.094 0 3.785-1.585 3.785-4.756 0-3.172-1.691-4.784-3.785-4.784-2.067 0-3.785 1.612-3.785 4.784zM22.826 21.645V9.955l2.55-2.204h5.422v2.58H25.86v11.314h-3.033zM11.228 22C5.447 22 2 17.802 2 12.078 2 6.3 5.57 2 11.341 2c4.51 0 7.811 2.311 8.59 6.611h-3.463c-.51-2.445-2.55-3.816-5.127-3.816-4.16 0-5.986 3.601-5.986 7.283 0 3.682 1.826 7.256 5.986 7.256 3.973 0 5.717-2.876 5.852-5.267h-5.986v-2.783h9.046l-.015 1.455c0 5.406-2.203 9.261-9.01 9.261z\"></path>\n  </g>\n</svg>","comp":{"iconS":1.2,"iconRest":1,"iconGrow":0,"wordS":1.5418,"wordZ":0.9324,"echoX":1.0087,"originX":0,"note":0,"orb":[0.0091,0]}},"vercel":{"type":"svg","iconSvg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" width=\"512\" height=\"512\">\n  <g transform=\"translate(66.00, 66.00) scale(15.8333)\" fill=\"#ffffff\">\n    <title>Vercel</title><path d=\"M12 0l12 20.785H0L12 0z\"></path>\n  </g>\n</svg>","wordSvg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1020 320\" width=\"1020\" height=\"320\">\n  <g transform=\"translate(40.00, 40.00) scale(10.0000)\" fill=\"#ffffff\">\n    <title>Vercel</title><path d=\"M14.208 21.634L25.623 0h-4.937l-7.874 15.712L4.937 0H0l11.415 21.634h2.793zM92 0v21.634h-4.088V0H92zM69.247 13.56c0-1.687.351-3.17 1.054-4.45a7.317 7.317 0 012.938-2.955c1.256-.69 2.725-1.036 4.407-1.036 1.49 0 2.831.325 4.023.975 1.192.65 2.14 1.615 2.842 2.895.703 1.28 1.065 2.844 1.086 4.692v.945H73.558c.085 1.34.479 2.397 1.182 3.169.724.752 1.692 1.127 2.906 1.127.766 0 1.469-.203 2.107-.609a3.8 3.8 0 001.437-1.645l4.184.304c-.511 1.524-1.47 2.743-2.874 3.657-1.406.914-3.024 1.371-4.854 1.371-1.682 0-3.151-.345-4.407-1.036a7.317 7.317 0 01-2.938-2.956c-.703-1.28-1.054-2.762-1.054-4.448zm12.135-1.524c-.15-1.32-.564-2.285-1.246-2.895-.68-.63-1.511-.944-2.49-.944-1.128 0-2.044.335-2.746 1.005-.703.67-1.14 1.615-1.31 2.834h7.792zm-19.03-2.895c.68.549 1.106 1.31 1.277 2.286l4.215-.214c-.15-1.239-.586-2.315-1.31-3.23-.723-.914-1.66-1.615-2.81-2.102-1.128-.508-2.373-.762-3.736-.762-1.682 0-3.15.345-4.407 1.036a7.316 7.316 0 00-2.938 2.956c-.702 1.28-1.053 2.762-1.053 4.448 0 1.687.35 3.17 1.053 4.45a7.316 7.316 0 002.938 2.955c1.256.69 2.725 1.036 4.407 1.036 1.405 0 2.682-.254 3.832-.762 1.15-.528 2.087-1.27 2.81-2.224.724-.955 1.16-2.072 1.31-3.352l-4.248-.183c-.148 1.077-.564 1.91-1.245 2.499-.681.569-1.501.853-2.459.853-1.32 0-2.342-.457-3.066-1.371-.723-.914-1.085-2.214-1.085-3.9 0-1.687.362-2.987 1.085-3.9.724-.915 1.746-1.372 3.066-1.372.916 0 1.703.284 2.363.853zM41.614 5.484h3.804l.11 3.108c.27-.88.645-1.563 1.126-2.05.697-.705 1.67-1.058 2.916-1.058h1.553v3.327H49.54c-.888 0-1.617.12-2.188.363-.549.242-.972.625-1.267 1.15-.275.523-.412 1.189-.412 1.995v9.315h-4.058V5.484zM24.07 9.111c-.702 1.28-1.053 2.762-1.053 4.448 0 1.687.35 3.17 1.053 4.45a7.316 7.316 0 002.938 2.955c1.256.69 2.725 1.036 4.407 1.036 1.831 0 3.45-.457 4.854-1.371 1.405-.914 2.363-2.133 2.874-3.657l-4.183-.304a3.8 3.8 0 01-1.437 1.645 3.848 3.848 0 01-2.108.61c-1.213 0-2.182-.376-2.906-1.128-.702-.772-1.096-1.828-1.181-3.169h12.039v-.945c-.021-1.848-.383-3.412-1.086-4.692-.703-1.28-1.65-2.245-2.842-2.895-1.193-.65-2.534-.975-4.024-.975-1.682 0-3.15.345-4.407 1.036a7.316 7.316 0 00-2.938 2.956zm9.836.03c.681.61 1.096 1.575 1.245 2.895H27.36c.17-1.219.607-2.163 1.31-2.834.702-.67 1.618-1.005 2.746-1.005.98 0 1.81.315 2.491.944z\"></path>\n  </g>\n</svg>","comp":{"iconS":1.0,"iconRest":1,"iconGrow":0,"wordS":1.0789,"wordZ":1,"echoX":1.0087,"originX":0,"note":0,"orb":[0.0254,-0.019]}}};
  const LIQUID_GLASS_FS = "#version 300 es\nprecision highp float;\nin vec2 vUV;\nout vec4 outColor;\nuniform vec2 uRes;\nuniform float uTime;\nuniform vec2 uPointer;\n\nfloat hash12(vec2 p) {\n  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);\n}\n\nfloat vnoise(vec2 p) {\n  vec2 i = floor(p), f = fract(p);\n  f = f * f * (3.0 - 2.0 * f);\n  return mix(\n    mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),\n    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),\n    f.y\n  );\n}\n\nfloat fbm(vec2 p) {\n  float v = 0.0, a = 0.5;\n  mat2 m = mat2(0.80, -0.60, 0.60, 0.80);\n  for (int i = 0; i < 4; i++) {\n    v += a * vnoise(p);\n    p = m * p * 2.03 + vec2(11.3, 5.7);\n    a *= 0.5;\n  }\n  return v;\n}\n\n// 晶莹微气泡（沿流线缓慢滑行，带透明折射暗边与针尖白高光）\nvec2 evalBubbles(float s, float u, float t) {\n  float darkRing = 0.0;\n  float glint = 0.0;\n  for (int i = 0; i < 20; i++) {\n    float fi = float(i);\n    float spd = 0.028 + 0.020 * fract(sin(fi * 31.7) * 193.1);\n    float bs = fract(fract(sin(fi * 17.3) * 437.5) + t * spd);\n    float bu = (mod(fi, 3.0) < 2.0)\n      ? mix(0.24, 0.82, fract(sin(fi * 91.3) * 283.7))\n      : mix(-0.52, -0.10, fract(sin(fi * 73.1) * 157.9));\n    float br = mix(0.007, 0.019, fract(sin(fi * 53.9) * 127.3));\n    vec2 dp = vec2((s - bs) * 2.45, (u - bu) * 0.44);\n    float d = length(dp);\n    float fade = smoothstep(0.08, 0.20, bs) * (1.0 - smoothstep(0.76, 0.90, bs));\n    float ring = exp(-pow((d - br) / (br * 0.24), 2.0)) * fade;\n    float dotHL = exp(-pow(length(dp - vec2(-br * 0.34, br * 0.34)) / (br * 0.34), 2.0)) * fade;\n    darkRing += ring * 0.72;\n    glint += dotHL * 0.95;\n  }\n  return vec2(darkRing, glint);\n}\n\nvoid main() {\n  vec2 uv = vUV;\n  float t = uTime;\n  vec2 ptr = (uPointer - 0.5) * 0.022;\n\n  // ========== 1. 精确对齐参考图的对数螺旋巨弧坐标（完整收进画布、右端圆润内卷） ==========\n  // 空洞圆心定位在 (0.63, 0.09)，保证右弯完整落在 x ≈ 0.96 以内，顶冠在 y ≈ 0.87\n  vec2 eye = vec2(0.62, 0.07) + ptr * 0.45;\n  vec2 dVec = (uv - eye) * vec2(1.58, 1.06);\n\n  float angRaw = atan(dVec.y, dVec.x);\n  float ang = (angRaw < -1.10) ? (angRaw + 6.2831853) : angRaw;\n  float r = length(dVec);\n\n  // s ∈ [0, 1]：0 = 左下起势 (ang ≈ 3.30) → 0.48 = 顶冠 (ang ≈ 1.65) → 0.82 = 右外弧 → 1.0 = 右下卷头\n  float s = clamp((3.32 - ang) / 3.55, 0.0, 1.0);\n\n  // 柔和的液态巨弧慢速波动（整道玻璃弧缓慢舒展呼吸）\n  float waveS = 0.018 * sin(t * 0.44 - s * 4.2) + 0.010 * cos(t * 0.31 - s * 2.5);\n  // 半径曲线：左下舒展斜升，顶冠高拱，右弯自然收拢并圆润内卷\n  float rCenter = 0.84 - 0.32 * smoothstep(0.0, 0.62, s)\n                - 0.26 * pow(smoothstep(0.52, 1.00, s), 1.35)\n                + waveS;\n  // 半厚度：左下紧束，中上冠丰满，右弯厚润，末端如水滴圆收\n  float rHalf = mix(0.20, 0.295, sin(clamp(s, 0.0, 1.0) * 3.14159))\n              * mix(1.0, 0.62, smoothstep(0.72, 1.0, s));\n\n  float u = (r - rCenter) / max(rHalf, 1e-4);\n\n  // 末端圆滴收尾（彻底消除切边，右端圆润收进黑底）\n  float tailT = smoothstep(0.76, 0.96, s);\n  float tailCap = length(vec2(max(0.0, (s - 0.80) / 0.14), u * 0.95));\n  float shapeD = mix(abs(u), max(abs(u), tailCap), tailT);\n  float startFade = smoothstep(-0.04, 0.06, 3.38 - ang);\n\n  // 85mm 微距浅景深羽化轮廓（外沿柔和虚焦，内部清晰通透）\n  float edgeSoft = mix(0.18, 0.32, smoothstep(0.52, 0.94, s));\n  float outerMask = (1.0 - smoothstep(1.0 - edgeSoft, 1.12, shapeD)) * startFade;\n  float coreMask  = (1.0 - smoothstep(0.72, 1.00, shapeD)) * startFade;\n\n  // ========== 2. 缓慢、清晰可见的液态流动场（层流剪切 + 黏稠涡旋流淌） ==========\n  // 顺着弧线持续缓慢前涌（t 增大时，整条玻璃内部光流、彩虹丝、蓝紫水纹缓缓从左下流向右上再卷入右端）\n  float fSlow = s * 4.2 - t * 0.36;\n  float fMed  = s * 7.6 - t * 0.54;\n  float fFast = s * 11.8 - t * 0.72;\n  // 双层流体域扭曲：形成类似真实厚透明液体流淌的丝滑脉动\n  vec2 flowCoord = vec2(s * 3.6 - t * 0.26, u * 2.4);\n  float n1 = fbm(flowCoord);\n  float n2 = fbm(flowCoord * 1.85 + vec2(n1 * 1.4 - t * 0.18, 2.3));\n  float uf = u + 0.065 * sin(fSlow + u * 2.4)\n               + 0.036 * cos(fMed - u * 3.5)\n               + 0.16 * (n2 - 0.5);\n\n  // 沿弧线缓缓滑过的明亮液态光团（让「缓慢流动起来」一眼极其迷人！）\n  float lightPacket1 = 0.5 + 0.5 * sin(s * 5.2 - t * 0.58 + n1 * 2.5);\n  float lightPacket2 = 0.5 + 0.5 * cos(s * 3.4 - t * 0.38 - u * 1.8);\n\n  // ========== 3. 1:1 对照参考图的吹制玻璃光学着色（绝不发粉发灰！） ==========\n  vec3 cBlack    = vec3(0.004, 0.008, 0.025);\n  vec3 cDeepBlue = vec3(0.05, 0.14, 0.92);\n  vec3 cCobalt   = vec3(0.14, 0.30, 1.00);\n  vec3 cViolet   = vec3(0.46, 0.22, 1.00);\n  vec3 cCyan     = vec3(0.06, 0.88, 1.00);\n  vec3 cEmerald  = vec3(0.06, 0.88, 0.44);\n  vec3 cLemon    = vec3(1.00, 0.92, 0.24);\n  vec3 cOrange   = vec3(1.00, 0.40, 0.02);\n  vec3 cRuby     = vec3(0.98, 0.08, 0.04);\n  vec3 cPearl    = vec3(0.96, 0.99, 1.00);\n\n  // 3A. 浓郁清澈的电光宝蓝 / 钴紫玻璃核心体（参考图中腹最具代表性的饱满蓝紫）\n  vec3 col = mix(cDeepBlue, cCobalt, 0.45 + 0.45 * lightPacket1);\n  // 随流动缓缓漂移的矢车菊紫与冰青液流\n  float cyanRibbon = exp(-pow((uf + 0.16 + 0.07 * sin(fSlow)) / 0.20, 2.0));\n  float vioRibbon  = exp(-pow((uf + 0.02 + 0.06 * cos(fMed)) / 0.28, 2.0));\n  col = mix(col, cViolet, 0.34 * vioRibbon * (0.6 + 0.4 * lightPacket2));\n  col = mix(col, cCyan,   0.64 * cyanRibbon * (0.65 + 0.35 * lightPacket1));\n\n  // 3B. 高对比深黑玻璃折射暗沟（必须压黑基底，后续彩虹才纯正鲜艳不发粉！）\n  float darkChannel1 = exp(-pow((uf - 0.38 + 0.03 * sin(fSlow)) / 0.16, 2.0)) * (1.0 - smoothstep(0.48, 0.72, s));\n  float darkChannel2 = exp(-pow((uf - 0.10 + 0.03 * cos(fMed)) / 0.055, 2.0)) * smoothstep(0.0, 0.18, s) * (1.0 - smoothstep(0.68, 0.90, s));\n  float darkChannel3 = exp(-pow((uf + 0.42 + 0.03 * sin(fSlow)) / 0.060, 2.0)) * smoothstep(0.14, 0.86, s);\n  float outerDark    = exp(-pow((uf - 0.78) / 0.14, 2.0)) * (1.0 - smoothstep(0.46, 0.72, s));\n  col = mix(col, cBlack, clamp(darkChannel1 * 0.92 + darkChannel2 * 0.82 + darkChannel3 * 0.76 + outerDark * 0.85, 0.0, 0.96));\n\n  // 3C. 参考图左上至顶冠最惊艳的「纯粹炽热彩虹色散流带」（压黑基底后叠加，绝不混成粉白！）\n  float rainbowEnv = smoothstep(0.0, 0.12, s) * (1.0 - smoothstep(0.50, 0.72, s));\n  float rCenterU = 0.44 + 0.045 * sin(fSlow * 0.95);\n  float dr = (uf - rCenterU) / 0.088;\n\n  // 纯粹物理光谱顺序（对照参考图：里侧炽红橙 → 明黄白金 → 翠绿 → 清澈冰青 → 外沿深蓝绿）\n  float wRuby   = exp(-pow((dr + 0.85) / 0.42, 2.0));\n  float wOrange = exp(-pow((dr + 0.32) / 0.42, 2.0));\n  float wYellow = exp(-pow((dr - 0.18) / 0.44, 2.0));\n  float wGreen  = exp(-pow((dr - 0.78) / 0.52, 2.0));\n  float wCyan   = exp(-pow((dr - 1.42) / 0.70, 2.0));\n  float fireFlow = 0.82 + 0.32 * (0.5 + 0.5 * sin(fMed * 0.9 - dr * 1.1));\n\n  // 用纯黑底取代蓝底再叠彩虹，保证红是正红、橙是炽橙、黄是明黄、绿是翠绿！\n  float prismCoverage = clamp((wRuby + wOrange + wYellow + wGreen + wCyan) * 0.82, 0.0, 1.0) * rainbowEnv;\n  col = mix(col, cBlack, prismCoverage * 0.88);\n  vec3 prismFire = cRuby    * wRuby   * 1.15\n                 + cOrange  * wOrange * 1.25\n                 + cLemon   * wYellow * 1.35\n                 + cEmerald * wGreen  * 1.05\n                 + cCyan    * wCyan   * 1.00;\n  col += prismFire * rainbowEnv * fireFlow;\n\n  // 外沿半透明翡翠绿青玻璃边（参考图最左外侧那抹极通透的青绿微距光）\n  float outerTeal = exp(-pow((uf - 0.82 + 0.025 * cos(fSlow)) / 0.11, 2.0)) * (1.0 - smoothstep(0.42, 0.70, s));\n  col += mix(cEmerald, cCyan, 0.55 + 0.35 * sin(fMed)) * outerTeal * 0.72;\n\n  // 3D. 5 条纤细锐利的吹制玻璃弯曲高光丝（随流动缓缓滑动闪烁）\n  float st1 = exp(-pow((uf - 0.24 + 0.028 * sin(fMed)) / 0.020, 2.0)) * (0.65 + 0.35 * sin(fFast));\n  float st2 = exp(-pow((uf + 0.04 + 0.032 * cos(fSlow)) / 0.024, 2.0)) * (0.60 + 0.40 * lightPacket1);\n  float st3 = exp(-pow((uf + 0.30 + 0.026 * sin(fMed)) / 0.022, 2.0)) * smoothstep(0.10, 0.86, s);\n  float st4 = exp(-pow((uf + 0.58 + 0.022 * cos(fSlow)) / 0.028, 2.0)) * smoothstep(0.06, 0.82, s);\n  float st5 = exp(-pow((uf + 0.82 + 0.018 * sin(fMed)) / 0.034, 2.0)) * smoothstep(0.04, 0.78, s);\n  col += vec3(1.00, 0.98, 0.90) * st1 * 0.75 * (1.0 - 0.4 * smoothstep(0.55, 0.90, s));\n  col += vec3(0.70, 0.95, 1.00) * st2 * 0.56;\n  col += vec3(0.85, 0.98, 1.00) * st3 * 0.58;\n  col += vec3(0.55, 0.90, 1.00) * st4 * 0.64;\n  col += vec3(0.28, 0.76, 1.00) * st5 * 0.48;\n\n  // 3E. 左下起势处的晶白冰青与暖金反光主束（参考图左下角清亮透明感）\n  float leftWhite = (1.0 - smoothstep(0.14, 0.42, s)) * exp(-pow((uf - 0.04 + 0.03 * sin(fSlow)) / 0.13, 2.0));\n  col = mix(col, cPearl, clamp(leftWhite * 0.84, 0.0, 0.88));\n  float leftAmber = (1.0 - smoothstep(0.10, 0.36, s)) * exp(-pow((uf - 0.28) / 0.10, 2.0));\n  col = mix(col, mix(cOrange, cLemon, 0.55), clamp(leftAmber * 0.75, 0.0, 0.78));\n\n  // 3F. 右上冠至右弯的大片清透珠光乳白 + 暖柠檬金 + 柔和珊瑚红（参考图右侧灵魂！）\n  float crownS = smoothstep(0.36, 0.74, s) * (1.0 - smoothstep(0.90, 1.00, s));\n  float crownU = exp(-pow((uf - 0.32 + 0.07 * sin(fSlow)) / 0.42, 2.0));\n  float pearlAmt = crownS * crownU * (0.82 + 0.18 * lightPacket2);\n  col = mix(col, cPearl, clamp(pearlAmt * 0.92, 0.0, 0.94));\n\n  // 右侧外弯柔和流动的暖柠檬金 & 浅珊瑚红边晕（先压暗蓝通道再着暖金，绝不发粉灰）\n  float rightArc = smoothstep(0.52, 0.88, s);\n  float lemonBand = exp(-pow((uf - 0.56 + 0.05 * cos(fSlow)) / 0.22, 2.0)) * rightArc;\n  float coralEdge = exp(-pow((uf - 0.80 + 0.03 * sin(fMed)) / 0.15, 2.0)) * smoothstep(0.58, 0.94, s);\n  col = mix(col, vec3(1.00, 0.92, 0.38), clamp(lemonBand * 0.82, 0.0, 0.86));\n  col = mix(col, vec3(0.98, 0.32, 0.28), clamp(coralEdge * 0.62, 0.0, 0.68));\n\n  // 右端内卷水滴头的深钴蓝+炽金绿柔光（圆润饱满收进纯黑空腔）\n  float hookZone = smoothstep(0.68, 0.96, s);\n  float hookBlue = exp(-pow((uf + 0.16) / 0.24, 2.0)) * hookZone;\n  float hookGold = exp(-pow((uf + 0.52) / 0.28, 2.0)) * hookZone;\n  col = mix(col, cDeepBlue, hookBlue * 0.58);\n  col = mix(col, vec3(1.00, 0.82, 0.28), clamp(hookGold * 0.65, 0.0, 0.72));\n\n  // 3G. 随流缓慢漂移的晶莹玻璃微气泡\n  vec2 bub = evalBubbles(s, uf, t);\n  col *= (1.0 - bub.x * 0.42 * coreMask);\n  col += vec3(0.98, 1.00, 1.00) * bub.y * coreMask * 0.92;\n\n  // 主体应用浅景深轮廓\n  vec3 archCol = col * outerMask;\n  float softRim = max(0.0, outerMask - coreMask * 0.86);\n  archCol += mix(vec3(0.12, 0.58, 1.00), vec3(0.96, 0.46, 0.42), smoothstep(0.52, 0.90, s)) * softRim * 0.22;\n\n  // ========== 4. 中下方柔焦清亮珠光次生液池（移至中左下方，右下方保留纯粹深黑空腔！） ==========\n  vec2 pPool = uv - vec2(0.43 + 0.025 * sin(t * 0.30), 0.12 + 0.018 * cos(t * 0.24));\n  mat2 rPool = mat2(0.86, 0.51, -0.51, 0.86);\n  vec2 qPool = rPool * pPool;\n  float dPool = length(qPool / vec2(0.20, 0.14));\n  float mPool = exp(-dPool * dPool * 1.65);\n  float wPool = 0.5 + 0.5 * sin(qPool.x * 9.0 - t * 0.45);\n  vec3 poolCol = mix(vec3(0.20, 0.64, 1.00), vec3(0.94, 0.98, 1.00), exp(-dPool * dPool * 2.2)) * 0.85\n               + vec3(0.24, 0.86, 0.88) * exp(-pow(length((uv - vec2(0.56, 0.30)) / vec2(0.12, 0.055)), 2.0)) * (0.45 + 0.15 * wPool)\n               + vec3(1.00, 0.70, 0.38) * exp(-pow(length((uv - vec2(0.46, 0.10)) / vec2(0.11, 0.08)), 2.0)) * 0.42;\n  // 右下方空腔绝对纯净纯黑\n  float voidHole = exp(-pow(length((uv - vec2(0.73, 0.06)) / vec2(0.24, 0.18)), 2.0));\n  vec3 bgPool = poolCol * mPool * (1.0 - voidHole * 0.98);\n\n  vec3 finalCol = mix(bgPool, archCol, clamp(outerMask * 1.06, 0.0, 1.0));\n  finalCol += bgPool * (1.0 - coreMask) * 0.22;\n\n  // 轻度高光收束（保持高对比红橙金绿青蓝与奶油珠光白，绝不压灰）\n  finalCol = finalCol / (1.0 + finalCol * 0.24);\n  finalCol = pow(max(finalCol, 0.0), vec3(0.96));\n\n  // 四周极轻羽化融进 #0b0b0d\n  float fadeL = smoothstep(0.0, 0.05, uv.x);\n  float fadeT = smoothstep(0.0, 0.06, 1.0 - uv.y);\n  finalCol *= fadeL * fadeT;\n\n  float lum = max(finalCol.r, max(finalCol.g, finalCol.b));\n  float d = (hash12(gl_FragCoord.xy) + hash12(gl_FragCoord.xy + 19.7) - 1.0) / 255.0;\n  finalCol += d * smoothstep(0.004, 0.025, lum);\n\n  outColor = vec4(clamp(finalCol, 0.0, 1.0), 1.0);\n}\n";

  const FULLSCREEN_VERT = `#version 300 es
out vec2 vUV;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUV = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

  function compileProgram(gl, fsSrc) {
    const mk = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(s) || 'shader compile error');
      }
      return s;
    };
    const p = gl.createProgram();
    gl.attachShader(p, mk(gl.VERTEX_SHADER, FULLSCREEN_VERT));
    gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(p) || 'program link error');
    }
    return p;
  }

  // ==================== 1. 局部 3D 液态金属玻璃氛围屏保（lm08 右下角 1/4） ====================
  function createLiquidGlass(canvas) {
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    });
    if (!gl) return null;
    const prog = compileProgram(gl, LIQUID_GLASS_FS);
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uPointer = gl.getUniformLocation(prog, 'uPointer');

    canvas.width = 1440;
    canvas.height = 810;

    function draw(t, px = 0.5, py = 0.5) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uPointer, px, py);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    draw(0.0, 0.5, 0.5);
    return { gl, canvas, draw };
  }

  // ==================== 2. 形状距离场（logo.js） ====================
  const ICON_SLOT = { w: 305, h: 390 };
  const WORD_SLOT = { w: 722, h: 160 };
  const SDF_K = 4, SDF_PAD = 24, MAX_SIDE = 1600;

  function mkCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function svgSized(text) {
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
    const el = doc.documentElement;
    const vb = (el.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
    let w = parseFloat(el.getAttribute('width')), h = parseFloat(el.getAttribute('height'));
    if (vb.length === 4 && vb[2] > 0 && vb[3] > 0) { w = vb[2]; h = vb[3]; }
    if (!(w > 0 && h > 0)) { w = 512; h = 512; }
    if (vb.length !== 4) el.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const k = MAX_SIDE / Math.max(w, h);
    el.setAttribute('width', String(Math.round(w * k)));
    el.setAttribute('height', String(Math.round(h * k)));
    return new XMLSerializer().serializeToString(el);
  }

  async function readSvgShape(svgText) {
    const svg = svgSized(svgText);
    const im = new Image();
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    await im.decode();
    const w = im.naturalWidth || 512, h = im.naturalHeight || 512;
    const k = Math.min(1, MAX_SIDE / Math.max(w, h));
    const W = Math.max(1, Math.round(w * k)), H = Math.max(1, Math.round(h * k));
    const c = mkCanvas(W, H), x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(im, 0, 0, W, H);
    const d = x.getImageData(0, 0, W, H).data;
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) {
      for (let X = 0; X < W; X++) {
        if (d[(y * W + X) * 4 + 3] > 96) {
          if (X < x0) x0 = X; if (X > x1) x1 = X;
          if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
      }
    }
    const bw = Math.max(1, x1 - x0 + 1), bh = Math.max(1, y1 - y0 + 1);
    const out = mkCanvas(bw, bh), ox = out.getContext('2d');
    const oi = ox.createImageData(bw, bh);
    for (let y = 0; y < bh; y++) {
      for (let X = 0; X < bw; X++) {
        const j = (y * bw + X) * 4;
        oi.data[j] = oi.data[j + 1] = oi.data[j + 2] = 255;
        oi.data[j + 3] = d[((y + y0) * W + (X + x0)) * 4 + 3];
      }
    }
    ox.putImageData(oi, 0, 0);
    return { canvas: out, w: bw, h: bh, aspect: bw / bh };
  }

  async function readDataUrlShape(dataUrl) {
    const im = new Image();
    im.src = dataUrl;
    await im.decode();
    const W = im.naturalWidth, H = im.naturalHeight;
    const c = mkCanvas(W, H), x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(im, 0, 0, W, H);
    return { canvas: c, w: W, h: H, aspect: W / H };
  }

  function boxBlur(a, W, H, r, passes) {
    const t = new Float32Array(a.length);
    let s = a, o = t;
    const run = (src, dst, n, step, lines, lineStep) => {
      for (let l = 0; l < lines; l++) {
        const b = l * lineStep;
        let sum = 0;
        for (let i = -r; i <= r; i++) sum += src[b + Math.max(0, Math.min(n - 1, i)) * step];
        for (let i = 0; i < n; i++) {
          dst[b + i * step] = sum / (2 * r + 1);
          sum += src[b + Math.min(n - 1, i + r + 1) * step] - src[b + Math.max(0, i - r) * step];
        }
      }
    };
    for (let p = 0; p < passes; p++) {
      run(s, o, W, 1, H, W);
      run(o, s, H, W, W, 1);
    }
    return s;
  }

  function edt(mask, W, H) {
    const INF = 1e12, f = new Float64Array(W * H);
    for (let i = 0; i < f.length; i++) f[i] = mask[i] ? INF : 0;
    const N = Math.max(W, H), v = new Int32Array(N), z = new Float64Array(N + 1), g = new Float64Array(N), o = new Float64Array(N);
    const one = (n, get, set) => {
      for (let q = 0; q < n; q++) g[q] = get(q);
      let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
      for (let q = 1; q < n; q++) {
        let s;
        do {
          const p = v[k];
          s = ((g[q] + q * q) - (g[p] + p * p)) / (2 * q - 2 * p);
        } while (s <= z[k] && --k >= 0);
        k++; v[k] = q; z[k] = s; z[k + 1] = INF;
      }
      k = 0;
      for (let q = 0; q < n; q++) {
        while (z[k + 1] < q) k++;
        const p = v[k];
        o[q] = (q - p) * (q - p) + g[p];
      }
      for (let q = 0; q < n; q++) set(q, o[q]);
    };
    for (let x = 0; x < W; x++) one(H, y => f[y * W + x], (y, val) => { f[y * W + x] = val; });
    for (let y = 0; y < H; y++) one(W, x => f[y * W + x], (x, val) => { f[y * W + x] = val; });
    for (let i = 0; i < f.length; i++) f[i] = Math.sqrt(f[i]);
    return f;
  }

  function makeSDF(shape, slot) {
    const W = (slot.w + SDF_PAD * 2) * SDF_K;
    const H = (slot.h + SDF_PAD * 2) * SDF_K;
    const c = mkCanvas(W, H), x = c.getContext('2d', { willReadFrequently: true });
    const s = Math.min(slot.w / shape.w, slot.h / shape.h);
    const dw = shape.w * s, dh = shape.h * s;
    x.imageSmoothingQuality = 'high';
    x.drawImage(shape.canvas, (W - dw * SDF_K) / 2, (H - dh * SDF_K) / 2, dw * SDF_K, dh * SDF_K);
    const px = x.getImageData(0, 0, W, H).data;
    const a = new Float32Array(W * H);
    for (let i = 0; i < a.length; i++) a[i] = px[i * 4 + 3] / 255;
    const big = boxBlur(a, W, H, 2, 3);
    const inside = new Uint8Array(W * H), outside = new Uint8Array(W * H);
    for (let i = 0; i < big.length; i++) {
      inside[i] = big[i] > 0.5 ? 1 : 0;
      outside[i] = 1 - inside[i];
    }
    const dIn = edt(inside, W, H), dOut = edt(outside, W, H);
    const sd = new Float32Array(W * H);
    for (let y = 0; y < H; y++) {
      for (let X = 0; X < W; X++) {
        const i = y * W + X, d = dOut[i] - dIn[i];
        if (Math.abs(d) < 2.5 && X > 0 && y > 0 && X < W - 1 && y < H - 1) {
          const gx = (big[i + 1] - big[i - 1]) / 2;
          const gy = (big[i + W] - big[i - W]) / 2;
          sd[i] = (big[i] - 0.5) / (Math.hypot(gx, gy) + 1e-6);
        } else {
          sd[i] = -d;
        }
      }
    }
    const out = boxBlur(sd, W, H, 1, 3);
    for (let i = 0; i < out.length; i++) out[i] /= SDF_K;
    return { sdf: out, W, H };
  }

  // ==================== 3. 共享单 WebGL2 多品牌实时渲染核心 ====================
  const TRV0 = [1.45, 1.54, 1.72, .36, -.08, .02, 40.0, .95, 2.5, .0035, 1.0, .5, .3, .35, 6.0, .6, .38, .5, .55, .45, 1, 1, .5, 1, .012, .3, 2.0, 2.3, 1.43, 0, 1.1, 1.74, 1.88, .6, 0, 0, 0, 0, 0, 0, 0, 1.01, 2.45, 3.12, .16, .06, .10, .06, .0338, 2.95, 3.12, 0, .72, .05, -.0074, .12, 2.06, .45, 1.0, 3.03, 2.0, 0, 0, 0];
  const D0 = { 0: .001, 1: .085, 2: .25, 3: .6, 4: 1.2, 5: 6.0, 6: 10.0, 7: 12.0, 8: .81, 9: .86, 10: .90, 11: .35, 12: .10, 13: .06, 14: .6, 15: 1.0, 16: 6.0, 17: .12, 18: 36.0, 19: 1.1, 20: .025, 21: 14.0, 22: 13.0, 23: 1.3, 24: .02, 25: 150.0, 26: 2.0, 27: .010, 28: .022, 29: .10, 30: .12, 31: .35, 32: 1.5, 33: .02, 34: .03, 35: .5, 36: 1.2, 37: .10, 38: .08, 39: .8, 40: 0.0, 41: .58, 42: .0, 43: .012, 44: .06, 45: 1.0, 46: 0.0, 47: 1.5, 48: 18.0, 49: 22.0, 50: 6.0, 51: 1.0, 52: 0.5, 53: 3.0, 54: 0.5, 55: .0035, 56: .004, 57: .006, 58: 90.0, 59: 1.0, 64: .07, 65: 0.0, 66: -0.2, 67: 1.0, 68: .047, 69: .06, 70: 1.0, 71: .105, 72: .20, 73: .2, 74: .3, 75: 0.0, 76: 585.0, 77: 20.0, 78: .55, 79: 1.0, 80: .80, 81: -1.0, 82: .045, 83: .025, 84: .05, 85: .25, 86: .35, 87: 40.0, 88: .3, 89: .3, 60: 48.0, 61: .14, 62: 1.80, 63: .25, 90: .45, 91: .12, 92: .3, 93: .1, 94: .02, 95: .006 };
  const EARLY_M = [[1.48, 10.0], [1.54, 6.5], [1.585, 7.0], [1.627, 3.68], [1.67, 2.17], [1.71, 1.86], [1.75, 1.65], [1.79, 1.5], [1.835, 1.21], [1.88, 1.12], [1.92, 1.0], [1.96, .92], [2.0, .80], [2.04, .73], [2.11, .68], [2.75, .68]];
  const BEATS = [0.22, 0.49, 0.70, 0.84, 0.99, 1.08, 1.15, 1.28, 1.61, 1.74, 1.88, 2.01];
  const TROUGH = 2.04;

  const accFS = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D cur, prev; uniform int first; uniform float wgt;
void main(){ ivec2 q=ivec2(gl_FragCoord.xy); vec3 s=first==1?vec3(0):texelFetch(prev,q,0).rgb; o=vec4(s+texelFetch(cur,q,0).rgb*wgt,1); }`;
  const blurFS = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D src; uniform vec2 dir;
void main(){ vec3 c=vec3(0); float tw=0.; for(int i=-12;i<=12;i++){ float w=exp(-float(i*i)/32.); c+=texture(src,vUV+dir*float(i)).rgb*w; tw+=w; } o=vec4(c/tw,1); }`;
  const compFS = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D scene, bloom, bloom2; uniform float t, k0, k1, k2, expo, knee, wmax;
vec3 srgb(vec3 c){ return mix(c*12.92, 1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055, step(vec3(.0031308),c)); }
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){
  vec3 c=texture(scene,vUV).rgb*expo;
  vec3 over=max(c-knee,0.); c=min(c,vec3(knee))+(wmax-knee)*(1.-exp(-over/(wmax-knee)));
  float b=k0+k1*(1.-smoothstep(1.05,1.35,t))+k2*smoothstep(1.48,1.55,t)*(1.-smoothstep(1.85,2.1,t));
  c+=(texture(bloom,vUV).rgb*.7+texture(bloom2,vUV).rgb*.3)*b;
  vec3 s=srgb(max(c,vec3(0)));
  float lum = max(s.r, max(s.g, s.b));
  float gate = smoothstep(0.006, 0.028, lum);
  vec2 px=gl_FragCoord.xy; float d=(h(px)+h(px+17.3)-1.)/255.;
  o=vec4(clamp(s * gate + d * gate, 0.0, 1.0), 1.0);
}`;

  let sharedInstance = null;

  // 这一页现在是否在显示。翻页模式下只有当前页算；翻页系统（KitDeck）要等整页加载完才启动、才给 <html> 加 deck，
  // 在那之前不能当成「所有页都在显示」，否则第 41、42 页会在封面阶段就抢着加载 5 个品牌，每个卡主线程约 1 秒
  const T_LOAD = performance.now();
  function deckPending() {
    const de = document.documentElement;
    if (de.classList.contains('deck') || !global.KitDeck || global.KitDeck.current) return false;
    const q = new URLSearchParams(location.search);
    if (q.has('print') || q.has('figma') || q.has('scroll') || de.classList.contains('morph-deck')) return false;   // 这些模式不翻页，所有页都显示
    return performance.now() - T_LOAD < 20000;   // 兜底：翻页系统 20 秒还没启动，就按非翻页模式处理
  }
  function pageVisible(pg) {
    if (!pg) return true;
    if (document.documentElement.classList.contains('deck')) return pg.classList.contains('on');
    return !deckPending();
  }

  function createSharedRenderer() {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    });
    if (!gl || !gl.getExtension('EXT_color_buffer_float')) return null;
    gl.getExtension('OES_texture_float_linear');
    // 浏览器没用显卡、在用软件渲染（硬件加速被关、显卡驱动出问题、远程桌面 / 虚拟机等）时，渲染器名称会是下面这些。
    // 这种情况一帧要慢 6–7 倍（1440×810 约 200ms），一开始就用最省的方式画，不用等自适应慢慢降
    const dbgInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererName = dbgInfo ? String(gl.getParameter(dbgInfo.UNMASKED_RENDERER_WEBGL)) : '';
    const software = /SwiftShader|Basic Render|llvmpipe|softpipe|software/i.test(rendererName);

    const LOOK0 = new Float32Array(96);
    for (const [k, v] of Object.entries(D0)) LOOK0[+k] = v;
    for (const [k, v] of Object.entries(LOOK_DATA)) LOOK0[+k] = v;
    const LOOK = LOOK0.slice(), TRV = new Float32Array(TRV0);

    const tex = (w, h, ifmt, fmt, type, data, filter = gl.LINEAR) => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, data);
      return t;
    };
    const target = (w, h, f32 = false) => {
      const t = f32 ? tex(w, h, gl.RGBA32F, gl.RGBA, gl.FLOAT, null, gl.NEAREST)
                    : tex(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, null);
      const f = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      return { t, f, w, h };
    };
    const free = o => { if (o) { gl.deleteTexture(o.t); gl.deleteFramebuffer(o.f); } };
    const pass = (p, out) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, out ? out.f : null);
      gl.viewport(0, 0, out ? out.w : canvas.width, out ? out.h : canvas.height);
      gl.useProgram(p);
    };
    const bind = (p, name, t, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.uniform1i(gl.getUniformLocation(p, name), unit);
    };
    const U = (p, n) => gl.getUniformLocation(p, n);

    const material = compileProgram(gl, R2_GLSL);
    const acc = compileProgram(gl, accFS);
    const blur = compileProgram(gl, blurFS);
    const comp = compileProgram(gl, compFS);

    const wn = (() => {
      const g = (l, c, w) => Math.exp(-0.5 * ((l - c) / w) ** 2);
      const s = [0, 0, 0];
      for (let i = 0; i < 3000; i++) {
        const l = 400 + 300 * (i + 0.5) / 3000;
        const c = [g(l, 615, 30), g(l, 528, LOOK0[87]), g(l, 470, 26)];
        for (let k = 0; k < 3; k++) s[k] += c[k];
      }
      return s.map(v => 3000 / v);
    })();

    let curW = 0, curH = 0;
    let scene, accA, accB, blA, blB, bl2A, bl2B;
    function ensureSize(w, h) {
      if (w === curW && h === curH) return;
      [scene, accA, accB, blA, blB, bl2A, bl2B].forEach(free);
      curW = w; curH = h;
      canvas.width = w; canvas.height = h;
      scene = target(w, h);
      accA = target(w, h, true); accB = target(w, h, true);
      blA = target(Math.max(1, w >> 2), Math.max(1, h >> 2)); blB = target(blA.w, blA.h);
      bl2A = target(Math.max(1, w >> 4), Math.max(1, h >> 4)); bl2B = target(bl2A.w, bl2A.h);
    }
    ensureSize(768, 432);

    const musicAt = t => {
      const x = t / MUSIC_DATA.dt, n = MUSIC_DATA.lens.length;
      if (x <= 0) return MUSIC_DATA.lens[0].slice();
      if (x >= n - 1) return MUSIC_DATA.lens[n - 1].slice();
      const i = Math.floor(x), f = x - i, a = MUSIC_DATA.lens[i], b = MUSIC_DATA.lens[i + 1];
      if (t < 1.5 && (i + 1) * MUSIC_DATA.dt >= 1.5 - 1e-9) return a.slice();
      if (t >= 1.5 && i * MUSIC_DATA.dt < 1.5 - 1e-9) return b.slice();
      return a.map((v, k) => v * (1 - f) + b[k] * f);
    };
    const endWarp = t => { const x = Math.min(1, Math.max(0, (t - 2.3) / 0.8)); return t + LOOK[89] * x * x * (3 - 2 * x); };
    const lensAt = t => [...musicAt(endWarp(t)), 0, 0, 1, 0];
    function earlyM(t) {
      const X = EARLY_M.map(e => e[0]), Y = EARLY_M.map(e => Math.log(e[1])), n = X.length;
      if (t <= X[0]) return Math.exp(Y[0] * LOOK[70]);
      if (t >= X[n - 1]) return Math.exp(Y[n - 1] * LOOK[70]);
      const h = X.slice(1).map((x, i) => x - X[i]);
      const d = h.map((hi, i) => (Y[i + 1] - Y[i]) / hi);
      const m = new Array(n); m[0] = d[0]; m[n - 1] = d[n - 2];
      for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (3 * (h[i - 1] + h[i])) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i]);
      let i = 0; while (t > X[i + 1]) i++;
      const s = (t - X[i]) / h[i], s2 = s * s, s3 = s2 * s;
      return Math.exp(((2 * s3 - 3 * s2 + 1) * Y[i] + (s3 - 2 * s2 + s) * h[i] * m[i] + (-2 * s3 + 3 * s2) * Y[i + 1] + (s3 - s2) * h[i] * m[i + 1]) * LOOK[70]);
    }
    const sstep = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
    const beatAt = t => { let b = 0; for (const o of BEATS) { const x = t - o; if (x > 0) b += (1 - Math.exp(-x / 0.025)) * Math.exp(-x / 0.12); } return b; };
    let finalL = null; const finalLens = () => finalL || (finalL = lensAt(3.3));

    // 品牌常驻 GPU 纹理缓存（切换品牌只 bindTexture，耗时 0.001ms，支持同屏多品牌 60fps 并发！）
    const brandCache = new Map();
    const brandLoading = new Map();

    async function ensureBrand(bid) {
      if (brandCache.has(bid)) return brandCache.get(bid);
      if (brandLoading.has(bid)) return brandLoading.get(bid);
      const spec = BRANDS[bid];
      if (!spec) return null;
      const p = (async () => {
        let iconShape, wordShape;
        if (spec.type === 'png') {
          [iconShape, wordShape] = await Promise.all([
            readDataUrlShape(spec.iconUrl),
            readDataUrlShape(spec.wordUrl)
          ]);
        } else {
          [iconShape, wordShape] = await Promise.all([
            readSvgShape(spec.iconSvg),
            readSvgShape(spec.wordSvg)
          ]);
        }
        const iconF = makeSDF(iconShape, ICON_SLOT);
        const wordF = makeSDF(wordShape, WORD_SLOT);
        const noteTex = tex(iconF.W, iconF.H, gl.R16F, gl.RED, gl.FLOAT, iconF.sdf);
        const wordTex = tex(wordF.W, wordF.H, gl.R16F, gl.RED, gl.FLOAT, wordF.sdf);
        const entry = { noteTex, wordTex, comp: spec.comp };
        brandCache.set(bid, entry);
        return entry;
      })();
      brandLoading.set(bid, p);
      return p;
    }

    function applyStrength(level) {
      // 克制 / 标准 / 强烈 实时调节液体折射与色散强度
      const mul = level === 'soft' ? 0.62 : level === 'strong' ? 1.38 : 1.0;
      LOOK.set(LOOK0);
      LOOK[1] = LOOK0[1] * mul;
      LOOK[2] = LOOK0[2] * mul;
      LOOK[11] = LOOK0[11] * (0.75 + 0.25 * mul);
    }

    // 自适应子帧：读 1 个像素等 GPU 画完（Chrome 的 gl.finish() 不等待），按同一帧里所有画面的 GPU 总耗时调子帧上限 1–4（1 和 4 子帧的画面平均只差约 2/255），
    // 让 Windows / 集显上也接近满帧。暂停时的精细帧（exactK）和静态 / 打印模式不受影响
    // 降分辨率兜底：只在识别为软件渲染（浏览器没用显卡）时启用，从 0.5 倍起步，按实际耗时在 0.35–1 倍之间调；画布尺寸和排版不变，由 2D 画布放大铺满。
    // 正常显卡只调子帧、始终原分辨率：整页时等 GPU 的计时会混进页面其他绘制，不够准，不能拿来降清晰度
    const SCALES = [1, 0.85, 0.72, 0.6, 0.5, 0.42, 0.35];
    let sIdx = software ? 4 : 0;
    let kCap = software ? 1 : 4, frameCost = 0, frameAtCap = false, adaptQueued = false;
    const syncPx = new Uint8Array(4);
    const isStatic = () => { try { const q = new URLSearchParams(location.search); return !!(global.Kit && global.Kit.static) || q.has('static') || q.has('print') || global.PF_STATIC === true; } catch (e) { return false; } };
    const adapt = () => {
      adaptQueued = false;
      if (frameCost > 18 && kCap > 1) kCap--;
      else if (software && kCap === 1 && frameCost > 40 && sIdx < SCALES.length - 1) sIdx++;   // 只在软件渲染时降分辨率
      else if (sIdx > 0) { if (frameCost * (SCALES[sIdx - 1] / SCALES[sIdx]) ** 2 < 30) sIdx--; }   // 先把分辨率升回来，再加子帧
      else if (frameAtCap && frameCost * (kCap + 1) / kCap < 14 && kCap < 4) kCap++;
      frameCost = 0; frameAtCap = false;
    };

    function renderBrand(entry, t, opts = {}) {
      const w = opts.w || 768, h = opts.h || 432;
      const reqK = opts.k || 4;
      // 1.42-1.75 s 中段 transShade 内部会做 3 倍色散采样，自动收敛子帧数保满帧 60fps 零卡顿
      const k0 = opts.exactK ? reqK : ((t > 1.42 && t < 1.75) ? Math.min(reqK, 2) : Math.min(reqK, 4));
      const adaptive = !opts.exactK && !isStatic();
      if (adaptive && k0 >= kCap) frameAtCap = true;
      const k = adaptive ? Math.min(k0, kCap) : k0;
      const res = opts.res || [1920, 1080];
      applyStrength(opts.strength || 'std');
      const sc = adaptive ? SCALES[sIdx] : 1;
      ensureSize(Math.max(64, Math.round(w * sc)), Math.max(36, Math.round(h * sc)));

      const S = entry.comp;
      TRV[41] = S.echoX !== undefined ? S.echoX : 1.01;
      TRV[53] = S.originX !== undefined ? S.originX : 0.0;

      const earlyUniform = ti => {
        const rw = Math.min(1, Math.max(0, (ti - 2.04) / 0.30));
        const c = sstep(1.5, 1.75, ti), orb = S.orb || [0.05, 0.17];
        const norm = 1 + (S.wordS - 1) * (1 - sstep(1.7, 2.0, ti));
        return { e: [LOOK[67], norm / earlyM(ti), orb[0] + (LOOK[68] - orb[0]) * c, orb[1] + (LOOK[69] - orb[1]) * c], w: rw * rw * (3 - 2 * rw) };
      };

      const HALF = 1 / 240;
      let a = accA, b = accB;
      for (let i = 0; i < k; i++) {
        let ti = t + ((i + 0.5) / k * 2 - 1) * HALF;
        if ((t < 1.5) !== (ti < 1.5)) ti = t < 1.5 ? 1.4999 : 1.5;
        const jit = ((i * 5) % k + 0.5) / k;
        const sub = k > 1 ? [((i * 0.7548776662) % 1) - 0.5, ((i * 0.569840291) % 1) - 0.5] : [0, 0];

        pass(material, scene);
        let lens = lensAt(ti);
        gl.uniform1f(U(material, 'uTime'), endWarp(ti));
        gl.uniform1f(U(material, 'uJit'), jit);
        gl.uniform1f(U(material, 'uBeat'), beatAt(ti));
        gl.uniform2f(U(material, 'uSub'), sub[0], sub[1]);
        const eu = earlyUniform(ti);
        if (ti >= TROUGH) { const F = finalLens(); lens = lens.map((v, idx) => v + (F[idx] - v) * eu.w); }
        lens[27] = eu.w;
        for (let j = 0; j < 7; j++) gl.uniform4fv(U(material, 'lens' + j), lens.slice(j * 4, j * 4 + 4));
        const ew = earlyUniform(1.5);
        gl.uniform4fv(U(material, 'lens7W'), ew.e);
        gl.uniform1f(U(material, 'RW'), lensAt(1.5)[0]);
        gl.uniform4fv(U(material, 'lens7'), eu.e);
        gl.uniform3fv(U(material, 'wn'), wn);
        gl.uniform1fv(U(material, 'P'), LOOK);
        gl.uniform1fv(U(material, 'TR'), TRV);
        gl.uniform1f(U(material, 'uT'), ti);
        gl.uniform1f(U(material, 'uIconS'), S.iconS);
        gl.uniform1f(U(material, 'uIconRest'), S.iconRest);
        gl.uniform1f(U(material, 'uWordZ'), S.wordZ);
        gl.uniform1f(U(material, 'uIconGrow'), S.iconGrow);
        gl.uniform1f(U(material, 'uWordS'), S.wordS);
        gl.uniform1f(U(material, 'uNote'), S.note);
        gl.uniform2f(U(material, 'uRes'), res[0], res[1]);
        gl.uniform1f(U(material, 'uPxScale'), sc);
        const vw = opts.view || [0, 0, 1, 0];
        gl.uniform4f(U(material, 'uView'), vw[0], vw[1], vw[2], vw[3] || 0);
        bind(material, 'noteSDF', entry.noteTex, 0);
        bind(material, 'wordSDF', entry.wordTex, 1);
        // 1.45–1.72 s 过渡段：红绿蓝各画一次（colorMask 只写一个通道），着色器里只留一次 baseShade，Windows 首次编译从约 24 秒降到约 2 秒
        const trw = endWarp(ti) > TRV[0] && endWarp(ti) < TRV[2];
        if (trw) {
          for (let ch = 0; ch < 3; ch++) { gl.colorMask(ch === 0, ch === 1, ch === 2, ch === 0); gl.uniform1f(U(material, 'uTrChan'), ch); gl.drawArrays(gl.TRIANGLES, 0, 3); }
          gl.colorMask(true, true, true, true);
        } else {
          gl.uniform1f(U(material, 'uTrChan'), 1);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }

        pass(acc, a);
        bind(acc, 'cur', scene.t, 0);
        bind(acc, 'prev', b.t, 1);
        gl.uniform1i(U(acc, 'first'), i === 0 ? 1 : 0);
        gl.uniform1f(U(acc, 'wgt'), 1 / k);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        [a, b] = [b, a];
      }

      const blurTo = (src, mid, dst) => {
        pass(blur, mid); bind(blur, 'src', src, 0); gl.uniform2f(U(blur, 'dir'), 1 / mid.w, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
        pass(blur, dst); bind(blur, 'src', mid.t, 0); gl.uniform2f(U(blur, 'dir'), 0, 1 / dst.h); gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      blurTo(b.t, blA, blB);
      blurTo(blB.t, bl2A, bl2B);
      pass(comp, null);
      bind(comp, 'scene', b.t, 0);
      bind(comp, 'bloom', blB.t, 1);
      bind(comp, 'bloom2', bl2B.t, 2);
      gl.uniform1f(U(comp, 't'), t);
      gl.uniform1f(U(comp, 'k0'), LOOK[42]);
      gl.uniform1f(U(comp, 'k1'), LOOK[43]);
      gl.uniform1f(U(comp, 'k2'), LOOK[44]);
      gl.uniform1f(U(comp, 'expo'), LOOK[45]);
      gl.uniform1f(U(comp, 'knee'), LOOK[78]);
      gl.uniform1f(U(comp, 'wmax'), Math.max(LOOK[80], LOOK[78] + 0.02));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function renderTo(targetCanvas, bid, t, opts = {}) {
      if (document.readyState === 'loading') return false;
      const pg = targetCanvas && targetCanvas.closest ? targetCanvas.closest('section.pg') : null;
      if (!pageVisible(pg)) return false;
      const entry = brandCache.get(bid);
      if (!entry || !targetCanvas) return false;
      const adaptive = !opts.exactK && !isStatic(), t0 = performance.now();
      renderBrand(entry, Math.min(4.0, Math.max(0.0, t)), opts);
      if (adaptive) {
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, syncPx);
        frameCost += performance.now() - t0;
        // 用 setTimeout(0) 而不是 requestAnimationFrame：同一帧里所有画面画完后马上结算这一帧。
        // 用 requestAnimationFrame 时，页面自己的循环会在结算前先画下一帧，耗时被算成两倍，画质被多降一档
        if (!adaptQueued) { adaptQueued = true; setTimeout(adapt, 0); }
      }
      const w = opts.w || 768, h = opts.h || 432;
      if (targetCanvas.width !== w || targetCanvas.height !== h) {
        targetCanvas.width = w;
        targetCanvas.height = h;
      }
      const ctx = targetCanvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(canvas, 0, 0, w, h);
      return true;
    }

    return {
      ensureBrand,
      hasBrand: (bid) => brandCache.has(bid),
      renderTo,
      quality: () => ({ renderer: rendererName, software, subframes: kCap, scale: SCALES[sIdx] })
    };
  }

  let sharedProxy = null;
  function getSharedRenderer() {
    if (sharedProxy) return sharedProxy;
    const ensureReady = () => {
      if (!sharedInstance) sharedInstance = createSharedRenderer();
      return sharedInstance;
    };
    const waitReady = () => new Promise((resolve) => {
      if (document.readyState !== 'loading') return setTimeout(resolve, 0);
      document.addEventListener('DOMContentLoaded', () => setTimeout(resolve, 0), { once: true });
    });
    sharedProxy = {
      ensureBrand(bid) {
        return waitReady().then(() => {
          const r = ensureReady();
          return r ? r.ensureBrand(bid) : null;
        });
      },
      hasBrand(bid) {
        return !!(sharedInstance && sharedInstance.hasBrand(bid));
      },
      quality() {
        return sharedInstance ? sharedInstance.quality() : null;
      },
      renderTo(targetCanvas, bid, t, opts) {
        if (document.readyState === 'loading') return false;
        const pg = targetCanvas && targetCanvas.closest ? targetCanvas.closest('section.pg') : null;
        if (!pageVisible(pg)) return false;
        const r = ensureReady();
        return r ? r.renderTo(targetCanvas, bid, t, opts) : false;
      }
    };
    return sharedProxy;
  }

  // 兼容 lm01 快捷入口（Retina 级 1440x810 高清渲染 + 中段自动降载，全程满帧不卡顿）
  function createAppleMusicPlayer(targetCanvas) {
    const shared = getSharedRenderer();
    if (!shared) return null;
    return {
      init: () => shared.ensureBrand('apple-music').then(Boolean),
      eng: {
        render(t, k = 4, exactK = false) {
          shared.renderTo(targetCanvas, 'apple-music', t, { w: 1440, h: 810, k, exactK });
        }
      }
    };
  }

  global.LensmarkLive = {
    pageVisible,
    createLiquidGlass,
    getSharedRenderer,
    createAppleMusicPlayer
  };
})(window);
;
(()=>{var kn=0,X7=1,En=2;var Tr=1,Mn=2,Et=3,We=0,CP=1,JP=2,ce=0,Mt=1,_7=2,$7=3,v9=4,Cn=5;var et=100,Un=101,In=102,Qn=103,qn=104,Yn=200,On=201,Gn=202,Wn=203,P9=204,e9=205,Rn=206,Kn=207,Bn=208,Fn=209,Vn=210,Nn=211,Jn=212,Hn=213,Zn=214,Jr=0,Hr=1,Zr=2,dt=3,Xr=4,_r=5,$r=6,vi=7,t9=0,Xn=1,_n=2,ee=0,r9=1,i9=2,n9=3,s9=4,o9=5,a9=6,z9=7;var T9=300,Re=301,tt=302,Ai=303,Si=304,br=306,Pi=1e3,Te=1001,ei=1002,lP=1003,$n=1004;var jr=1005;var gP=1006,xi=1007;var Ke=1008;var RP=1009,b9=1010,j9=1011,Ct=1012,ki=1013,te=1014,re=1015,ie=1016,Ei=1017,Mi=1018,Ut=1020,D9=35902,c9=35899,u9=1021,L9=1022,HP=1023,be=1026,Be=1027,l9=1028,Ci=1029,Fe=1030,Ui=1031;var Ii=1033,Dr=33776,cr=33777,ur=33778,Lr=33779,Qi=35840,qi=35841,Yi=35842,Oi=35843,Gi=36196,Wi=37492,Ri=37496,Ki=37488,Bi=37489,lr=37490,Fi=37491,Vi=37808,Ni=37809,Ji=37810,Hi=37811,Zi=37812,Xi=37813,_i=37814,$i=37815,v7=37816,P7=37817,e7=37818,t7=37819,r7=37820,i7=37821,n7=36492,s7=36494,o7=36495,a7=36283,z7=36284,hr=36285,T7=36286;var Vt=2300,ti=2301,Vr=2302,F7=2303,V7=2400,N7=2401,J7=2402;var vs=3200;var h9=0,Ps=1,de="",kP="srgb",Nt="srgb-linear",Jt="linear",Hv="srgb";var Nr=7680;var es=519,ts=512,rs=513,is=514,b7=515,ns=516,ss=517,j7=518,os=519,as=35044;var g9="300 es",Pe=2e3,Ht=2001;function ho(t){for(let v=t.length-1;v>=0;--v)if(t[v]>=65535)return!0;return!1}function go(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Zt(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function zs(){let t=Zt("canvas");return t.style.display="block",t}var Tn={},ft=null;function m9(...t){let v="THREE."+t.shift();ft?ft("log",v,...t):console.log(v,...t)}function Ts(t){let v=t[0];if(typeof v=="string"&&v.startsWith("TSL:")){let P=t[1];P&&P.isStackTrace?t[0]+=" "+P.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Sv(...t){t=Ts(t);let v="THREE."+t.shift();if(ft)ft("warn",v,...t);else{let P=t[0];P&&P.isStackTrace?console.warn(P.getError(v)):console.warn(v,...t)}}function xv(...t){t=Ts(t);let v="THREE."+t.shift();if(ft)ft("error",v,...t);else{let P=t[0];P&&P.isStackTrace?console.error(P.getError(v)):console.error(v,...t)}}function vt(...t){let v=t.join(" ");v in Tn||(Tn[v]=!0,Sv(...t))}function bs(t,v,P){return new Promise(function(e,r){function i(){switch(t.clientWaitSync(v,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(i,P);break;default:e()}}setTimeout(i,P)})}var js={[Jr]:Hr,[Zr]:$r,[Xr]:vi,[dt]:_r,[Hr]:Jr,[$r]:Zr,[vi]:Xr,[_r]:dt},je=class{addEventListener(v,P){this._listeners===void 0&&(this._listeners={});let e=this._listeners;e[v]===void 0&&(e[v]=[]),e[v].indexOf(P)===-1&&e[v].push(P)}hasEventListener(v,P){let e=this._listeners;return e===void 0?!1:e[v]!==void 0&&e[v].indexOf(P)!==-1}removeEventListener(v,P){let e=this._listeners;if(e===void 0)return;let r=e[v];if(r!==void 0){let i=r.indexOf(P);i!==-1&&r.splice(i,1)}}dispatchEvent(v){let P=this._listeners;if(P===void 0)return;let e=P[v.type];if(e!==void 0){v.target=this;let r=e.slice(0);for(let i=0,n=r.length;i<n;i++)r[i].call(this,v);v.target=null}}},wP=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var y7=Math.PI/180,ri=180/Math.PI;function gr(){let t=Math.random()*4294967295|0,v=Math.random()*4294967295|0,P=Math.random()*4294967295|0,e=Math.random()*4294967295|0;return(wP[t&255]+wP[t>>8&255]+wP[t>>16&255]+wP[t>>24&255]+"-"+wP[v&255]+wP[v>>8&255]+"-"+wP[v>>16&15|64]+wP[v>>24&255]+"-"+wP[P&63|128]+wP[P>>8&255]+"-"+wP[P>>16&255]+wP[P>>24&255]+wP[e&255]+wP[e>>8&255]+wP[e>>16&255]+wP[e>>24&255]).toLowerCase()}function Gv(t,v,P){return Math.max(v,Math.min(P,t))}function mo(t,v){return(t%v+v)%v}function w7(t,v,P){return(1-P)*t+P*v}function Wt(t,v){switch(v.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:case Uint8ClampedArray:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function IP(t,v){switch(v.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var f9=class f9{constructor(v=0,P=0){this.x=v,this.y=P}get width(){return this.x}set width(v){this.x=v}get height(){return this.y}set height(v){this.y=v}set(v,P){return this.x=v,this.y=P,this}setScalar(v){return this.x=v,this.y=v,this}setX(v){return this.x=v,this}setY(v){return this.y=v,this}setComponent(v,P){switch(v){case 0:this.x=P;break;case 1:this.y=P;break;default:throw new Error("THREE.Vector2: index is out of range: "+v)}return this}getComponent(v){switch(v){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+v)}}clone(){return new this.constructor(this.x,this.y)}copy(v){return this.x=v.x,this.y=v.y,this}add(v){return this.x+=v.x,this.y+=v.y,this}addScalar(v){return this.x+=v,this.y+=v,this}addVectors(v,P){return this.x=v.x+P.x,this.y=v.y+P.y,this}addScaledVector(v,P){return this.x+=v.x*P,this.y+=v.y*P,this}sub(v){return this.x-=v.x,this.y-=v.y,this}subScalar(v){return this.x-=v,this.y-=v,this}subVectors(v,P){return this.x=v.x-P.x,this.y=v.y-P.y,this}multiply(v){return this.x*=v.x,this.y*=v.y,this}multiplyScalar(v){return this.x*=v,this.y*=v,this}divide(v){return this.x/=v.x,this.y/=v.y,this}divideScalar(v){return this.multiplyScalar(1/v)}applyMatrix3(v){let P=this.x,e=this.y,r=v.elements;return this.x=r[0]*P+r[3]*e+r[6],this.y=r[1]*P+r[4]*e+r[7],this}min(v){return this.x=Math.min(this.x,v.x),this.y=Math.min(this.y,v.y),this}max(v){return this.x=Math.max(this.x,v.x),this.y=Math.max(this.y,v.y),this}clamp(v,P){return this.x=Gv(this.x,v.x,P.x),this.y=Gv(this.y,v.y,P.y),this}clampScalar(v,P){return this.x=Gv(this.x,v,P),this.y=Gv(this.y,v,P),this}clampLength(v,P){let e=this.length();return this.divideScalar(e||1).multiplyScalar(Gv(e,v,P))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(v){return this.x*v.x+this.y*v.y}cross(v){return this.x*v.y-this.y*v.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(v){let P=Math.sqrt(this.lengthSq()*v.lengthSq());if(P===0)return Math.PI/2;let e=this.dot(v)/P;return Math.acos(Gv(e,-1,1))}distanceTo(v){return Math.sqrt(this.distanceToSquared(v))}distanceToSquared(v){let P=this.x-v.x,e=this.y-v.y;return P*P+e*e}manhattanDistanceTo(v){return Math.abs(this.x-v.x)+Math.abs(this.y-v.y)}setLength(v){return this.normalize().multiplyScalar(v)}lerp(v,P){return this.x+=(v.x-this.x)*P,this.y+=(v.y-this.y)*P,this}lerpVectors(v,P,e){return this.x=v.x+(P.x-v.x)*e,this.y=v.y+(P.y-v.y)*e,this}equals(v){return v.x===this.x&&v.y===this.y}fromArray(v,P=0){return this.x=v[P],this.y=v[P+1],this}toArray(v=[],P=0){return v[P]=this.x,v[P+1]=this.y,v}fromBufferAttribute(v,P){return this.x=v.getX(P),this.y=v.getY(P),this}rotateAround(v,P){let e=Math.cos(P),r=Math.sin(P),i=this.x-v.x,n=this.y-v.y;return this.x=i*e-n*r+v.x,this.y=i*r+n*e+v.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};f9.prototype.isVector2=!0;var Wv=f9,De=class{constructor(v=0,P=0,e=0,r=1){this.isQuaternion=!0,this._x=v,this._y=P,this._z=e,this._w=r}static slerpFlat(v,P,e,r,i,n,s){let o=e[r+0],a=e[r+1],b=e[r+2],c=e[r+3],T=i[n+0],z=i[n+1],l=i[n+2],p=i[n+3];if(c!==p||o!==T||a!==z||b!==l){let u=o*T+a*z+b*l+c*p;u<0&&(T=-T,z=-z,l=-l,p=-p,u=-u);let j=1-s;if(u<.9995){let f=Math.acos(u),x=Math.sin(f);j=Math.sin(j*f)/x,s=Math.sin(s*f)/x,o=o*j+T*s,a=a*j+z*s,b=b*j+l*s,c=c*j+p*s}else{o=o*j+T*s,a=a*j+z*s,b=b*j+l*s,c=c*j+p*s;let f=1/Math.sqrt(o*o+a*a+b*b+c*c);o*=f,a*=f,b*=f,c*=f}}v[P]=o,v[P+1]=a,v[P+2]=b,v[P+3]=c}static multiplyQuaternionsFlat(v,P,e,r,i,n){let s=e[r],o=e[r+1],a=e[r+2],b=e[r+3],c=i[n],T=i[n+1],z=i[n+2],l=i[n+3];return v[P]=s*l+b*c+o*z-a*T,v[P+1]=o*l+b*T+a*c-s*z,v[P+2]=a*l+b*z+s*T-o*c,v[P+3]=b*l-s*c-o*T-a*z,v}get x(){return this._x}set x(v){this._x=v,this._onChangeCallback()}get y(){return this._y}set y(v){this._y=v,this._onChangeCallback()}get z(){return this._z}set z(v){this._z=v,this._onChangeCallback()}get w(){return this._w}set w(v){this._w=v,this._onChangeCallback()}set(v,P,e,r){return this._x=v,this._y=P,this._z=e,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(v){return this._x=v.x,this._y=v.y,this._z=v.z,this._w=v.w,this._onChangeCallback(),this}setFromEuler(v,P=!0){let e=v._x,r=v._y,i=v._z,n=v._order,s=Math.cos,o=Math.sin,a=s(e/2),b=s(r/2),c=s(i/2),T=o(e/2),z=o(r/2),l=o(i/2);switch(n){case"XYZ":this._x=T*b*c+a*z*l,this._y=a*z*c-T*b*l,this._z=a*b*l+T*z*c,this._w=a*b*c-T*z*l;break;case"YXZ":this._x=T*b*c+a*z*l,this._y=a*z*c-T*b*l,this._z=a*b*l-T*z*c,this._w=a*b*c+T*z*l;break;case"ZXY":this._x=T*b*c-a*z*l,this._y=a*z*c+T*b*l,this._z=a*b*l+T*z*c,this._w=a*b*c-T*z*l;break;case"ZYX":this._x=T*b*c-a*z*l,this._y=a*z*c+T*b*l,this._z=a*b*l-T*z*c,this._w=a*b*c+T*z*l;break;case"YZX":this._x=T*b*c+a*z*l,this._y=a*z*c+T*b*l,this._z=a*b*l-T*z*c,this._w=a*b*c-T*z*l;break;case"XZY":this._x=T*b*c-a*z*l,this._y=a*z*c-T*b*l,this._z=a*b*l+T*z*c,this._w=a*b*c+T*z*l;break;default:Sv("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return P===!0&&this._onChangeCallback(),this}setFromAxisAngle(v,P){let e=P/2,r=Math.sin(e);return this._x=v.x*r,this._y=v.y*r,this._z=v.z*r,this._w=Math.cos(e),this._onChangeCallback(),this}setFromRotationMatrix(v){let P=v.elements,e=P[0],r=P[4],i=P[8],n=P[1],s=P[5],o=P[9],a=P[2],b=P[6],c=P[10],T=e+s+c;if(T>0){let z=.5/Math.sqrt(T+1);this._w=.25/z,this._x=(b-o)*z,this._y=(i-a)*z,this._z=(n-r)*z}else if(e>s&&e>c){let z=2*Math.sqrt(1+e-s-c);this._w=(b-o)/z,this._x=.25*z,this._y=(r+n)/z,this._z=(i+a)/z}else if(s>c){let z=2*Math.sqrt(1+s-e-c);this._w=(i-a)/z,this._x=(r+n)/z,this._y=.25*z,this._z=(o+b)/z}else{let z=2*Math.sqrt(1+c-e-s);this._w=(n-r)/z,this._x=(i+a)/z,this._y=(o+b)/z,this._z=.25*z}return this._onChangeCallback(),this}setFromUnitVectors(v,P){let e=v.dot(P)+1;return e<1e-8?(e=0,Math.abs(v.x)>Math.abs(v.z)?(this._x=-v.y,this._y=v.x,this._z=0,this._w=e):(this._x=0,this._y=-v.z,this._z=v.y,this._w=e)):(this._x=v.y*P.z-v.z*P.y,this._y=v.z*P.x-v.x*P.z,this._z=v.x*P.y-v.y*P.x,this._w=e),this.normalize()}angleTo(v){return 2*Math.acos(Math.abs(Gv(this.dot(v),-1,1)))}rotateTowards(v,P){let e=this.angleTo(v);if(e===0)return this;let r=Math.min(1,P/e);return this.slerp(v,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(v){return this._x*v._x+this._y*v._y+this._z*v._z+this._w*v._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let v=this.length();return v===0?(this._x=0,this._y=0,this._z=0,this._w=1):(v=1/v,this._x=this._x*v,this._y=this._y*v,this._z=this._z*v,this._w=this._w*v),this._onChangeCallback(),this}multiply(v){return this.multiplyQuaternions(this,v)}premultiply(v){return this.multiplyQuaternions(v,this)}multiplyQuaternions(v,P){let e=v._x,r=v._y,i=v._z,n=v._w,s=P._x,o=P._y,a=P._z,b=P._w;return this._x=e*b+n*s+r*a-i*o,this._y=r*b+n*o+i*s-e*a,this._z=i*b+n*a+e*o-r*s,this._w=n*b-e*s-r*o-i*a,this._onChangeCallback(),this}slerp(v,P){let e=v._x,r=v._y,i=v._z,n=v._w,s=this.dot(v);s<0&&(e=-e,r=-r,i=-i,n=-n,s=-s);let o=1-P;if(s<.9995){let a=Math.acos(s),b=Math.sin(a);o=Math.sin(o*a)/b,P=Math.sin(P*a)/b,this._x=this._x*o+e*P,this._y=this._y*o+r*P,this._z=this._z*o+i*P,this._w=this._w*o+n*P,this._onChangeCallback()}else this._x=this._x*o+e*P,this._y=this._y*o+r*P,this._z=this._z*o+i*P,this._w=this._w*o+n*P,this.normalize();return this}slerpQuaternions(v,P,e){return this.copy(v).slerp(P,e)}random(){let v=2*Math.PI*Math.random(),P=2*Math.PI*Math.random(),e=Math.random(),r=Math.sqrt(1-e),i=Math.sqrt(e);return this.set(r*Math.sin(v),r*Math.cos(v),i*Math.sin(P),i*Math.cos(P))}equals(v){return v._x===this._x&&v._y===this._y&&v._z===this._z&&v._w===this._w}fromArray(v,P=0){return this._x=v[P],this._y=v[P+1],this._z=v[P+2],this._w=v[P+3],this._onChangeCallback(),this}toArray(v=[],P=0){return v[P]=this._x,v[P+1]=this._y,v[P+2]=this._z,v[P+3]=this._w,v}fromBufferAttribute(v,P){return this._x=v.getX(P),this._y=v.getY(P),this._z=v.getZ(P),this._w=v.getW(P),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(v){return this._onChangeCallback=v,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A9=class A9{constructor(v=0,P=0,e=0){this.x=v,this.y=P,this.z=e}set(v,P,e){return e===void 0&&(e=this.z),this.x=v,this.y=P,this.z=e,this}setScalar(v){return this.x=v,this.y=v,this.z=v,this}setX(v){return this.x=v,this}setY(v){return this.y=v,this}setZ(v){return this.z=v,this}setComponent(v,P){switch(v){case 0:this.x=P;break;case 1:this.y=P;break;case 2:this.z=P;break;default:throw new Error("THREE.Vector3: index is out of range: "+v)}return this}getComponent(v){switch(v){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+v)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(v){return this.x=v.x,this.y=v.y,this.z=v.z,this}add(v){return this.x+=v.x,this.y+=v.y,this.z+=v.z,this}addScalar(v){return this.x+=v,this.y+=v,this.z+=v,this}addVectors(v,P){return this.x=v.x+P.x,this.y=v.y+P.y,this.z=v.z+P.z,this}addScaledVector(v,P){return this.x+=v.x*P,this.y+=v.y*P,this.z+=v.z*P,this}sub(v){return this.x-=v.x,this.y-=v.y,this.z-=v.z,this}subScalar(v){return this.x-=v,this.y-=v,this.z-=v,this}subVectors(v,P){return this.x=v.x-P.x,this.y=v.y-P.y,this.z=v.z-P.z,this}multiply(v){return this.x*=v.x,this.y*=v.y,this.z*=v.z,this}multiplyScalar(v){return this.x*=v,this.y*=v,this.z*=v,this}multiplyVectors(v,P){return this.x=v.x*P.x,this.y=v.y*P.y,this.z=v.z*P.z,this}applyEuler(v){return this.applyQuaternion(bn.setFromEuler(v))}applyAxisAngle(v,P){return this.applyQuaternion(bn.setFromAxisAngle(v,P))}applyMatrix3(v){let P=this.x,e=this.y,r=this.z,i=v.elements;return this.x=i[0]*P+i[3]*e+i[6]*r,this.y=i[1]*P+i[4]*e+i[7]*r,this.z=i[2]*P+i[5]*e+i[8]*r,this}applyNormalMatrix(v){return this.applyMatrix3(v).normalize()}applyMatrix4(v){let P=this.x,e=this.y,r=this.z,i=v.elements,n=1/(i[3]*P+i[7]*e+i[11]*r+i[15]);return this.x=(i[0]*P+i[4]*e+i[8]*r+i[12])*n,this.y=(i[1]*P+i[5]*e+i[9]*r+i[13])*n,this.z=(i[2]*P+i[6]*e+i[10]*r+i[14])*n,this}applyQuaternion(v){let P=this.x,e=this.y,r=this.z,i=v.x,n=v.y,s=v.z,o=v.w,a=2*(n*r-s*e),b=2*(s*P-i*r),c=2*(i*e-n*P);return this.x=P+o*a+n*c-s*b,this.y=e+o*b+s*a-i*c,this.z=r+o*c+i*b-n*a,this}project(v){return this.applyMatrix4(v.matrixWorldInverse).applyMatrix4(v.projectionMatrix)}unproject(v){return this.applyMatrix4(v.projectionMatrixInverse).applyMatrix4(v.matrixWorld)}transformDirection(v){let P=this.x,e=this.y,r=this.z,i=v.elements;return this.x=i[0]*P+i[4]*e+i[8]*r,this.y=i[1]*P+i[5]*e+i[9]*r,this.z=i[2]*P+i[6]*e+i[10]*r,this.normalize()}divide(v){return this.x/=v.x,this.y/=v.y,this.z/=v.z,this}divideScalar(v){return this.multiplyScalar(1/v)}min(v){return this.x=Math.min(this.x,v.x),this.y=Math.min(this.y,v.y),this.z=Math.min(this.z,v.z),this}max(v){return this.x=Math.max(this.x,v.x),this.y=Math.max(this.y,v.y),this.z=Math.max(this.z,v.z),this}clamp(v,P){return this.x=Gv(this.x,v.x,P.x),this.y=Gv(this.y,v.y,P.y),this.z=Gv(this.z,v.z,P.z),this}clampScalar(v,P){return this.x=Gv(this.x,v,P),this.y=Gv(this.y,v,P),this.z=Gv(this.z,v,P),this}clampLength(v,P){let e=this.length();return this.divideScalar(e||1).multiplyScalar(Gv(e,v,P))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(v){return this.x*v.x+this.y*v.y+this.z*v.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(v){return this.normalize().multiplyScalar(v)}lerp(v,P){return this.x+=(v.x-this.x)*P,this.y+=(v.y-this.y)*P,this.z+=(v.z-this.z)*P,this}lerpVectors(v,P,e){return this.x=v.x+(P.x-v.x)*e,this.y=v.y+(P.y-v.y)*e,this.z=v.z+(P.z-v.z)*e,this}cross(v){return this.crossVectors(this,v)}crossVectors(v,P){let e=v.x,r=v.y,i=v.z,n=P.x,s=P.y,o=P.z;return this.x=r*o-i*s,this.y=i*n-e*o,this.z=e*s-r*n,this}projectOnVector(v){let P=v.lengthSq();if(P===0)return this.set(0,0,0);let e=v.dot(this)/P;return this.copy(v).multiplyScalar(e)}projectOnPlane(v){return d7.copy(this).projectOnVector(v),this.sub(d7)}reflect(v){return this.sub(d7.copy(v).multiplyScalar(2*this.dot(v)))}angleTo(v){let P=Math.sqrt(this.lengthSq()*v.lengthSq());if(P===0)return Math.PI/2;let e=this.dot(v)/P;return Math.acos(Gv(e,-1,1))}distanceTo(v){return Math.sqrt(this.distanceToSquared(v))}distanceToSquared(v){let P=this.x-v.x,e=this.y-v.y,r=this.z-v.z;return P*P+e*e+r*r}manhattanDistanceTo(v){return Math.abs(this.x-v.x)+Math.abs(this.y-v.y)+Math.abs(this.z-v.z)}setFromSpherical(v){return this.setFromSphericalCoords(v.radius,v.phi,v.theta)}setFromSphericalCoords(v,P,e){let r=Math.sin(P)*v;return this.x=r*Math.sin(e),this.y=Math.cos(P)*v,this.z=r*Math.cos(e),this}setFromCylindrical(v){return this.setFromCylindricalCoords(v.radius,v.theta,v.y)}setFromCylindricalCoords(v,P,e){return this.x=v*Math.sin(P),this.y=e,this.z=v*Math.cos(P),this}setFromMatrixPosition(v){let P=v.elements;return this.x=P[12],this.y=P[13],this.z=P[14],this}setFromMatrixScale(v){let P=this.setFromMatrixColumn(v,0).length(),e=this.setFromMatrixColumn(v,1).length(),r=this.setFromMatrixColumn(v,2).length();return this.x=P,this.y=e,this.z=r,this}setFromMatrixColumn(v,P){return this.fromArray(v.elements,P*4)}setFromMatrix3Column(v,P){return this.fromArray(v.elements,P*3)}setFromEuler(v){return this.x=v._x,this.y=v._y,this.z=v._z,this}setFromColor(v){return this.x=v.r,this.y=v.g,this.z=v.b,this}equals(v){return v.x===this.x&&v.y===this.y&&v.z===this.z}fromArray(v,P=0){return this.x=v[P],this.y=v[P+1],this.z=v[P+2],this}toArray(v=[],P=0){return v[P]=this.x,v[P+1]=this.y,v[P+2]=this.z,v}fromBufferAttribute(v,P){return this.x=v.getX(P),this.y=v.getY(P),this.z=v.getZ(P),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let v=Math.random()*Math.PI*2,P=Math.random()*2-1,e=Math.sqrt(1-P*P);return this.x=e*Math.cos(v),this.y=P,this.z=e*Math.sin(v),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};A9.prototype.isVector3=!0;var G=A9,d7=new G,bn=new De,S9=class S9{constructor(v,P,e,r,i,n,s,o,a){this.elements=[1,0,0,0,1,0,0,0,1],v!==void 0&&this.set(v,P,e,r,i,n,s,o,a)}set(v,P,e,r,i,n,s,o,a){let b=this.elements;return b[0]=v,b[1]=r,b[2]=s,b[3]=P,b[4]=i,b[5]=o,b[6]=e,b[7]=n,b[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(v){let P=this.elements,e=v.elements;return P[0]=e[0],P[1]=e[1],P[2]=e[2],P[3]=e[3],P[4]=e[4],P[5]=e[5],P[6]=e[6],P[7]=e[7],P[8]=e[8],this}extractBasis(v,P,e){return v.setFromMatrix3Column(this,0),P.setFromMatrix3Column(this,1),e.setFromMatrix3Column(this,2),this}setFromMatrix4(v){let P=v.elements;return this.set(P[0],P[4],P[8],P[1],P[5],P[9],P[2],P[6],P[10]),this}multiply(v){return this.multiplyMatrices(this,v)}premultiply(v){return this.multiplyMatrices(v,this)}multiplyMatrices(v,P){let e=v.elements,r=P.elements,i=this.elements,n=e[0],s=e[3],o=e[6],a=e[1],b=e[4],c=e[7],T=e[2],z=e[5],l=e[8],p=r[0],u=r[3],j=r[6],f=r[1],x=r[4],g=r[7],m=r[2],w=r[5],A=r[8];return i[0]=n*p+s*f+o*m,i[3]=n*u+s*x+o*w,i[6]=n*j+s*g+o*A,i[1]=a*p+b*f+c*m,i[4]=a*u+b*x+c*w,i[7]=a*j+b*g+c*A,i[2]=T*p+z*f+l*m,i[5]=T*u+z*x+l*w,i[8]=T*j+z*g+l*A,this}multiplyScalar(v){let P=this.elements;return P[0]*=v,P[3]*=v,P[6]*=v,P[1]*=v,P[4]*=v,P[7]*=v,P[2]*=v,P[5]*=v,P[8]*=v,this}determinant(){let v=this.elements,P=v[0],e=v[1],r=v[2],i=v[3],n=v[4],s=v[5],o=v[6],a=v[7],b=v[8];return P*n*b-P*s*a-e*i*b+e*s*o+r*i*a-r*n*o}invert(){let v=this.elements,P=v[0],e=v[1],r=v[2],i=v[3],n=v[4],s=v[5],o=v[6],a=v[7],b=v[8],c=b*n-s*a,T=s*o-b*i,z=a*i-n*o,l=P*c+e*T+r*z;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/l;return v[0]=c*p,v[1]=(r*a-b*e)*p,v[2]=(s*e-r*n)*p,v[3]=T*p,v[4]=(b*P-r*o)*p,v[5]=(r*i-s*P)*p,v[6]=z*p,v[7]=(e*o-a*P)*p,v[8]=(n*P-e*i)*p,this}transpose(){let v,P=this.elements;return v=P[1],P[1]=P[3],P[3]=v,v=P[2],P[2]=P[6],P[6]=v,v=P[5],P[5]=P[7],P[7]=v,this}getNormalMatrix(v){return this.setFromMatrix4(v).invert().transpose()}transposeIntoArray(v){let P=this.elements;return v[0]=P[0],v[1]=P[3],v[2]=P[6],v[3]=P[1],v[4]=P[4],v[5]=P[7],v[6]=P[2],v[7]=P[5],v[8]=P[8],this}setUvTransform(v,P,e,r,i,n,s){let o=Math.cos(i),a=Math.sin(i);return this.set(e*o,e*a,-e*(o*n+a*s)+n+v,-r*a,r*o,-r*(-a*n+o*s)+s+P,0,0,1),this}scale(v,P){return vt("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(f7.makeScale(v,P)),this}rotate(v){return vt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(f7.makeRotation(-v)),this}translate(v,P){return vt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(f7.makeTranslation(v,P)),this}makeTranslation(v,P){return v.isVector2?this.set(1,0,v.x,0,1,v.y,0,0,1):this.set(1,0,v,0,1,P,0,0,1),this}makeRotation(v){let P=Math.cos(v),e=Math.sin(v);return this.set(P,-e,0,e,P,0,0,0,1),this}makeScale(v,P){return this.set(v,0,0,0,P,0,0,0,1),this}equals(v){let P=this.elements,e=v.elements;for(let r=0;r<9;r++)if(P[r]!==e[r])return!1;return!0}fromArray(v,P=0){for(let e=0;e<9;e++)this.elements[e]=v[e+P];return this}toArray(v=[],P=0){let e=this.elements;return v[P]=e[0],v[P+1]=e[1],v[P+2]=e[2],v[P+3]=e[3],v[P+4]=e[4],v[P+5]=e[5],v[P+6]=e[6],v[P+7]=e[7],v[P+8]=e[8],v}clone(){return new this.constructor().fromArray(this.elements)}};S9.prototype.isMatrix3=!0;var kv=S9,f7=new kv,jn=new kv().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dn=new kv().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function po(){let t={enabled:!0,workingColorSpace:Nt,spaces:{},convert:function(r,i,n){return this.enabled===!1||i===n||!i||!n||(this.spaces[i].transfer===Hv&&(r.r=we(r.r),r.g=we(r.g),r.b=we(r.b)),this.spaces[i].primaries!==this.spaces[n].primaries&&(r.applyMatrix3(this.spaces[i].toXYZ),r.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Hv&&(r.r=wt(r.r),r.g=wt(r.g),r.b=wt(r.b))),r},workingToColorSpace:function(r,i){return this.convert(r,this.workingColorSpace,i)},colorSpaceToWorking:function(r,i){return this.convert(r,i,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===de?Jt:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,i=this.workingColorSpace){return r.fromArray(this.spaces[i].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,i,n){return r.copy(this.spaces[i].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,i){return vt("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,i)},toWorkingColorSpace:function(r,i){return vt("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,i)}},v=[.64,.33,.3,.6,.15,.06],P=[.2126,.7152,.0722],e=[.3127,.329];return t.define({[Nt]:{primaries:v,whitePoint:e,transfer:Jt,toXYZ:jn,fromXYZ:Dn,luminanceCoefficients:P,workingColorSpaceConfig:{unpackColorSpace:kP},outputColorSpaceConfig:{drawingBufferColorSpace:kP}},[kP]:{primaries:v,whitePoint:e,transfer:Hv,toXYZ:jn,fromXYZ:Dn,luminanceCoefficients:P,outputColorSpaceConfig:{drawingBufferColorSpace:kP}}}),t}var Ov=po();function we(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function wt(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Tt,ii=class{static getDataURL(v,P="image/png"){if(/^data:/i.test(v.src)||typeof HTMLCanvasElement>"u")return v.src;let e;if(v instanceof HTMLCanvasElement)e=v;else{Tt===void 0&&(Tt=Zt("canvas")),Tt.width=v.width,Tt.height=v.height;let r=Tt.getContext("2d");v instanceof ImageData?r.putImageData(v,0,0):r.drawImage(v,0,0,v.width,v.height),e=Tt}return e.toDataURL(P)}static sRGBToLinear(v){if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap){let P=Zt("canvas");P.width=v.width,P.height=v.height;let e=P.getContext("2d");e.drawImage(v,0,0,v.width,v.height);let r=e.getImageData(0,0,v.width,v.height),i=r.data;for(let n=0;n<i.length;n++)i[n]=we(i[n]/255)*255;return e.putImageData(r,0,0),P}else if(v.data){let P=v.data.slice(0);for(let e=0;e<P.length;e++)P instanceof Uint8Array||P instanceof Uint8ClampedArray?P[e]=Math.floor(we(P[e]/255)*255):P[e]=we(P[e]);return{data:P,width:v.width,height:v.height}}else return Sv("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),v}},yo=0,At=class{constructor(v=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=gr(),this.data=v,this.dataReady=!0,this.version=0}getSize(v){let P=this.data;return typeof HTMLVideoElement<"u"&&P instanceof HTMLVideoElement?v.set(P.videoWidth,P.videoHeight,0):typeof VideoFrame<"u"&&P instanceof VideoFrame?v.set(P.displayWidth,P.displayHeight,0):P!==null?v.set(P.width,P.height,P.depth||0):v.set(0,0,0),v}set needsUpdate(v){v===!0&&this.version++}toJSON(v){let P=v===void 0||typeof v=="string";if(!P&&v.images[this.uuid]!==void 0)return v.images[this.uuid];let e={uuid:this.uuid,url:""},r=this.data;if(r!==null){let i;if(Array.isArray(r)){i=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?i.push(A7(r[n].image)):i.push(A7(r[n]))}else i=A7(r);e.url=i}return P||(v.images[this.uuid]=e),e}};function A7(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?ii.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Sv("Texture: Unable to serialize Texture."),{})}var wo=0,S7=new G,EP=class t extends je{constructor(v=t.DEFAULT_IMAGE,P=t.DEFAULT_MAPPING,e=Te,r=Te,i=gP,n=Ke,s=HP,o=RP,a=t.DEFAULT_ANISOTROPY,b=de){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=gr(),this.name="",this.source=new At(v),this.mipmaps=[],this.mapping=P,this.channel=0,this.wrapS=e,this.wrapT=r,this.magFilter=i,this.minFilter=n,this.anisotropy=a,this.format=s,this.internalFormat=null,this.type=o,this.offset=new Wv(0,0),this.repeat=new Wv(1,1),this.center=new Wv(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kv,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=b,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(v&&v.depth&&v.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(S7).x}get height(){return this.source.getSize(S7).y}get depth(){return this.source.getSize(S7).z}get image(){return this.source.data}set image(v){this.source.data=v}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(v,P){this.updateRanges.push({start:v,count:P})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(v){return this.name=v.name,this.source=v.source,this.mipmaps=v.mipmaps.slice(0),this.mapping=v.mapping,this.channel=v.channel,this.wrapS=v.wrapS,this.wrapT=v.wrapT,this.magFilter=v.magFilter,this.minFilter=v.minFilter,this.anisotropy=v.anisotropy,this.format=v.format,this.internalFormat=v.internalFormat,this.type=v.type,this.normalized=v.normalized,this.offset.copy(v.offset),this.repeat.copy(v.repeat),this.center.copy(v.center),this.rotation=v.rotation,this.matrixAutoUpdate=v.matrixAutoUpdate,this.matrix.copy(v.matrix),this.generateMipmaps=v.generateMipmaps,this.premultiplyAlpha=v.premultiplyAlpha,this.flipY=v.flipY,this.unpackAlignment=v.unpackAlignment,this.colorSpace=v.colorSpace,this.renderTarget=v.renderTarget,this.isRenderTargetTexture=v.isRenderTargetTexture,this.isArrayTexture=v.isArrayTexture,this.userData=JSON.parse(JSON.stringify(v.userData)),this.needsUpdate=!0,this}setValues(v){for(let P in v){let e=v[P];if(e===void 0){Sv(`Texture.setValues(): parameter '${P}' has value of undefined.`);continue}let r=this[P];if(r===void 0){Sv(`Texture.setValues(): property '${P}' does not exist.`);continue}r&&e&&r.isVector2&&e.isVector2||r&&e&&r.isVector3&&e.isVector3||r&&e&&r.isMatrix3&&e.isMatrix3?r.copy(e):this[P]=e}}toJSON(v){let P=v===void 0||typeof v=="string";if(!P&&v.textures[this.uuid]!==void 0)return v.textures[this.uuid];let e={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(v).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(e.userData=this.userData),P||(v.textures[this.uuid]=e),e}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(v){if(this.mapping!==T9)return v;if(v.applyMatrix3(this.matrix),v.x<0||v.x>1)switch(this.wrapS){case Pi:v.x=v.x-Math.floor(v.x);break;case Te:v.x=v.x<0?0:1;break;case ei:Math.abs(Math.floor(v.x)%2)===1?v.x=Math.ceil(v.x)-v.x:v.x=v.x-Math.floor(v.x);break}if(v.y<0||v.y>1)switch(this.wrapT){case Pi:v.y=v.y-Math.floor(v.y);break;case Te:v.y=v.y<0?0:1;break;case ei:Math.abs(Math.floor(v.y)%2)===1?v.y=Math.ceil(v.y)-v.y:v.y=v.y-Math.floor(v.y);break}return this.flipY&&(v.y=1-v.y),v}set needsUpdate(v){v===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(v){v===!0&&this.pmremVersion++}};EP.DEFAULT_IMAGE=null;EP.DEFAULT_MAPPING=T9;EP.DEFAULT_ANISOTROPY=1;var x9=class x9{constructor(v=0,P=0,e=0,r=1){this.x=v,this.y=P,this.z=e,this.w=r}get width(){return this.z}set width(v){this.z=v}get height(){return this.w}set height(v){this.w=v}set(v,P,e,r){return this.x=v,this.y=P,this.z=e,this.w=r,this}setScalar(v){return this.x=v,this.y=v,this.z=v,this.w=v,this}setX(v){return this.x=v,this}setY(v){return this.y=v,this}setZ(v){return this.z=v,this}setW(v){return this.w=v,this}setComponent(v,P){switch(v){case 0:this.x=P;break;case 1:this.y=P;break;case 2:this.z=P;break;case 3:this.w=P;break;default:throw new Error("THREE.Vector4: index is out of range: "+v)}return this}getComponent(v){switch(v){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+v)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(v){return this.x=v.x,this.y=v.y,this.z=v.z,this.w=v.w!==void 0?v.w:1,this}add(v){return this.x+=v.x,this.y+=v.y,this.z+=v.z,this.w+=v.w,this}addScalar(v){return this.x+=v,this.y+=v,this.z+=v,this.w+=v,this}addVectors(v,P){return this.x=v.x+P.x,this.y=v.y+P.y,this.z=v.z+P.z,this.w=v.w+P.w,this}addScaledVector(v,P){return this.x+=v.x*P,this.y+=v.y*P,this.z+=v.z*P,this.w+=v.w*P,this}sub(v){return this.x-=v.x,this.y-=v.y,this.z-=v.z,this.w-=v.w,this}subScalar(v){return this.x-=v,this.y-=v,this.z-=v,this.w-=v,this}subVectors(v,P){return this.x=v.x-P.x,this.y=v.y-P.y,this.z=v.z-P.z,this.w=v.w-P.w,this}multiply(v){return this.x*=v.x,this.y*=v.y,this.z*=v.z,this.w*=v.w,this}multiplyScalar(v){return this.x*=v,this.y*=v,this.z*=v,this.w*=v,this}applyMatrix4(v){let P=this.x,e=this.y,r=this.z,i=this.w,n=v.elements;return this.x=n[0]*P+n[4]*e+n[8]*r+n[12]*i,this.y=n[1]*P+n[5]*e+n[9]*r+n[13]*i,this.z=n[2]*P+n[6]*e+n[10]*r+n[14]*i,this.w=n[3]*P+n[7]*e+n[11]*r+n[15]*i,this}divide(v){return this.x/=v.x,this.y/=v.y,this.z/=v.z,this.w/=v.w,this}divideScalar(v){return this.multiplyScalar(1/v)}setAxisAngleFromQuaternion(v){this.w=2*Math.acos(v.w);let P=Math.sqrt(1-v.w*v.w);return P<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=v.x/P,this.y=v.y/P,this.z=v.z/P),this}setAxisAngleFromRotationMatrix(v){let P,e,r,i,o=v.elements,a=o[0],b=o[4],c=o[8],T=o[1],z=o[5],l=o[9],p=o[2],u=o[6],j=o[10];if(Math.abs(b-T)<.01&&Math.abs(c-p)<.01&&Math.abs(l-u)<.01){if(Math.abs(b+T)<.1&&Math.abs(c+p)<.1&&Math.abs(l+u)<.1&&Math.abs(a+z+j-3)<.1)return this.set(1,0,0,0),this;P=Math.PI;let x=(a+1)/2,g=(z+1)/2,m=(j+1)/2,w=(b+T)/4,A=(c+p)/4,h=(l+u)/4;return x>g&&x>m?x<.01?(e=0,r=.707106781,i=.707106781):(e=Math.sqrt(x),r=w/e,i=A/e):g>m?g<.01?(e=.707106781,r=0,i=.707106781):(r=Math.sqrt(g),e=w/r,i=h/r):m<.01?(e=.707106781,r=.707106781,i=0):(i=Math.sqrt(m),e=A/i,r=h/i),this.set(e,r,i,P),this}let f=Math.sqrt((u-l)*(u-l)+(c-p)*(c-p)+(T-b)*(T-b));return Math.abs(f)<.001&&(f=1),this.x=(u-l)/f,this.y=(c-p)/f,this.z=(T-b)/f,this.w=Math.acos((a+z+j-1)/2),this}setFromMatrixPosition(v){let P=v.elements;return this.x=P[12],this.y=P[13],this.z=P[14],this.w=P[15],this}min(v){return this.x=Math.min(this.x,v.x),this.y=Math.min(this.y,v.y),this.z=Math.min(this.z,v.z),this.w=Math.min(this.w,v.w),this}max(v){return this.x=Math.max(this.x,v.x),this.y=Math.max(this.y,v.y),this.z=Math.max(this.z,v.z),this.w=Math.max(this.w,v.w),this}clamp(v,P){return this.x=Gv(this.x,v.x,P.x),this.y=Gv(this.y,v.y,P.y),this.z=Gv(this.z,v.z,P.z),this.w=Gv(this.w,v.w,P.w),this}clampScalar(v,P){return this.x=Gv(this.x,v,P),this.y=Gv(this.y,v,P),this.z=Gv(this.z,v,P),this.w=Gv(this.w,v,P),this}clampLength(v,P){let e=this.length();return this.divideScalar(e||1).multiplyScalar(Gv(e,v,P))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(v){return this.x*v.x+this.y*v.y+this.z*v.z+this.w*v.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(v){return this.normalize().multiplyScalar(v)}lerp(v,P){return this.x+=(v.x-this.x)*P,this.y+=(v.y-this.y)*P,this.z+=(v.z-this.z)*P,this.w+=(v.w-this.w)*P,this}lerpVectors(v,P,e){return this.x=v.x+(P.x-v.x)*e,this.y=v.y+(P.y-v.y)*e,this.z=v.z+(P.z-v.z)*e,this.w=v.w+(P.w-v.w)*e,this}equals(v){return v.x===this.x&&v.y===this.y&&v.z===this.z&&v.w===this.w}fromArray(v,P=0){return this.x=v[P],this.y=v[P+1],this.z=v[P+2],this.w=v[P+3],this}toArray(v=[],P=0){return v[P]=this.x,v[P+1]=this.y,v[P+2]=this.z,v[P+3]=this.w,v}fromBufferAttribute(v,P){return this.x=v.getX(P),this.y=v.getY(P),this.z=v.getZ(P),this.w=v.getW(P),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};x9.prototype.isVector4=!0;var sP=x9,ni=class extends je{constructor(v=1,P=1,e={}){super(),e=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gP,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},e),this.isRenderTarget=!0,this.width=v,this.height=P,this.depth=e.depth,this.scissor=new sP(0,0,v,P),this.scissorTest=!1,this.viewport=new sP(0,0,v,P),this.textures=[];let r={width:v,height:P,depth:e.depth},i=new EP(r),n=e.count;for(let s=0;s<n;s++)this.textures[s]=i.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(e),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=e.depthTexture,this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture}_setTextureOptions(v={}){let P={minFilter:gP,generateMipmaps:!1,flipY:!1,internalFormat:null};v.mapping!==void 0&&(P.mapping=v.mapping),v.wrapS!==void 0&&(P.wrapS=v.wrapS),v.wrapT!==void 0&&(P.wrapT=v.wrapT),v.wrapR!==void 0&&(P.wrapR=v.wrapR),v.magFilter!==void 0&&(P.magFilter=v.magFilter),v.minFilter!==void 0&&(P.minFilter=v.minFilter),v.format!==void 0&&(P.format=v.format),v.type!==void 0&&(P.type=v.type),v.anisotropy!==void 0&&(P.anisotropy=v.anisotropy),v.colorSpace!==void 0&&(P.colorSpace=v.colorSpace),v.flipY!==void 0&&(P.flipY=v.flipY),v.generateMipmaps!==void 0&&(P.generateMipmaps=v.generateMipmaps),v.internalFormat!==void 0&&(P.internalFormat=v.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(P)}get texture(){return this.textures[0]}set texture(v){this.textures[0]=v}set depthTexture(v){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),v!==null&&v.renderTarget===null&&(v.renderTarget=this),this._depthTexture=v}get depthTexture(){return this._depthTexture}setSize(v,P,e=1){if(this.width!==v||this.height!==P||this.depth!==e){this.width=v,this.height=P,this.depth=e;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=v,this.textures[r].image.height=P,this.textures[r].image.depth=e,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,v,P),this.scissor.set(0,0,v,P)}clone(){return new this.constructor().copy(this)}copy(v){this.width=v.width,this.height=v.height,this.depth=v.depth,this.scissor.copy(v.scissor),this.scissorTest=v.scissorTest,this.viewport.copy(v.viewport),this.textures.length=0;for(let P=0,e=v.textures.length;P<e;P++){this.textures[P]=v.textures[P].clone(),this.textures[P].isRenderTargetTexture=!0,this.textures[P].renderTarget=this;let r=Object.assign({},v.textures[P].image);this.textures[P].source=new At(r)}if(this.depthBuffer=v.depthBuffer,this.stencilBuffer=v.stencilBuffer,this.resolveColorBuffer=v.resolveColorBuffer,this.resolveDepthBuffer=v.resolveDepthBuffer,this.resolveStencilBuffer=v.resolveStencilBuffer,this.storeMultisampledColorBuffer=v.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=v.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=v.storeMultisampledStencilBuffer,v.depthTexture!==null)if(v.depthTexture.renderTarget===v){let P=v.depthTexture.clone();P.renderTarget=null,this.depthTexture=P}else this.depthTexture=v.depthTexture;return this.samples=v.samples,this.multiview=v.multiview,this.useArrayDepthTexture=v.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},QP=class extends ni{constructor(v=1,P=1,e={}){super(v,P,e),this.isWebGLRenderTarget=!0}},Xt=class extends EP{constructor(v=null,P=1,e=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:v,width:P,height:e,depth:r},this.magFilter=lP,this.minFilter=lP,this.wrapR=Te,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(v){return super.copy(v),this.wrapR=v.wrapR,this}addLayerUpdate(v){this.layerUpdates.add(v)}clearLayerUpdates(){this.layerUpdates.clear()}};var si=class extends EP{constructor(v=null,P=1,e=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:v,width:P,height:e,depth:r},this.magFilter=lP,this.minFilter=lP,this.wrapR=Te,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(v){return super.copy(v),this.wrapR=v.wrapR,this}};var fi=class fi{constructor(v,P,e,r,i,n,s,o,a,b,c,T,z,l,p,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],v!==void 0&&this.set(v,P,e,r,i,n,s,o,a,b,c,T,z,l,p,u)}set(v,P,e,r,i,n,s,o,a,b,c,T,z,l,p,u){let j=this.elements;return j[0]=v,j[4]=P,j[8]=e,j[12]=r,j[1]=i,j[5]=n,j[9]=s,j[13]=o,j[2]=a,j[6]=b,j[10]=c,j[14]=T,j[3]=z,j[7]=l,j[11]=p,j[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fi().fromArray(this.elements)}copy(v){let P=this.elements,e=v.elements;return P[0]=e[0],P[1]=e[1],P[2]=e[2],P[3]=e[3],P[4]=e[4],P[5]=e[5],P[6]=e[6],P[7]=e[7],P[8]=e[8],P[9]=e[9],P[10]=e[10],P[11]=e[11],P[12]=e[12],P[13]=e[13],P[14]=e[14],P[15]=e[15],this}copyPosition(v){let P=this.elements,e=v.elements;return P[12]=e[12],P[13]=e[13],P[14]=e[14],this}setFromMatrix3(v){let P=v.elements;return this.set(P[0],P[3],P[6],0,P[1],P[4],P[7],0,P[2],P[5],P[8],0,0,0,0,1),this}extractBasis(v,P,e){return this.determinantAffine()===0?(v.set(1,0,0),P.set(0,1,0),e.set(0,0,1),this):(v.setFromMatrixColumn(this,0),P.setFromMatrixColumn(this,1),e.setFromMatrixColumn(this,2),this)}makeBasis(v,P,e){return this.set(v.x,P.x,e.x,0,v.y,P.y,e.y,0,v.z,P.z,e.z,0,0,0,0,1),this}extractRotation(v){if(v.determinantAffine()===0)return this.identity();let P=this.elements,e=v.elements,r=1/bt.setFromMatrixColumn(v,0).length(),i=1/bt.setFromMatrixColumn(v,1).length(),n=1/bt.setFromMatrixColumn(v,2).length();return P[0]=e[0]*r,P[1]=e[1]*r,P[2]=e[2]*r,P[3]=0,P[4]=e[4]*i,P[5]=e[5]*i,P[6]=e[6]*i,P[7]=0,P[8]=e[8]*n,P[9]=e[9]*n,P[10]=e[10]*n,P[11]=0,P[12]=0,P[13]=0,P[14]=0,P[15]=1,this}makeRotationFromEuler(v){let P=this.elements,e=v.x,r=v.y,i=v.z,n=Math.cos(e),s=Math.sin(e),o=Math.cos(r),a=Math.sin(r),b=Math.cos(i),c=Math.sin(i);if(v.order==="XYZ"){let T=n*b,z=n*c,l=s*b,p=s*c;P[0]=o*b,P[4]=-o*c,P[8]=a,P[1]=z+l*a,P[5]=T-p*a,P[9]=-s*o,P[2]=p-T*a,P[6]=l+z*a,P[10]=n*o}else if(v.order==="YXZ"){let T=o*b,z=o*c,l=a*b,p=a*c;P[0]=T+p*s,P[4]=l*s-z,P[8]=n*a,P[1]=n*c,P[5]=n*b,P[9]=-s,P[2]=z*s-l,P[6]=p+T*s,P[10]=n*o}else if(v.order==="ZXY"){let T=o*b,z=o*c,l=a*b,p=a*c;P[0]=T-p*s,P[4]=-n*c,P[8]=l+z*s,P[1]=z+l*s,P[5]=n*b,P[9]=p-T*s,P[2]=-n*a,P[6]=s,P[10]=n*o}else if(v.order==="ZYX"){let T=n*b,z=n*c,l=s*b,p=s*c;P[0]=o*b,P[4]=l*a-z,P[8]=T*a+p,P[1]=o*c,P[5]=p*a+T,P[9]=z*a-l,P[2]=-a,P[6]=s*o,P[10]=n*o}else if(v.order==="YZX"){let T=n*o,z=n*a,l=s*o,p=s*a;P[0]=o*b,P[4]=p-T*c,P[8]=l*c+z,P[1]=c,P[5]=n*b,P[9]=-s*b,P[2]=-a*b,P[6]=z*c+l,P[10]=T-p*c}else if(v.order==="XZY"){let T=n*o,z=n*a,l=s*o,p=s*a;P[0]=o*b,P[4]=-c,P[8]=a*b,P[1]=T*c+p,P[5]=n*b,P[9]=z*c-l,P[2]=l*c-z,P[6]=s*b,P[10]=p*c+T}return P[3]=0,P[7]=0,P[11]=0,P[12]=0,P[13]=0,P[14]=0,P[15]=1,this}makeRotationFromQuaternion(v){return this.compose(fo,v,Ao)}lookAt(v,P,e){let r=this.elements;return OP.subVectors(v,P),OP.lengthSq()===0&&(OP.z=1),OP.normalize(),xe.crossVectors(e,OP),xe.lengthSq()===0&&(Math.abs(e.z)===1?OP.x+=1e-4:OP.z+=1e-4,OP.normalize(),xe.crossVectors(e,OP)),xe.normalize(),Ar.crossVectors(OP,xe),r[0]=xe.x,r[4]=Ar.x,r[8]=OP.x,r[1]=xe.y,r[5]=Ar.y,r[9]=OP.y,r[2]=xe.z,r[6]=Ar.z,r[10]=OP.z,this}multiply(v){return this.multiplyMatrices(this,v)}premultiply(v){return this.multiplyMatrices(v,this)}multiplyMatrices(v,P){let e=v.elements,r=P.elements,i=this.elements,n=e[0],s=e[4],o=e[8],a=e[12],b=e[1],c=e[5],T=e[9],z=e[13],l=e[2],p=e[6],u=e[10],j=e[14],f=e[3],x=e[7],g=e[11],m=e[15],w=r[0],A=r[4],h=r[8],d=r[12],M=r[1],U=r[5],Y=r[9],K=r[13],C=r[2],W=r[6],H=r[10],J=r[14],ev=r[3],F=r[7],$=r[11],Pv=r[15];return i[0]=n*w+s*M+o*C+a*ev,i[4]=n*A+s*U+o*W+a*F,i[8]=n*h+s*Y+o*H+a*$,i[12]=n*d+s*K+o*J+a*Pv,i[1]=b*w+c*M+T*C+z*ev,i[5]=b*A+c*U+T*W+z*F,i[9]=b*h+c*Y+T*H+z*$,i[13]=b*d+c*K+T*J+z*Pv,i[2]=l*w+p*M+u*C+j*ev,i[6]=l*A+p*U+u*W+j*F,i[10]=l*h+p*Y+u*H+j*$,i[14]=l*d+p*K+u*J+j*Pv,i[3]=f*w+x*M+g*C+m*ev,i[7]=f*A+x*U+g*W+m*F,i[11]=f*h+x*Y+g*H+m*$,i[15]=f*d+x*K+g*J+m*Pv,this}multiplyScalar(v){let P=this.elements;return P[0]*=v,P[4]*=v,P[8]*=v,P[12]*=v,P[1]*=v,P[5]*=v,P[9]*=v,P[13]*=v,P[2]*=v,P[6]*=v,P[10]*=v,P[14]*=v,P[3]*=v,P[7]*=v,P[11]*=v,P[15]*=v,this}determinant(){let v=this.elements,P=v[0],e=v[4],r=v[8],i=v[12],n=v[1],s=v[5],o=v[9],a=v[13],b=v[2],c=v[6],T=v[10],z=v[14],l=v[3],p=v[7],u=v[11],j=v[15],f=o*z-a*T,x=s*z-a*c,g=s*T-o*c,m=n*z-a*b,w=n*T-o*b,A=n*c-s*b;return P*(p*f-u*x+j*g)-e*(l*f-u*m+j*w)+r*(l*x-p*m+j*A)-i*(l*g-p*w+u*A)}determinantAffine(){let v=this.elements,P=v[0],e=v[4],r=v[8],i=v[1],n=v[5],s=v[9],o=v[2],a=v[6],b=v[10];return P*(n*b-s*a)-e*(i*b-s*o)+r*(i*a-n*o)}transpose(){let v=this.elements,P;return P=v[1],v[1]=v[4],v[4]=P,P=v[2],v[2]=v[8],v[8]=P,P=v[6],v[6]=v[9],v[9]=P,P=v[3],v[3]=v[12],v[12]=P,P=v[7],v[7]=v[13],v[13]=P,P=v[11],v[11]=v[14],v[14]=P,this}setPosition(v,P,e){let r=this.elements;return v.isVector3?(r[12]=v.x,r[13]=v.y,r[14]=v.z):(r[12]=v,r[13]=P,r[14]=e),this}invert(){let v=this.elements,P=v[0],e=v[1],r=v[2],i=v[3],n=v[4],s=v[5],o=v[6],a=v[7],b=v[8],c=v[9],T=v[10],z=v[11],l=v[12],p=v[13],u=v[14],j=v[15],f=P*s-e*n,x=P*o-r*n,g=P*a-i*n,m=e*o-r*s,w=e*a-i*s,A=r*a-i*o,h=b*p-c*l,d=b*u-T*l,M=b*j-z*l,U=c*u-T*p,Y=c*j-z*p,K=T*j-z*u,C=f*K-x*Y+g*U+m*M-w*d+A*h;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/C;return v[0]=(s*K-o*Y+a*U)*W,v[1]=(r*Y-e*K-i*U)*W,v[2]=(p*A-u*w+j*m)*W,v[3]=(T*w-c*A-z*m)*W,v[4]=(o*M-n*K-a*d)*W,v[5]=(P*K-r*M+i*d)*W,v[6]=(u*g-l*A-j*x)*W,v[7]=(b*A-T*g+z*x)*W,v[8]=(n*Y-s*M+a*h)*W,v[9]=(e*M-P*Y-i*h)*W,v[10]=(l*w-p*g+j*f)*W,v[11]=(c*g-b*w-z*f)*W,v[12]=(s*d-n*U-o*h)*W,v[13]=(P*U-e*d+r*h)*W,v[14]=(p*x-l*m-u*f)*W,v[15]=(b*m-c*x+T*f)*W,this}scale(v){let P=this.elements,e=v.x,r=v.y,i=v.z;return P[0]*=e,P[4]*=r,P[8]*=i,P[1]*=e,P[5]*=r,P[9]*=i,P[2]*=e,P[6]*=r,P[10]*=i,P[3]*=e,P[7]*=r,P[11]*=i,this}getMaxScaleOnAxis(){let v=this.elements,P=v[0]*v[0]+v[1]*v[1]+v[2]*v[2],e=v[4]*v[4]+v[5]*v[5]+v[6]*v[6],r=v[8]*v[8]+v[9]*v[9]+v[10]*v[10];return Math.sqrt(Math.max(P,e,r))}makeTranslation(v,P,e){return v.isVector3?this.set(1,0,0,v.x,0,1,0,v.y,0,0,1,v.z,0,0,0,1):this.set(1,0,0,v,0,1,0,P,0,0,1,e,0,0,0,1),this}makeRotationX(v){let P=Math.cos(v),e=Math.sin(v);return this.set(1,0,0,0,0,P,-e,0,0,e,P,0,0,0,0,1),this}makeRotationY(v){let P=Math.cos(v),e=Math.sin(v);return this.set(P,0,e,0,0,1,0,0,-e,0,P,0,0,0,0,1),this}makeRotationZ(v){let P=Math.cos(v),e=Math.sin(v);return this.set(P,-e,0,0,e,P,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(v,P){let e=Math.cos(P),r=Math.sin(P),i=1-e,n=v.x,s=v.y,o=v.z,a=i*n,b=i*s;return this.set(a*n+e,a*s-r*o,a*o+r*s,0,a*s+r*o,b*s+e,b*o-r*n,0,a*o-r*s,b*o+r*n,i*o*o+e,0,0,0,0,1),this}makeScale(v,P,e){return this.set(v,0,0,0,0,P,0,0,0,0,e,0,0,0,0,1),this}makeShear(v,P,e,r,i,n){return this.set(1,e,i,0,v,1,n,0,P,r,1,0,0,0,0,1),this}compose(v,P,e){let r=this.elements,i=P._x,n=P._y,s=P._z,o=P._w,a=i+i,b=n+n,c=s+s,T=i*a,z=i*b,l=i*c,p=n*b,u=n*c,j=s*c,f=o*a,x=o*b,g=o*c,m=e.x,w=e.y,A=e.z;return r[0]=(1-(p+j))*m,r[1]=(z+g)*m,r[2]=(l-x)*m,r[3]=0,r[4]=(z-g)*w,r[5]=(1-(T+j))*w,r[6]=(u+f)*w,r[7]=0,r[8]=(l+x)*A,r[9]=(u-f)*A,r[10]=(1-(T+p))*A,r[11]=0,r[12]=v.x,r[13]=v.y,r[14]=v.z,r[15]=1,this}decompose(v,P,e){let r=this.elements;v.x=r[12],v.y=r[13],v.z=r[14];let i=this.determinantAffine();if(i===0)return e.set(1,1,1),P.identity(),this;let n=bt.set(r[0],r[1],r[2]).length(),s=bt.set(r[4],r[5],r[6]).length(),o=bt.set(r[8],r[9],r[10]).length();i<0&&(n=-n),XP.copy(this);let a=1/n,b=1/s,c=1/o;return XP.elements[0]*=a,XP.elements[1]*=a,XP.elements[2]*=a,XP.elements[4]*=b,XP.elements[5]*=b,XP.elements[6]*=b,XP.elements[8]*=c,XP.elements[9]*=c,XP.elements[10]*=c,P.setFromRotationMatrix(XP),e.x=n,e.y=s,e.z=o,this}makePerspective(v,P,e,r,i,n,s=Pe,o=!1){let a=this.elements,b=2*i/(P-v),c=2*i/(e-r),T=(P+v)/(P-v),z=(e+r)/(e-r),l,p;if(o)l=i/(n-i),p=n*i/(n-i);else if(s===Pe)l=-(n+i)/(n-i),p=-2*n*i/(n-i);else if(s===Ht)l=-n/(n-i),p=-n*i/(n-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return a[0]=b,a[4]=0,a[8]=T,a[12]=0,a[1]=0,a[5]=c,a[9]=z,a[13]=0,a[2]=0,a[6]=0,a[10]=l,a[14]=p,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(v,P,e,r,i,n,s=Pe,o=!1){let a=this.elements,b=2/(P-v),c=2/(e-r),T=-(P+v)/(P-v),z=-(e+r)/(e-r),l,p;if(o)l=1/(n-i),p=n/(n-i);else if(s===Pe)l=-2/(n-i),p=-(n+i)/(n-i);else if(s===Ht)l=-1/(n-i),p=-i/(n-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return a[0]=b,a[4]=0,a[8]=0,a[12]=T,a[1]=0,a[5]=c,a[9]=0,a[13]=z,a[2]=0,a[6]=0,a[10]=l,a[14]=p,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(v){let P=this.elements,e=v.elements;for(let r=0;r<16;r++)if(P[r]!==e[r])return!1;return!0}fromArray(v,P=0){for(let e=0;e<16;e++)this.elements[e]=v[e+P];return this}toArray(v=[],P=0){let e=this.elements;return v[P]=e[0],v[P+1]=e[1],v[P+2]=e[2],v[P+3]=e[3],v[P+4]=e[4],v[P+5]=e[5],v[P+6]=e[6],v[P+7]=e[7],v[P+8]=e[8],v[P+9]=e[9],v[P+10]=e[10],v[P+11]=e[11],v[P+12]=e[12],v[P+13]=e[13],v[P+14]=e[14],v[P+15]=e[15],v}};fi.prototype.isMatrix4=!0;var aP=fi,bt=new G,XP=new aP,fo=new G(0,0,0),Ao=new G(1,1,1),xe=new G,Ar=new G,OP=new G,cn=new aP,un=new De,Ie=class t{constructor(v=0,P=0,e=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=v,this._y=P,this._z=e,this._order=r}get x(){return this._x}set x(v){this._x=v,this._onChangeCallback()}get y(){return this._y}set y(v){this._y=v,this._onChangeCallback()}get z(){return this._z}set z(v){this._z=v,this._onChangeCallback()}get order(){return this._order}set order(v){this._order=v,this._onChangeCallback()}set(v,P,e,r=this._order){return this._x=v,this._y=P,this._z=e,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(v){return this._x=v._x,this._y=v._y,this._z=v._z,this._order=v._order,this._onChangeCallback(),this}setFromRotationMatrix(v,P=this._order,e=!0){let r=v.elements,i=r[0],n=r[4],s=r[8],o=r[1],a=r[5],b=r[9],c=r[2],T=r[6],z=r[10];switch(P){case"XYZ":this._y=Math.asin(Gv(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-b,z),this._z=Math.atan2(-n,i)):(this._x=Math.atan2(T,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Gv(b,-1,1)),Math.abs(b)<.9999999?(this._y=Math.atan2(s,z),this._z=Math.atan2(o,a)):(this._y=Math.atan2(-c,i),this._z=0);break;case"ZXY":this._x=Math.asin(Gv(T,-1,1)),Math.abs(T)<.9999999?(this._y=Math.atan2(-c,z),this._z=Math.atan2(-n,a)):(this._y=0,this._z=Math.atan2(o,i));break;case"ZYX":this._y=Math.asin(-Gv(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(T,z),this._z=Math.atan2(o,i)):(this._x=0,this._z=Math.atan2(-n,a));break;case"YZX":this._z=Math.asin(Gv(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-b,a),this._y=Math.atan2(-c,i)):(this._x=0,this._y=Math.atan2(s,z));break;case"XZY":this._z=Math.asin(-Gv(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(T,a),this._y=Math.atan2(s,i)):(this._x=Math.atan2(-b,z),this._y=0);break;default:Sv("Euler: .setFromRotationMatrix() encountered an unknown order: "+P)}return this._order=P,e===!0&&this._onChangeCallback(),this}setFromQuaternion(v,P,e){return cn.makeRotationFromQuaternion(v),this.setFromRotationMatrix(cn,P,e)}setFromVector3(v,P=this._order){return this.set(v.x,v.y,v.z,P)}reorder(v){return un.setFromEuler(this),this.setFromQuaternion(un,v)}equals(v){return v._x===this._x&&v._y===this._y&&v._z===this._z&&v._order===this._order}fromArray(v){return this._x=v[0],this._y=v[1],this._z=v[2],v[3]!==void 0&&(this._order=v[3]),this._onChangeCallback(),this}toArray(v=[],P=0){return v[P]=this._x,v[P+1]=this._y,v[P+2]=this._z,v[P+3]=this._order,v}_onChange(v){return this._onChangeCallback=v,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ie.DEFAULT_ORDER="XYZ";var _t=class{constructor(){this.mask=1}set(v){this.mask=(1<<v|0)>>>0}enable(v){this.mask|=1<<v|0}enableAll(){this.mask=-1}toggle(v){this.mask^=1<<v|0}disable(v){this.mask&=~(1<<v|0)}disableAll(){this.mask=0}test(v){return(this.mask&v.mask)!==0}isEnabled(v){return(this.mask&(1<<v|0))!==0}},So=0,Ln=new G,jt=new De,le=new aP,Sr=new G,Rt=new G,xo=new G,ko=new De,ln=new G(1,0,0),hn=new G(0,1,0),gn=new G(0,0,1),mn={type:"added"},Eo={type:"removed"},Dt={type:"childadded",child:null},x7={type:"childremoved",child:null},VP=class t extends je{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let v=new G,P=new Ie,e=new De,r=new G(1,1,1);function i(){e.setFromEuler(P,!1)}function n(){P.setFromQuaternion(e,void 0,!1)}P._onChange(i),e._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:v},rotation:{configurable:!0,enumerable:!0,value:P},quaternion:{configurable:!0,enumerable:!0,value:e},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new aP},normalMatrix:{value:new kv}}),this.matrix=new aP,this.matrixWorld=new aP,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _t,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(v){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(v),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(v){return this.quaternion.premultiply(v),this}setRotationFromAxisAngle(v,P){this.quaternion.setFromAxisAngle(v,P)}setRotationFromEuler(v){this.quaternion.setFromEuler(v,!0)}setRotationFromMatrix(v){this.quaternion.setFromRotationMatrix(v)}setRotationFromQuaternion(v){this.quaternion.copy(v)}rotateOnAxis(v,P){return jt.setFromAxisAngle(v,P),this.quaternion.multiply(jt),this}rotateOnWorldAxis(v,P){return jt.setFromAxisAngle(v,P),this.quaternion.premultiply(jt),this}rotateX(v){return this.rotateOnAxis(ln,v)}rotateY(v){return this.rotateOnAxis(hn,v)}rotateZ(v){return this.rotateOnAxis(gn,v)}translateOnAxis(v,P){return Ln.copy(v).applyQuaternion(this.quaternion),this.position.add(Ln.multiplyScalar(P)),this}translateX(v){return this.translateOnAxis(ln,v)}translateY(v){return this.translateOnAxis(hn,v)}translateZ(v){return this.translateOnAxis(gn,v)}localToWorld(v){return this.updateWorldMatrix(!0,!1),v.applyMatrix4(this.matrixWorld)}worldToLocal(v){return this.updateWorldMatrix(!0,!1),v.applyMatrix4(le.copy(this.matrixWorld).invert())}lookAt(v,P,e){v.isVector3?Sr.copy(v):Sr.set(v,P,e);let r=this.parent;this.updateWorldMatrix(!0,!1),Rt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?le.lookAt(Rt,Sr,this.up):le.lookAt(Sr,Rt,this.up),this.quaternion.setFromRotationMatrix(le),r&&(le.extractRotation(r.matrixWorld),jt.setFromRotationMatrix(le),this.quaternion.premultiply(jt.invert()))}add(v){if(arguments.length>1){for(let P=0;P<arguments.length;P++)this.add(arguments[P]);return this}return v===this?(xv("Object3D.add: object can't be added as a child of itself.",v),this):(v&&v.isObject3D?(v.removeFromParent(),v.parent=this,this.children.push(v),v.dispatchEvent(mn),Dt.child=v,this.dispatchEvent(Dt),Dt.child=null):xv("Object3D.add: object not an instance of THREE.Object3D.",v),this)}remove(v){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let P=this.children.indexOf(v);return P!==-1&&(v.parent=null,this.children.splice(P,1),v.dispatchEvent(Eo),x7.child=v,this.dispatchEvent(x7),x7.child=null),this}removeFromParent(){let v=this.parent;return v!==null&&v.remove(this),this}clear(){return this.remove(...this.children)}attach(v){return this.updateWorldMatrix(!0,!1),le.copy(this.matrixWorld).invert(),v.parent!==null&&(v.parent.updateWorldMatrix(!0,!1),le.multiply(v.parent.matrixWorld)),v.applyMatrix4(le),v.removeFromParent(),v.parent=this,this.children.push(v),v.updateWorldMatrix(!1,!0),v.dispatchEvent(mn),Dt.child=v,this.dispatchEvent(Dt),Dt.child=null,this}getObjectById(v){return this.getObjectByProperty("id",v)}getObjectByName(v){return this.getObjectByProperty("name",v)}getObjectByProperty(v,P){if(this[v]===P)return this;for(let e=0,r=this.children.length;e<r;e++){let n=this.children[e].getObjectByProperty(v,P);if(n!==void 0)return n}}getObjectsByProperty(v,P,e=[]){this[v]===P&&e.push(this);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].getObjectsByProperty(v,P,e);return e}getWorldPosition(v){return this.updateWorldMatrix(!0,!1),v.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(v){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rt,v,xo),v}getWorldScale(v){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rt,ko,v),v}getWorldDirection(v){this.updateWorldMatrix(!0,!1);let P=this.matrixWorld.elements;return v.set(P[8],P[9],P[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(v){v(this);let P=this.children;for(let e=0,r=P.length;e<r;e++)P[e].traverse(v)}traverseVisible(v){if(this.visible===!1)return;v(this);let P=this.children;for(let e=0,r=P.length;e<r;e++)P[e].traverseVisible(v)}traverseAncestors(v){let P=this.parent;P!==null&&(v(P),P.traverseAncestors(v))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let v=this.pivot;if(v!==null){let P=v.x,e=v.y,r=v.z,i=this.matrix.elements;i[12]+=P-i[0]*P-i[4]*e-i[8]*r,i[13]+=e-i[1]*P-i[5]*e-i[9]*r,i[14]+=r-i[2]*P-i[6]*e-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(v){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||v)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,v=!0);let P=this.children;for(let e=0,r=P.length;e<r;e++)P[e].updateMatrixWorld(v)}updateWorldMatrix(v,P,e=!1){let r=this.parent;if(v===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0),P===!0){let i=this.children;for(let n=0,s=i.length;n<s;n++)i[n].updateWorldMatrix(!1,!0,e)}}toJSON(v){let P=v===void 0||typeof v=="string",e={};P&&(v={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},e.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(s=>({...s})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(v),r.indirectTexture=this._indirectTexture.toJSON(v),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(v)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(s,o){return s[o.uuid]===void 0&&(s[o.uuid]=o.toJSON(v)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(v).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(v).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(v.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let o=s.shapes;if(Array.isArray(o))for(let a=0,b=o.length;a<b;a++){let c=o[a];i(v.shapes,c)}else i(v.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(v.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let o=0,a=this.material.length;o<a;o++)s.push(i(v.materials,this.material[o]));r.material=s}else r.material=i(v.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].toJSON(v).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){let o=this.animations[s];r.animations.push(i(v.animations,o))}}if(P){let s=n(v.geometries),o=n(v.materials),a=n(v.textures),b=n(v.images),c=n(v.shapes),T=n(v.skeletons),z=n(v.animations),l=n(v.nodes);s.length>0&&(e.geometries=s),o.length>0&&(e.materials=o),a.length>0&&(e.textures=a),b.length>0&&(e.images=b),c.length>0&&(e.shapes=c),T.length>0&&(e.skeletons=T),z.length>0&&(e.animations=z),l.length>0&&(e.nodes=l)}return e.object=r,e;function n(s){let o=[];for(let a in s){let b=s[a];delete b.metadata,o.push(b)}return o}}clone(v){return new this.constructor().copy(this,v)}copy(v,P=!0){if(this.name=v.name,this.up.copy(v.up),this.position.copy(v.position),this.rotation.order=v.rotation.order,this.quaternion.copy(v.quaternion),this.scale.copy(v.scale),this.pivot=v.pivot!==null?v.pivot.clone():null,this.matrix.copy(v.matrix),this.matrixWorld.copy(v.matrixWorld),this.matrixAutoUpdate=v.matrixAutoUpdate,this.matrixWorldAutoUpdate=v.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=v.matrixWorldNeedsUpdate,this.layers.mask=v.layers.mask,this.visible=v.visible,this.castShadow=v.castShadow,this.receiveShadow=v.receiveShadow,this.frustumCulled=v.frustumCulled,this.renderOrder=v.renderOrder,this.static=v.static,this.animations=v.animations.slice(),this.userData=JSON.parse(JSON.stringify(v.userData)),P===!0)for(let e=0;e<v.children.length;e++){let r=v.children[e];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};VP.DEFAULT_UP=new G(0,1,0);VP.DEFAULT_MATRIX_AUTO_UPDATE=!0;VP.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ye=class extends VP{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mo={type:"move"},St=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(v){return this._targetRay!==null&&this._targetRay.dispatchEvent(v),this._grip!==null&&this._grip.dispatchEvent(v),this._hand!==null&&this._hand.dispatchEvent(v),this}connect(v){if(v&&v.hand){let P=this._hand;if(P)for(let e of v.hand.values())this._getHandJoint(P,e)}return this.dispatchEvent({type:"connected",data:v}),this}disconnect(v){return this.dispatchEvent({type:"disconnected",data:v}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(v,P,e){let r=null,i=null,n=null,s=this._targetRay,o=this._grip,a=this._hand;if(v&&P.session.visibilityState!=="visible-blurred"){if(a&&v.hand){n=!0;for(let p of v.hand.values()){let u=P.getJointPose(p,e),j=this._getHandJoint(a,p);u!==null&&(j.matrix.fromArray(u.transform.matrix),j.matrix.decompose(j.position,j.rotation,j.scale),j.matrixWorldNeedsUpdate=!0,j.jointRadius=u.radius),j.visible=u!==null}let b=a.joints["index-finger-tip"],c=a.joints["thumb-tip"],T=b.position.distanceTo(c.position),z=.02,l=.005;a.inputState.pinching&&T>z+l?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:v.handedness,target:this})):!a.inputState.pinching&&T<=z-l&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:v.handedness,target:this}))}else o!==null&&v.gripSpace&&(i=P.getPose(v.gripSpace,e),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:v,target:this})));s!==null&&(r=P.getPose(v.targetRaySpace,e),r===null&&i!==null&&(r=i),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Mo)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=i!==null),a!==null&&(a.visible=n!==null),this}_getHandJoint(v,P){if(v.joints[P.jointName]===void 0){let e=new ye;e.matrixAutoUpdate=!1,e.visible=!1,v.joints[P.jointName]=e,v.add(e)}return v.joints[P.jointName]}},Ds={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ke={h:0,s:0,l:0},xr={h:0,s:0,l:0};function k7(t,v,P){return P<0&&(P+=1),P>1&&(P-=1),P<1/6?t+(v-t)*6*P:P<1/2?v:P<2/3?t+(v-t)*6*(2/3-P):t}var Rv=class{constructor(v,P,e){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(v,P,e)}set(v,P,e){if(P===void 0&&e===void 0){let r=v;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(v,P,e);return this}setScalar(v){return this.r=v,this.g=v,this.b=v,this}setHex(v,P=kP){return v=Math.floor(v),this.r=(v>>16&255)/255,this.g=(v>>8&255)/255,this.b=(v&255)/255,Ov.colorSpaceToWorking(this,P),this}setRGB(v,P,e,r=Ov.workingColorSpace){return this.r=v,this.g=P,this.b=e,Ov.colorSpaceToWorking(this,r),this}setHSL(v,P,e,r=Ov.workingColorSpace){if(v=mo(v,1),P=Gv(P,0,1),e=Gv(e,0,1),P===0)this.r=this.g=this.b=e;else{let i=e<=.5?e*(1+P):e+P-e*P,n=2*e-i;this.r=k7(n,i,v+1/3),this.g=k7(n,i,v),this.b=k7(n,i,v-1/3)}return Ov.colorSpaceToWorking(this,r),this}setStyle(v,P=kP){function e(i){i!==void 0&&parseFloat(i)<1&&Sv("Color: Alpha component of "+v+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(v)){let i,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return e(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,P);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return e(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,P);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return e(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,P);break;default:Sv("Color: Unknown color model "+v)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(v)){let i=r[1],n=i.length;if(n===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,P);if(n===6)return this.setHex(parseInt(i,16),P);Sv("Color: Invalid hex color "+v)}else if(v&&v.length>0)return this.setColorName(v,P);return this}setColorName(v,P=kP){let e=Ds[v.toLowerCase()];return e!==void 0?this.setHex(e,P):Sv("Color: Unknown color "+v),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(v){return this.r=v.r,this.g=v.g,this.b=v.b,this}copySRGBToLinear(v){return this.r=we(v.r),this.g=we(v.g),this.b=we(v.b),this}copyLinearToSRGB(v){return this.r=wt(v.r),this.g=wt(v.g),this.b=wt(v.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(v=kP){return Ov.workingToColorSpace(dP.copy(this),v),Math.round(Gv(dP.r*255,0,255))*65536+Math.round(Gv(dP.g*255,0,255))*256+Math.round(Gv(dP.b*255,0,255))}getHexString(v=kP){return("000000"+this.getHex(v).toString(16)).slice(-6)}getHSL(v,P=Ov.workingColorSpace){Ov.workingToColorSpace(dP.copy(this),P);let e=dP.r,r=dP.g,i=dP.b,n=Math.max(e,r,i),s=Math.min(e,r,i),o,a,b=(s+n)/2;if(s===n)o=0,a=0;else{let c=n-s;switch(a=b<=.5?c/(n+s):c/(2-n-s),n){case e:o=(r-i)/c+(r<i?6:0);break;case r:o=(i-e)/c+2;break;case i:o=(e-r)/c+4;break}o/=6}return v.h=o,v.s=a,v.l=b,v}getRGB(v,P=Ov.workingColorSpace){return Ov.workingToColorSpace(dP.copy(this),P),v.r=dP.r,v.g=dP.g,v.b=dP.b,v}getStyle(v=kP){Ov.workingToColorSpace(dP.copy(this),v);let P=dP.r,e=dP.g,r=dP.b;return v!==kP?`color(${v} ${P.toFixed(3)} ${e.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(P*255)},${Math.round(e*255)},${Math.round(r*255)})`}offsetHSL(v,P,e){return this.getHSL(ke),this.setHSL(ke.h+v,ke.s+P,ke.l+e)}add(v){return this.r+=v.r,this.g+=v.g,this.b+=v.b,this}addColors(v,P){return this.r=v.r+P.r,this.g=v.g+P.g,this.b=v.b+P.b,this}addScalar(v){return this.r+=v,this.g+=v,this.b+=v,this}sub(v){return this.r=Math.max(0,this.r-v.r),this.g=Math.max(0,this.g-v.g),this.b=Math.max(0,this.b-v.b),this}multiply(v){return this.r*=v.r,this.g*=v.g,this.b*=v.b,this}multiplyScalar(v){return this.r*=v,this.g*=v,this.b*=v,this}lerp(v,P){return this.r+=(v.r-this.r)*P,this.g+=(v.g-this.g)*P,this.b+=(v.b-this.b)*P,this}lerpColors(v,P,e){return this.r=v.r+(P.r-v.r)*e,this.g=v.g+(P.g-v.g)*e,this.b=v.b+(P.b-v.b)*e,this}lerpHSL(v,P){this.getHSL(ke),v.getHSL(xr);let e=w7(ke.h,xr.h,P),r=w7(ke.s,xr.s,P),i=w7(ke.l,xr.l,P);return this.setHSL(e,r,i),this}setFromVector3(v){return this.r=v.x,this.g=v.y,this.b=v.z,this}applyMatrix3(v){let P=this.r,e=this.g,r=this.b,i=v.elements;return this.r=i[0]*P+i[3]*e+i[6]*r,this.g=i[1]*P+i[4]*e+i[7]*r,this.b=i[2]*P+i[5]*e+i[8]*r,this}equals(v){return v.r===this.r&&v.g===this.g&&v.b===this.b}fromArray(v,P=0){return this.r=v[P],this.g=v[P+1],this.b=v[P+2],this}toArray(v=[],P=0){return v[P]=this.r,v[P+1]=this.g,v[P+2]=this.b,v}fromBufferAttribute(v,P){return this.r=v.getX(P),this.g=v.getY(P),this.b=v.getZ(P),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dP=new Rv;Rv.NAMES=Ds;var $t=class extends VP{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ie,this.environmentIntensity=1,this.environmentRotation=new Ie,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(v,P){return super.copy(v,P),v.background!==null&&(this.background=v.background.clone()),v.environment!==null&&(this.environment=v.environment.clone()),v.fog!==null&&(this.fog=v.fog.clone()),this.backgroundBlurriness=v.backgroundBlurriness,this.backgroundIntensity=v.backgroundIntensity,this.backgroundRotation.copy(v.backgroundRotation),this.environmentIntensity=v.environmentIntensity,this.environmentRotation.copy(v.environmentRotation),v.overrideMaterial!==null&&(this.overrideMaterial=v.overrideMaterial.clone()),this.matrixAutoUpdate=v.matrixAutoUpdate,this}toJSON(v){let P=super.toJSON(v);return this.fog!==null&&(P.object.fog=this.fog.toJSON()),P.object.backgroundBlurriness=this.backgroundBlurriness,P.object.backgroundIntensity=this.backgroundIntensity,P.object.backgroundRotation=this.backgroundRotation.toArray(),P.object.environmentIntensity=this.environmentIntensity,P.object.environmentRotation=this.environmentRotation.toArray(),P}},_P=new G,he=new G,E7=new G,ge=new G,ct=new G,ut=new G,pn=new G,M7=new G,C7=new G,U7=new G,I7=new sP,Q7=new sP,q7=new sP,Ue=class t{constructor(v=new G,P=new G,e=new G){this.a=v,this.b=P,this.c=e}static getNormal(v,P,e,r){r.subVectors(e,P),_P.subVectors(v,P),r.cross(_P);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(v,P,e,r,i){_P.subVectors(r,P),he.subVectors(e,P),E7.subVectors(v,P);let n=_P.dot(_P),s=_P.dot(he),o=_P.dot(E7),a=he.dot(he),b=he.dot(E7),c=n*a-s*s;if(c===0)return i.set(0,0,0),null;let T=1/c,z=(a*o-s*b)*T,l=(n*b-s*o)*T;return i.set(1-z-l,l,z)}static containsPoint(v,P,e,r){return this.getBarycoord(v,P,e,r,ge)===null?!1:ge.x>=0&&ge.y>=0&&ge.x+ge.y<=1}static getInterpolation(v,P,e,r,i,n,s,o){return this.getBarycoord(v,P,e,r,ge)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(i,ge.x),o.addScaledVector(n,ge.y),o.addScaledVector(s,ge.z),o)}static getInterpolatedAttribute(v,P,e,r,i,n){return I7.setScalar(0),Q7.setScalar(0),q7.setScalar(0),I7.fromBufferAttribute(v,P),Q7.fromBufferAttribute(v,e),q7.fromBufferAttribute(v,r),n.setScalar(0),n.addScaledVector(I7,i.x),n.addScaledVector(Q7,i.y),n.addScaledVector(q7,i.z),n}static isFrontFacing(v,P,e,r){return _P.subVectors(e,P),he.subVectors(v,P),_P.cross(he).dot(r)<0}set(v,P,e){return this.a.copy(v),this.b.copy(P),this.c.copy(e),this}setFromPointsAndIndices(v,P,e,r){return this.a.copy(v[P]),this.b.copy(v[e]),this.c.copy(v[r]),this}setFromAttributeAndIndices(v,P,e,r){return this.a.fromBufferAttribute(v,P),this.b.fromBufferAttribute(v,e),this.c.fromBufferAttribute(v,r),this}clone(){return new this.constructor().copy(this)}copy(v){return this.a.copy(v.a),this.b.copy(v.b),this.c.copy(v.c),this}getArea(){return _P.subVectors(this.c,this.b),he.subVectors(this.a,this.b),_P.cross(he).length()*.5}getMidpoint(v){return v.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(v){return t.getNormal(this.a,this.b,this.c,v)}getPlane(v){return v.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(v,P){return t.getBarycoord(v,this.a,this.b,this.c,P)}getInterpolation(v,P,e,r,i){return t.getInterpolation(v,this.a,this.b,this.c,P,e,r,i)}containsPoint(v){return t.containsPoint(v,this.a,this.b,this.c)}isFrontFacing(v){return t.isFrontFacing(this.a,this.b,this.c,v)}intersectsBox(v){return v.intersectsTriangle(this)}closestPointToPoint(v,P){let e=this.a,r=this.b,i=this.c,n,s;ct.subVectors(r,e),ut.subVectors(i,e),M7.subVectors(v,e);let o=ct.dot(M7),a=ut.dot(M7);if(o<=0&&a<=0)return P.copy(e);C7.subVectors(v,r);let b=ct.dot(C7),c=ut.dot(C7);if(b>=0&&c<=b)return P.copy(r);let T=o*c-b*a;if(T<=0&&o>=0&&b<=0)return n=o/(o-b),P.copy(e).addScaledVector(ct,n);U7.subVectors(v,i);let z=ct.dot(U7),l=ut.dot(U7);if(l>=0&&z<=l)return P.copy(i);let p=z*a-o*l;if(p<=0&&a>=0&&l<=0)return s=a/(a-l),P.copy(e).addScaledVector(ut,s);let u=b*l-z*c;if(u<=0&&c-b>=0&&z-l>=0)return pn.subVectors(i,r),s=(c-b)/(c-b+(z-l)),P.copy(r).addScaledVector(pn,s);let j=1/(u+p+T);return n=p*j,s=T*j,P.copy(e).addScaledVector(ct,n).addScaledVector(ut,s)}equals(v){return v.a.equals(this.a)&&v.b.equals(this.b)&&v.c.equals(this.c)}},Qe=class{constructor(v=new G(1/0,1/0,1/0),P=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=v,this.max=P}set(v,P){return this.min.copy(v),this.max.copy(P),this}setFromArray(v){this.makeEmpty();for(let P=0,e=v.length;P<e;P+=3)this.expandByPoint($P.fromArray(v,P));return this}setFromBufferAttribute(v){this.makeEmpty();for(let P=0,e=v.count;P<e;P++)this.expandByPoint($P.fromBufferAttribute(v,P));return this}setFromPoints(v){this.makeEmpty();for(let P=0,e=v.length;P<e;P++)this.expandByPoint(v[P]);return this}setFromCenterAndSize(v,P){let e=$P.copy(P).multiplyScalar(.5);return this.min.copy(v).sub(e),this.max.copy(v).add(e),this}setFromObject(v,P=!1){return this.makeEmpty(),this.expandByObject(v,P)}clone(){return new this.constructor().copy(this)}copy(v){return this.min.copy(v.min),this.max.copy(v.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(v){return this.isEmpty()?v.set(0,0,0):v.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(v){return this.isEmpty()?v.set(0,0,0):v.subVectors(this.max,this.min)}expandByPoint(v){return this.min.min(v),this.max.max(v),this}expandByVector(v){return this.min.sub(v),this.max.add(v),this}expandByScalar(v){return this.min.addScalar(-v),this.max.addScalar(v),this}expandByObject(v,P=!1){v.updateWorldMatrix(!1,!1);let e=v.geometry;if(e!==void 0){let i=e.getAttribute("position");if(P===!0&&i!==void 0&&v.isInstancedMesh!==!0)for(let n=0,s=i.count;n<s;n++)v.isMesh===!0?v.getVertexPosition(n,$P):$P.fromBufferAttribute(i,n),$P.applyMatrix4(v.matrixWorld),this.expandByPoint($P);else v.boundingBox!==void 0?(v.boundingBox===null&&v.computeBoundingBox(),kr.copy(v.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)),kr.applyMatrix4(v.matrixWorld),this.union(kr)}let r=v.children;for(let i=0,n=r.length;i<n;i++)this.expandByObject(r[i],P);return this}containsPoint(v){return v.x>=this.min.x&&v.x<=this.max.x&&v.y>=this.min.y&&v.y<=this.max.y&&v.z>=this.min.z&&v.z<=this.max.z}containsBox(v){return this.min.x<=v.min.x&&v.max.x<=this.max.x&&this.min.y<=v.min.y&&v.max.y<=this.max.y&&this.min.z<=v.min.z&&v.max.z<=this.max.z}getParameter(v,P){return P.set((v.x-this.min.x)/(this.max.x-this.min.x),(v.y-this.min.y)/(this.max.y-this.min.y),(v.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(v){return v.max.x>=this.min.x&&v.min.x<=this.max.x&&v.max.y>=this.min.y&&v.min.y<=this.max.y&&v.max.z>=this.min.z&&v.min.z<=this.max.z}intersectsSphere(v){return this.clampPoint(v.center,$P),$P.distanceToSquared(v.center)<=v.radius*v.radius}intersectsPlane(v){let P,e;return v.normal.x>0?(P=v.normal.x*this.min.x,e=v.normal.x*this.max.x):(P=v.normal.x*this.max.x,e=v.normal.x*this.min.x),v.normal.y>0?(P+=v.normal.y*this.min.y,e+=v.normal.y*this.max.y):(P+=v.normal.y*this.max.y,e+=v.normal.y*this.min.y),v.normal.z>0?(P+=v.normal.z*this.min.z,e+=v.normal.z*this.max.z):(P+=v.normal.z*this.max.z,e+=v.normal.z*this.min.z),P<=-v.constant&&e>=-v.constant}intersectsTriangle(v){if(this.isEmpty())return!1;this.getCenter(Kt),Er.subVectors(this.max,Kt),Lt.subVectors(v.a,Kt),lt.subVectors(v.b,Kt),ht.subVectors(v.c,Kt),Ee.subVectors(lt,Lt),Me.subVectors(ht,lt),Ze.subVectors(Lt,ht);let P=[0,-Ee.z,Ee.y,0,-Me.z,Me.y,0,-Ze.z,Ze.y,Ee.z,0,-Ee.x,Me.z,0,-Me.x,Ze.z,0,-Ze.x,-Ee.y,Ee.x,0,-Me.y,Me.x,0,-Ze.y,Ze.x,0];return!Y7(P,Lt,lt,ht,Er)||(P=[1,0,0,0,1,0,0,0,1],!Y7(P,Lt,lt,ht,Er))?!1:(Mr.crossVectors(Ee,Me),P=[Mr.x,Mr.y,Mr.z],Y7(P,Lt,lt,ht,Er))}clampPoint(v,P){return P.copy(v).clamp(this.min,this.max)}distanceToPoint(v){return this.clampPoint(v,$P).distanceTo(v)}getBoundingSphere(v){return this.isEmpty()?v.makeEmpty():(this.getCenter(v.center),v.radius=this.getSize($P).length()*.5),v}intersect(v){return this.min.max(v.min),this.max.min(v.max),this.isEmpty()&&this.makeEmpty(),this}union(v){return this.min.min(v.min),this.max.max(v.max),this}applyMatrix4(v){return this.isEmpty()?this:(me[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(v),me[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(v),me[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(v),me[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(v),me[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(v),me[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(v),me[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(v),me[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(v),this.setFromPoints(me),this)}translate(v){return this.min.add(v),this.max.add(v),this}equals(v){return v.min.equals(this.min)&&v.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(v){return this.min.fromArray(v.min),this.max.fromArray(v.max),this}},me=[new G,new G,new G,new G,new G,new G,new G,new G],$P=new G,kr=new Qe,Lt=new G,lt=new G,ht=new G,Ee=new G,Me=new G,Ze=new G,Kt=new G,Er=new G,Mr=new G,Xe=new G;function Y7(t,v,P,e,r){for(let i=0,n=t.length-3;i<=n;i+=3){Xe.fromArray(t,i);let s=r.x*Math.abs(Xe.x)+r.y*Math.abs(Xe.y)+r.z*Math.abs(Xe.z),o=v.dot(Xe),a=P.dot(Xe),b=e.dot(Xe);if(Math.max(-Math.max(o,a,b),Math.min(o,a,b))>s)return!1}return!0}var bP=new G,Cr=new Wv,Co=0,FP=class extends je{constructor(v,P,e=!1){if(super(),Array.isArray(v))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Co++}),this.name="",this.array=v,this.itemSize=P,this.count=v!==void 0?v.length/P:0,this.normalized=e,this.usage=as,this.updateRanges=[],this.gpuType=re,this.version=0}onUploadCallback(){}set needsUpdate(v){v===!0&&this.version++}setUsage(v){return this.usage=v,this}addUpdateRange(v,P){this.updateRanges.push({start:v,count:P})}clearUpdateRanges(){this.updateRanges.length=0}copy(v){return this.name=v.name,this.array=new v.array.constructor(v.array),this.itemSize=v.itemSize,this.count=v.count,this.normalized=v.normalized,this.usage=v.usage,this.gpuType=v.gpuType,this}copyAt(v,P,e){v*=this.itemSize,e*=P.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[v+r]=P.array[e+r];return this}copyArray(v){return this.array.set(v),this}applyMatrix3(v){if(this.itemSize===2)for(let P=0,e=this.count;P<e;P++)Cr.fromBufferAttribute(this,P),Cr.applyMatrix3(v),this.setXY(P,Cr.x,Cr.y);else if(this.itemSize===3)for(let P=0,e=this.count;P<e;P++)bP.fromBufferAttribute(this,P),bP.applyMatrix3(v),this.setXYZ(P,bP.x,bP.y,bP.z);return this}applyMatrix4(v){for(let P=0,e=this.count;P<e;P++)bP.fromBufferAttribute(this,P),bP.applyMatrix4(v),this.setXYZ(P,bP.x,bP.y,bP.z);return this}applyNormalMatrix(v){for(let P=0,e=this.count;P<e;P++)bP.fromBufferAttribute(this,P),bP.applyNormalMatrix(v),this.setXYZ(P,bP.x,bP.y,bP.z);return this}transformDirection(v){for(let P=0,e=this.count;P<e;P++)bP.fromBufferAttribute(this,P),bP.transformDirection(v),this.setXYZ(P,bP.x,bP.y,bP.z);return this}set(v,P=0){return this.array.set(v,P),this}getComponent(v,P){let e=this.array[v*this.itemSize+P];return this.normalized&&(e=Wt(e,this.array)),e}setComponent(v,P,e){return this.normalized&&(e=IP(e,this.array)),this.array[v*this.itemSize+P]=e,this}getX(v){let P=this.array[v*this.itemSize];return this.normalized&&(P=Wt(P,this.array)),P}setX(v,P){return this.normalized&&(P=IP(P,this.array)),this.array[v*this.itemSize]=P,this}getY(v){let P=this.array[v*this.itemSize+1];return this.normalized&&(P=Wt(P,this.array)),P}setY(v,P){return this.normalized&&(P=IP(P,this.array)),this.array[v*this.itemSize+1]=P,this}getZ(v){let P=this.array[v*this.itemSize+2];return this.normalized&&(P=Wt(P,this.array)),P}setZ(v,P){return this.normalized&&(P=IP(P,this.array)),this.array[v*this.itemSize+2]=P,this}getW(v){let P=this.array[v*this.itemSize+3];return this.normalized&&(P=Wt(P,this.array)),P}setW(v,P){return this.normalized&&(P=IP(P,this.array)),this.array[v*this.itemSize+3]=P,this}setXY(v,P,e){return v*=this.itemSize,this.normalized&&(P=IP(P,this.array),e=IP(e,this.array)),this.array[v+0]=P,this.array[v+1]=e,this}setXYZ(v,P,e,r){return v*=this.itemSize,this.normalized&&(P=IP(P,this.array),e=IP(e,this.array),r=IP(r,this.array)),this.array[v+0]=P,this.array[v+1]=e,this.array[v+2]=r,this}setXYZW(v,P,e,r,i){return v*=this.itemSize,this.normalized&&(P=IP(P,this.array),e=IP(e,this.array),r=IP(r,this.array),i=IP(i,this.array)),this.array[v+0]=P,this.array[v+1]=e,this.array[v+2]=r,this.array[v+3]=i,this}onUpload(v){return this.onUploadCallback=v,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let v={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return v.name=this.name,v.usage=this.usage,v.gpuType=this.gpuType,v}dispose(){this.dispatchEvent({type:"dispose"})}};var vr=class extends FP{constructor(v,P,e){super(new Uint16Array(v),P,e)}};var Pr=class extends FP{constructor(v,P,e){super(new Uint32Array(v),P,e)}};var AP=class extends FP{constructor(v,P,e){super(new Float32Array(v),P,e)}},Uo=new Qe,Bt=new G,O7=new G,xt=class{constructor(v=new G,P=-1){this.isSphere=!0,this.center=v,this.radius=P}set(v,P){return this.center.copy(v),this.radius=P,this}setFromPoints(v,P){let e=this.center;P!==void 0?e.copy(P):Uo.setFromPoints(v).getCenter(e);let r=0;for(let i=0,n=v.length;i<n;i++)r=Math.max(r,e.distanceToSquared(v[i]));return this.radius=Math.sqrt(r),this}copy(v){return this.center.copy(v.center),this.radius=v.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(v){return v.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(v){return v.distanceTo(this.center)-this.radius}intersectsSphere(v){let P=this.radius+v.radius;return v.center.distanceToSquared(this.center)<=P*P}intersectsBox(v){return v.intersectsSphere(this)}intersectsPlane(v){return Math.abs(v.distanceToPoint(this.center))<=this.radius}clampPoint(v,P){let e=this.center.distanceToSquared(v);return P.copy(v),e>this.radius*this.radius&&(P.sub(this.center).normalize(),P.multiplyScalar(this.radius).add(this.center)),P}getBoundingBox(v){return this.isEmpty()?(v.makeEmpty(),v):(v.set(this.center,this.center),v.expandByScalar(this.radius),v)}applyMatrix4(v){return this.center.applyMatrix4(v),this.radius=this.radius*v.getMaxScaleOnAxis(),this}translate(v){return this.center.add(v),this}expandByPoint(v){if(this.isEmpty())return this.center.copy(v),this.radius=0,this;Bt.subVectors(v,this.center);let P=Bt.lengthSq();if(P>this.radius*this.radius){let e=Math.sqrt(P),r=(e-this.radius)*.5;this.center.addScaledVector(Bt,r/e),this.radius+=r}return this}union(v){return v.isEmpty()?this:this.isEmpty()?(this.copy(v),this):(this.center.equals(v.center)===!0?this.radius=Math.max(this.radius,v.radius):(O7.subVectors(v.center,this.center).setLength(v.radius),this.expandByPoint(Bt.copy(v.center).add(O7)),this.expandByPoint(Bt.copy(v.center).sub(O7))),this)}equals(v){return v.center.equals(this.center)&&v.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(v){return this.radius=v.radius,this.center.fromArray(v.center),this}},Io=0,BP=new aP,G7=new VP,gt=new G,GP=new Qe,Ft=new Qe,LP=new G,NP=class t extends je{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Io++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(v){return Array.isArray(v)?this.index=new(ho(v)?Pr:vr)(v,1):this.index=v,this}setIndirect(v,P=0){return this.indirect=v,this.indirectOffset=P,this}getIndirect(){return this.indirect}getAttribute(v){return this.attributes[v]}setAttribute(v,P){return this.attributes[v]=P,this}deleteAttribute(v){return delete this.attributes[v],this}hasAttribute(v){return this.attributes[v]!==void 0}addGroup(v,P,e=0){this.groups.push({start:v,count:P,materialIndex:e})}clearGroups(){this.groups=[]}setDrawRange(v,P){this.drawRange.start=v,this.drawRange.count=P}applyMatrix4(v){let P=this.attributes.position;P!==void 0&&(P.applyMatrix4(v),P.needsUpdate=!0);let e=this.attributes.normal;if(e!==void 0){let i=new kv().getNormalMatrix(v);e.applyNormalMatrix(i),e.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(v),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(v){return BP.makeRotationFromQuaternion(v),this.applyMatrix4(BP),this}rotateX(v){return BP.makeRotationX(v),this.applyMatrix4(BP),this}rotateY(v){return BP.makeRotationY(v),this.applyMatrix4(BP),this}rotateZ(v){return BP.makeRotationZ(v),this.applyMatrix4(BP),this}translate(v,P,e){return BP.makeTranslation(v,P,e),this.applyMatrix4(BP),this}scale(v,P,e){return BP.makeScale(v,P,e),this.applyMatrix4(BP),this}lookAt(v){return G7.lookAt(v),G7.updateMatrix(),this.applyMatrix4(G7.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gt).negate(),this.translate(gt.x,gt.y,gt.z),this}setFromPoints(v){let P=this.getAttribute("position");if(P===void 0){let e=[];for(let r=0,i=v.length;r<i;r++){let n=v[r];e.push(n.x,n.y,n.z||0)}this.setAttribute("position",new AP(e,3))}else{let e=Math.min(v.length,P.count);for(let r=0;r<e;r++){let i=v[r];P.setXYZ(r,i.x,i.y,i.z||0)}v.length>P.count&&Sv("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),P.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qe);let v=this.attributes.position,P=this.morphAttributes.position;if(v&&v.isGLBufferAttribute){xv("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(v!==void 0){if(this.boundingBox.setFromBufferAttribute(v),P)for(let e=0,r=P.length;e<r;e++){let i=P[e];GP.setFromBufferAttribute(i),this.morphTargetsRelative?(LP.addVectors(this.boundingBox.min,GP.min),this.boundingBox.expandByPoint(LP),LP.addVectors(this.boundingBox.max,GP.max),this.boundingBox.expandByPoint(LP)):(this.boundingBox.expandByPoint(GP.min),this.boundingBox.expandByPoint(GP.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xv('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xt);let v=this.attributes.position,P=this.morphAttributes.position;if(v&&v.isGLBufferAttribute){xv("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(v){let e=this.boundingSphere.center;if(GP.setFromBufferAttribute(v),P)for(let i=0,n=P.length;i<n;i++){let s=P[i];Ft.setFromBufferAttribute(s),this.morphTargetsRelative?(LP.addVectors(GP.min,Ft.min),GP.expandByPoint(LP),LP.addVectors(GP.max,Ft.max),GP.expandByPoint(LP)):(GP.expandByPoint(Ft.min),GP.expandByPoint(Ft.max))}GP.getCenter(e);let r=0;for(let i=0,n=v.count;i<n;i++)LP.fromBufferAttribute(v,i),r=Math.max(r,e.distanceToSquared(LP));if(P)for(let i=0,n=P.length;i<n;i++){let s=P[i],o=this.morphTargetsRelative;for(let a=0,b=s.count;a<b;a++)LP.fromBufferAttribute(s,a),o&&(gt.fromBufferAttribute(v,a),LP.add(gt)),r=Math.max(r,e.distanceToSquared(LP))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xv('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let v=this.index,P=this.attributes;if(v===null||P.position===void 0||P.normal===void 0||P.uv===void 0){xv("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let e=P.position,r=P.normal,i=P.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==e.count)&&(n=new FP(new Float32Array(4*e.count),4),this.setAttribute("tangent",n));let s=[],o=[];for(let h=0;h<e.count;h++)s[h]=new G,o[h]=new G;let a=new G,b=new G,c=new G,T=new Wv,z=new Wv,l=new Wv,p=new G,u=new G;function j(h,d,M){a.fromBufferAttribute(e,h),b.fromBufferAttribute(e,d),c.fromBufferAttribute(e,M),T.fromBufferAttribute(i,h),z.fromBufferAttribute(i,d),l.fromBufferAttribute(i,M),b.sub(a),c.sub(a),z.sub(T),l.sub(T);let U=1/(z.x*l.y-l.x*z.y);isFinite(U)&&(p.copy(b).multiplyScalar(l.y).addScaledVector(c,-z.y).multiplyScalar(U),u.copy(c).multiplyScalar(z.x).addScaledVector(b,-l.x).multiplyScalar(U),s[h].add(p),s[d].add(p),s[M].add(p),o[h].add(u),o[d].add(u),o[M].add(u))}let f=this.groups;f.length===0&&(f=[{start:0,count:v.count}]);for(let h=0,d=f.length;h<d;++h){let M=f[h],U=M.start,Y=M.count;for(let K=U,C=U+Y;K<C;K+=3)j(v.getX(K+0),v.getX(K+1),v.getX(K+2))}let x=new G,g=new G,m=new G,w=new G;function A(h){m.fromBufferAttribute(r,h),w.copy(m);let d=s[h];x.copy(d),x.sub(m.multiplyScalar(m.dot(d))).normalize(),g.crossVectors(w,d);let U=g.dot(o[h])<0?-1:1;n.setXYZW(h,x.x,x.y,x.z,U)}for(let h=0,d=f.length;h<d;++h){let M=f[h],U=M.start,Y=M.count;for(let K=U,C=U+Y;K<C;K+=3)A(v.getX(K+0)),A(v.getX(K+1)),A(v.getX(K+2))}this._transformed=!0}computeVertexNormals(){let v=this.index,P=this.getAttribute("position");if(P!==void 0){let e=this.getAttribute("normal");if(e===void 0||e.count!==P.count)e=new FP(new Float32Array(P.count*3),3),this.setAttribute("normal",e);else for(let T=0,z=e.count;T<z;T++)e.setXYZ(T,0,0,0);let r=new G,i=new G,n=new G,s=new G,o=new G,a=new G,b=new G,c=new G;if(v)for(let T=0,z=v.count;T<z;T+=3){let l=v.getX(T+0),p=v.getX(T+1),u=v.getX(T+2);r.fromBufferAttribute(P,l),i.fromBufferAttribute(P,p),n.fromBufferAttribute(P,u),b.subVectors(n,i),c.subVectors(r,i),b.cross(c),s.fromBufferAttribute(e,l),o.fromBufferAttribute(e,p),a.fromBufferAttribute(e,u),s.add(b),o.add(b),a.add(b),e.setXYZ(l,s.x,s.y,s.z),e.setXYZ(p,o.x,o.y,o.z),e.setXYZ(u,a.x,a.y,a.z)}else for(let T=0,z=P.count;T<z;T+=3)r.fromBufferAttribute(P,T+0),i.fromBufferAttribute(P,T+1),n.fromBufferAttribute(P,T+2),b.subVectors(n,i),c.subVectors(r,i),b.cross(c),e.setXYZ(T+0,b.x,b.y,b.z),e.setXYZ(T+1,b.x,b.y,b.z),e.setXYZ(T+2,b.x,b.y,b.z);this.normalizeNormals(),e.needsUpdate=!0}}normalizeNormals(){let v=this.attributes.normal;for(let P=0,e=v.count;P<e;P++)LP.fromBufferAttribute(v,P),LP.normalize(),v.setXYZ(P,LP.x,LP.y,LP.z)}toNonIndexed(){function v(s,o){let a=s.array,b=s.itemSize,c=s.normalized,T=new a.constructor(o.length*b),z=0,l=0;for(let p=0,u=o.length;p<u;p++){s.isInterleavedBufferAttribute?z=o[p]*s.data.stride+s.offset:z=o[p]*b;for(let j=0;j<b;j++)T[l++]=a[z++]}return new FP(T,b,c)}if(this.index===null)return Sv("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let P=new t,e=this.index.array,r=this.attributes;for(let s in r){let o=r[s],a=v(o,e);P.setAttribute(s,a)}let i=this.morphAttributes;for(let s in i){let o=[],a=i[s];for(let b=0,c=a.length;b<c;b++){let T=a[b],z=v(T,e);o.push(z)}P.morphAttributes[s]=o}P.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let s=0,o=n.length;s<o;s++){let a=n[s];P.addGroup(a.start,a.count,a.materialIndex)}return P}toJSON(){let v={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(v.uuid=this.uuid,v.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,v.name=this.name,Object.keys(this.userData).length>0&&(v.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let a in o)o[a]!==void 0&&(v[a]=o[a]);return v}v.data={attributes:{}};let P=this.index;P!==null&&(v.data.index={type:P.array.constructor.name,array:Array.prototype.slice.call(P.array)});let e=this.attributes;for(let o in e){let a=e[o];v.data.attributes[o]=a.toJSON(v.data)}let r={},i=!1;for(let o in this.morphAttributes){let a=this.morphAttributes[o],b=[];for(let c=0,T=a.length;c<T;c++){let z=a[c];b.push(z.toJSON(v.data))}b.length>0&&(r[o]=b,i=!0)}i&&(v.data.morphAttributes=r,v.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(v.data.groups=JSON.parse(JSON.stringify(n)));let s=this.boundingSphere;return s!==null&&(v.data.boundingSphere=s.toJSON()),v}clone(){return new this.constructor().copy(this)}copy(v){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let P={};this.name=v.name;let e=v.index;e!==null&&this.setIndex(e.clone());let r=v.attributes;for(let a in r){let b=r[a];this.setAttribute(a,b.clone(P))}let i=v.morphAttributes;for(let a in i){let b=[],c=i[a];for(let T=0,z=c.length;T<z;T++)b.push(c[T].clone(P));this.morphAttributes[a]=b}this.morphTargetsRelative=v.morphTargetsRelative;let n=v.groups;for(let a=0,b=n.length;a<b;a++){let c=n[a];this.addGroup(c.start,c.count,c.materialIndex)}let s=v.boundingBox;s!==null&&(this.boundingBox=s.clone());let o=v.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=v.drawRange.start,this.drawRange.count=v.drawRange.count,this.userData=v.userData,this._transformed=v._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var W7=new G,Qo=new G,qo=new kv,ve=class{constructor(v=new G(1,0,0),P=0){this.isPlane=!0,this.normal=v,this.constant=P}set(v,P){return this.normal.copy(v),this.constant=P,this}setComponents(v,P,e,r){return this.normal.set(v,P,e),this.constant=r,this}setFromNormalAndCoplanarPoint(v,P){return this.normal.copy(v),this.constant=-P.dot(this.normal),this}setFromCoplanarPoints(v,P,e){let r=W7.subVectors(e,P).cross(Qo.subVectors(v,P)).normalize();return this.setFromNormalAndCoplanarPoint(r,v),this}copy(v){return this.normal.copy(v.normal),this.constant=v.constant,this}normalize(){let v=1/this.normal.length();return this.normal.multiplyScalar(v),this.constant*=v,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(v){return this.normal.dot(v)+this.constant}distanceToSphere(v){return this.distanceToPoint(v.center)-v.radius}projectPoint(v,P){return P.copy(v).addScaledVector(this.normal,-this.distanceToPoint(v))}intersectLine(v,P,e=!0){let r=v.delta(W7),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(v.start)===0?P.copy(v.start):null;let n=-(v.start.dot(this.normal)+this.constant)/i;return e===!0&&(n<0||n>1)?null:P.copy(v.start).addScaledVector(r,n)}intersectsLine(v){let P=this.distanceToPoint(v.start),e=this.distanceToPoint(v.end);return P<0&&e>0||e<0&&P>0}intersectsBox(v){return v.intersectsPlane(this)}intersectsSphere(v){return v.intersectsPlane(this)}coplanarPoint(v){return v.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(v,P){let e=P||qo.getNormalMatrix(v),r=this.coplanarPoint(W7).applyMatrix4(v),i=this.normal.applyMatrix3(e).normalize();return this.constant=-r.dot(i),this}translate(v){return this.constant-=v.dot(this.normal),this}equals(v){return v.normal.equals(this.normal)&&v.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(v){return this.normal.fromArray(v.normal),this.constant=v.constant,this}},Yo=0,Pt=class extends je{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yo++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=Mt,this.side=We,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=P9,this.blendDst=e9,this.blendEquation=et,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rv(0,0,0),this.blendAlpha=0,this.depthFunc=dt,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=es,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(v){this._alphaTest>0!=v>0&&this.version++,this._alphaTest=v}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(v){if(v!==void 0)for(let P in v){let e=v[P];if(e===void 0){Sv(`Material: parameter '${P}' has value of undefined.`);continue}let r=this[P];if(r===void 0){Sv(`Material: '${P}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(e):r&&r.isVector2&&e&&e.isVector2||r&&r.isEuler&&e&&e.isEuler||r&&r.isVector3&&e&&e.isVector3?r.copy(e):this[P]=e}}toJSON(v){let P=v===void 0||typeof v=="string";P&&(v={textures:{},images:{}});let e={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};e.uuid=this.uuid,e.type=this.type,e.blending=this.blending,e.side=this.side,e.shadowSide=this.shadowSide,e.vertexColors=this.vertexColors,e.opacity=this.opacity,e.transparent=this.transparent,e.blendSrc=this.blendSrc,e.blendDst=this.blendDst,e.blendEquation=this.blendEquation,e.blendSrcAlpha=this.blendSrcAlpha,e.blendDstAlpha=this.blendDstAlpha,e.blendEquationAlpha=this.blendEquationAlpha,e.blendColor=this.blendColor.getHex(),e.blendAlpha=this.blendAlpha,e.depthFunc=this.depthFunc,e.depthTest=this.depthTest,e.depthWrite=this.depthWrite,e.colorWrite=this.colorWrite,e.clipIntersection=this.clipIntersection,e.clipShadows=this.clipShadows,e.stencilWriteMask=this.stencilWriteMask,e.stencilFunc=this.stencilFunc,e.stencilRef=this.stencilRef,e.stencilFuncMask=this.stencilFuncMask,e.stencilFail=this.stencilFail,e.stencilZFail=this.stencilZFail,e.stencilZPass=this.stencilZPass,e.stencilWrite=this.stencilWrite,e.polygonOffset=this.polygonOffset,e.polygonOffsetFactor=this.polygonOffsetFactor,e.polygonOffsetUnits=this.polygonOffsetUnits,e.dithering=this.dithering,e.alphaTest=this.alphaTest,e.alphaHash=this.alphaHash,e.alphaToCoverage=this.alphaToCoverage,e.premultipliedAlpha=this.premultipliedAlpha,e.forceSinglePass=this.forceSinglePass,e.allowOverride=this.allowOverride,e.visible=this.visible,e.toneMapped=this.toneMapped,e.name=this.name,this.color&&this.color.isColor&&(e.color=this.color.getHex()),this.roughness!==void 0&&(e.roughness=this.roughness),this.metalness!==void 0&&(e.metalness=this.metalness),this.sheen!==void 0&&(e.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(e.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(e.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(e.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(e.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(e.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(e.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(e.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(e.shininess=this.shininess),this.clearcoat!==void 0&&(e.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(e.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(e.clearcoatMap=this.clearcoatMap.toJSON(v).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(e.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(v).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(e.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(v).uuid,e.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(e.sheenColorMap=this.sheenColorMap.toJSON(v).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(e.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(v).uuid),this.dispersion!==void 0&&(e.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(e.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(e.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(e.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(e.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(e.iridescenceMap=this.iridescenceMap.toJSON(v).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(e.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(v).uuid),this.anisotropy!==void 0&&(e.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(e.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(e.anisotropyMap=this.anisotropyMap.toJSON(v).uuid),this.map&&this.map.isTexture&&(e.map=this.map.toJSON(v).uuid),this.matcap&&this.matcap.isTexture&&(e.matcap=this.matcap.toJSON(v).uuid),this.alphaMap&&this.alphaMap.isTexture&&(e.alphaMap=this.alphaMap.toJSON(v).uuid),this.lightMap&&this.lightMap.isTexture&&(e.lightMap=this.lightMap.toJSON(v).uuid,e.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(e.aoMap=this.aoMap.toJSON(v).uuid,e.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(e.bumpMap=this.bumpMap.toJSON(v).uuid,e.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(e.normalMap=this.normalMap.toJSON(v).uuid,e.normalMapType=this.normalMapType,e.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(e.displacementMap=this.displacementMap.toJSON(v).uuid,e.displacementScale=this.displacementScale,e.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(e.roughnessMap=this.roughnessMap.toJSON(v).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(e.metalnessMap=this.metalnessMap.toJSON(v).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(e.emissiveMap=this.emissiveMap.toJSON(v).uuid),this.specularMap&&this.specularMap.isTexture&&(e.specularMap=this.specularMap.toJSON(v).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(e.specularIntensityMap=this.specularIntensityMap.toJSON(v).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(e.specularColorMap=this.specularColorMap.toJSON(v).uuid),this.envMap&&this.envMap.isTexture&&(e.envMap=this.envMap.toJSON(v).uuid,this.combine!==void 0&&(e.combine=this.combine)),this.envMapRotation!==void 0&&(e.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(e.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(e.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(e.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(e.gradientMap=this.gradientMap.toJSON(v).uuid),this.transmission!==void 0&&(e.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(e.transmissionMap=this.transmissionMap.toJSON(v).uuid),this.thickness!==void 0&&(e.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(e.thicknessMap=this.thicknessMap.toJSON(v).uuid),this.attenuationDistance!==void 0&&(e.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(e.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(e.size=this.size),this.sizeAttenuation!==void 0&&(e.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(e.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(e.rotation=this.rotation),this.depthPacking!==void 0&&(e.depthPacking=this.depthPacking),this.linewidth!==void 0&&(e.linewidth=this.linewidth),this.linecap!==void 0&&(e.linecap=this.linecap),this.linejoin!==void 0&&(e.linejoin=this.linejoin),this.dashSize!==void 0&&(e.dashSize=this.dashSize),this.gapSize!==void 0&&(e.gapSize=this.gapSize),this.scale!==void 0&&(e.scale=this.scale),this.wireframe!==void 0&&(e.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(e.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(e.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(e.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(e.flatShading=this.flatShading),this.fog!==void 0&&(e.fog=this.fog),Object.keys(this.userData).length>0&&(e.userData=this.userData);function r(i){let n=[];for(let s in i){let o=i[s];delete o.metadata,n.push(o)}return n}if(P){let i=r(v.textures),n=r(v.images);i.length>0&&(e.textures=i),n.length>0&&(e.images=n)}return e}fromJSON(v,P){if(v.uuid!==void 0&&(this.uuid=v.uuid),v.name!==void 0&&(this.name=v.name),v.color!==void 0&&this.color!==void 0&&this.color.setHex(v.color),v.roughness!==void 0&&(this.roughness=v.roughness),v.metalness!==void 0&&(this.metalness=v.metalness),v.sheen!==void 0&&(this.sheen=v.sheen),v.sheenColor!==void 0&&(this.sheenColor=new Rv().setHex(v.sheenColor)),v.sheenRoughness!==void 0&&(this.sheenRoughness=v.sheenRoughness),v.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(v.emissive),v.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(v.specular),v.specularIntensity!==void 0&&(this.specularIntensity=v.specularIntensity),v.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(v.specularColor),v.shininess!==void 0&&(this.shininess=v.shininess),v.clearcoat!==void 0&&(this.clearcoat=v.clearcoat),v.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=v.clearcoatRoughness),v.dispersion!==void 0&&(this.dispersion=v.dispersion),v.retroreflectivity!==void 0&&(this.retroreflectivity=v.retroreflectivity),v.iridescence!==void 0&&(this.iridescence=v.iridescence),v.iridescenceIOR!==void 0&&(this.iridescenceIOR=v.iridescenceIOR),v.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=v.iridescenceThicknessRange),v.transmission!==void 0&&(this.transmission=v.transmission),v.thickness!==void 0&&(this.thickness=v.thickness),v.attenuationDistance!==void 0&&(this.attenuationDistance=v.attenuationDistance),v.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(v.attenuationColor),v.anisotropy!==void 0&&(this.anisotropy=v.anisotropy),v.anisotropyRotation!==void 0&&(this.anisotropyRotation=v.anisotropyRotation),v.fog!==void 0&&(this.fog=v.fog),v.flatShading!==void 0&&(this.flatShading=v.flatShading),v.blending!==void 0&&(this.blending=v.blending),v.combine!==void 0&&(this.combine=v.combine),v.side!==void 0&&(this.side=v.side),v.shadowSide!==void 0&&(this.shadowSide=v.shadowSide),v.opacity!==void 0&&(this.opacity=v.opacity),v.transparent!==void 0&&(this.transparent=v.transparent),v.alphaTest!==void 0&&(this.alphaTest=v.alphaTest),v.alphaHash!==void 0&&(this.alphaHash=v.alphaHash),v.depthFunc!==void 0&&(this.depthFunc=v.depthFunc),v.depthTest!==void 0&&(this.depthTest=v.depthTest),v.depthWrite!==void 0&&(this.depthWrite=v.depthWrite),v.colorWrite!==void 0&&(this.colorWrite=v.colorWrite),v.clippingPlanes!==void 0&&(this.clippingPlanes=v.clippingPlanes.map(e=>new ve().fromJSON(e))),v.clipIntersection!==void 0&&(this.clipIntersection=v.clipIntersection),v.clipShadows!==void 0&&(this.clipShadows=v.clipShadows),v.depthPacking!==void 0&&(this.depthPacking=v.depthPacking),v.blendSrc!==void 0&&(this.blendSrc=v.blendSrc),v.blendDst!==void 0&&(this.blendDst=v.blendDst),v.blendEquation!==void 0&&(this.blendEquation=v.blendEquation),v.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=v.blendSrcAlpha),v.blendDstAlpha!==void 0&&(this.blendDstAlpha=v.blendDstAlpha),v.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=v.blendEquationAlpha),v.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(v.blendColor),v.blendAlpha!==void 0&&(this.blendAlpha=v.blendAlpha),v.stencilWriteMask!==void 0&&(this.stencilWriteMask=v.stencilWriteMask),v.stencilFunc!==void 0&&(this.stencilFunc=v.stencilFunc),v.stencilRef!==void 0&&(this.stencilRef=v.stencilRef),v.stencilFuncMask!==void 0&&(this.stencilFuncMask=v.stencilFuncMask),v.stencilFail!==void 0&&(this.stencilFail=v.stencilFail),v.stencilZFail!==void 0&&(this.stencilZFail=v.stencilZFail),v.stencilZPass!==void 0&&(this.stencilZPass=v.stencilZPass),v.stencilWrite!==void 0&&(this.stencilWrite=v.stencilWrite),v.wireframe!==void 0&&(this.wireframe=v.wireframe),v.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=v.wireframeLinewidth),v.wireframeLinecap!==void 0&&(this.wireframeLinecap=v.wireframeLinecap),v.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=v.wireframeLinejoin),v.rotation!==void 0&&(this.rotation=v.rotation),v.linewidth!==void 0&&(this.linewidth=v.linewidth),v.linecap!==void 0&&(this.linecap=v.linecap),v.linejoin!==void 0&&(this.linejoin=v.linejoin),v.dashSize!==void 0&&(this.dashSize=v.dashSize),v.gapSize!==void 0&&(this.gapSize=v.gapSize),v.scale!==void 0&&(this.scale=v.scale),v.polygonOffset!==void 0&&(this.polygonOffset=v.polygonOffset),v.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=v.polygonOffsetFactor),v.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=v.polygonOffsetUnits),v.dithering!==void 0&&(this.dithering=v.dithering),v.alphaToCoverage!==void 0&&(this.alphaToCoverage=v.alphaToCoverage),v.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=v.premultipliedAlpha),v.forceSinglePass!==void 0&&(this.forceSinglePass=v.forceSinglePass),v.allowOverride!==void 0&&(this.allowOverride=v.allowOverride),v.visible!==void 0&&(this.visible=v.visible),v.toneMapped!==void 0&&(this.toneMapped=v.toneMapped),v.userData!==void 0&&(this.userData=v.userData),v.vertexColors!==void 0&&(typeof v.vertexColors=="number"?this.vertexColors=v.vertexColors>0:this.vertexColors=v.vertexColors),v.size!==void 0&&(this.size=v.size),v.sizeAttenuation!==void 0&&(this.sizeAttenuation=v.sizeAttenuation),v.map!==void 0&&(this.map=P[v.map]||null),v.matcap!==void 0&&(this.matcap=P[v.matcap]||null),v.alphaMap!==void 0&&(this.alphaMap=P[v.alphaMap]||null),v.bumpMap!==void 0&&(this.bumpMap=P[v.bumpMap]||null),v.bumpScale!==void 0&&(this.bumpScale=v.bumpScale),v.normalMap!==void 0&&(this.normalMap=P[v.normalMap]||null),v.normalMapType!==void 0&&(this.normalMapType=v.normalMapType),v.normalScale!==void 0){let e=v.normalScale;Array.isArray(e)===!1&&(e=[e,e]),this.normalScale=new Wv().fromArray(e)}return v.displacementMap!==void 0&&(this.displacementMap=P[v.displacementMap]||null),v.displacementScale!==void 0&&(this.displacementScale=v.displacementScale),v.displacementBias!==void 0&&(this.displacementBias=v.displacementBias),v.roughnessMap!==void 0&&(this.roughnessMap=P[v.roughnessMap]||null),v.metalnessMap!==void 0&&(this.metalnessMap=P[v.metalnessMap]||null),v.emissiveMap!==void 0&&(this.emissiveMap=P[v.emissiveMap]||null),v.emissiveIntensity!==void 0&&(this.emissiveIntensity=v.emissiveIntensity),v.specularMap!==void 0&&(this.specularMap=P[v.specularMap]||null),v.specularIntensityMap!==void 0&&(this.specularIntensityMap=P[v.specularIntensityMap]||null),v.specularColorMap!==void 0&&(this.specularColorMap=P[v.specularColorMap]||null),v.envMap!==void 0&&(this.envMap=P[v.envMap]||null),v.envMapRotation!==void 0&&this.envMapRotation.fromArray(v.envMapRotation),v.envMapIntensity!==void 0&&(this.envMapIntensity=v.envMapIntensity),v.reflectivity!==void 0&&(this.reflectivity=v.reflectivity),v.refractionRatio!==void 0&&(this.refractionRatio=v.refractionRatio),v.lightMap!==void 0&&(this.lightMap=P[v.lightMap]||null),v.lightMapIntensity!==void 0&&(this.lightMapIntensity=v.lightMapIntensity),v.aoMap!==void 0&&(this.aoMap=P[v.aoMap]||null),v.aoMapIntensity!==void 0&&(this.aoMapIntensity=v.aoMapIntensity),v.gradientMap!==void 0&&(this.gradientMap=P[v.gradientMap]||null),v.clearcoatMap!==void 0&&(this.clearcoatMap=P[v.clearcoatMap]||null),v.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=P[v.clearcoatRoughnessMap]||null),v.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=P[v.clearcoatNormalMap]||null),v.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wv().fromArray(v.clearcoatNormalScale)),v.iridescenceMap!==void 0&&(this.iridescenceMap=P[v.iridescenceMap]||null),v.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=P[v.iridescenceThicknessMap]||null),v.transmissionMap!==void 0&&(this.transmissionMap=P[v.transmissionMap]||null),v.thicknessMap!==void 0&&(this.thicknessMap=P[v.thicknessMap]||null),v.anisotropyMap!==void 0&&(this.anisotropyMap=P[v.anisotropyMap]||null),v.sheenColorMap!==void 0&&(this.sheenColorMap=P[v.sheenColorMap]||null),v.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=P[v.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(v){this.name=v.name,this.blending=v.blending,this.side=v.side,this.vertexColors=v.vertexColors,this.opacity=v.opacity,this.transparent=v.transparent,this.blendSrc=v.blendSrc,this.blendDst=v.blendDst,this.blendEquation=v.blendEquation,this.blendSrcAlpha=v.blendSrcAlpha,this.blendDstAlpha=v.blendDstAlpha,this.blendEquationAlpha=v.blendEquationAlpha,this.blendColor.copy(v.blendColor),this.blendAlpha=v.blendAlpha,this.depthFunc=v.depthFunc,this.depthTest=v.depthTest,this.depthWrite=v.depthWrite,this.stencilWriteMask=v.stencilWriteMask,this.stencilFunc=v.stencilFunc,this.stencilRef=v.stencilRef,this.stencilFuncMask=v.stencilFuncMask,this.stencilFail=v.stencilFail,this.stencilZFail=v.stencilZFail,this.stencilZPass=v.stencilZPass,this.stencilWrite=v.stencilWrite;let P=v.clippingPlanes,e=null;if(P!==null){let r=P.length;e=new Array(r);for(let i=0;i!==r;++i)e[i]=P[i].clone()}return this.clippingPlanes=e,this.clipIntersection=v.clipIntersection,this.clipShadows=v.clipShadows,this.shadowSide=v.shadowSide,this.colorWrite=v.colorWrite,this.precision=v.precision,this.polygonOffset=v.polygonOffset,this.polygonOffsetFactor=v.polygonOffsetFactor,this.polygonOffsetUnits=v.polygonOffsetUnits,this.dithering=v.dithering,this.alphaTest=v.alphaTest,this.alphaHash=v.alphaHash,this.alphaToCoverage=v.alphaToCoverage,this.premultipliedAlpha=v.premultipliedAlpha,this.forceSinglePass=v.forceSinglePass,this.allowOverride=v.allowOverride,this.visible=v.visible,this.toneMapped=v.toneMapped,this.userData=JSON.parse(JSON.stringify(v.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(v){v===!0&&this.version++}};var pe=new G,R7=new G,Ur=new G,Ir=new G,oi=class{constructor(v=new G,P=new G(0,0,-1)){this.origin=v,this.direction=P}set(v,P){return this.origin.copy(v),this.direction.copy(P),this}copy(v){return this.origin.copy(v.origin),this.direction.copy(v.direction),this}at(v,P){return P.copy(this.origin).addScaledVector(this.direction,v)}lookAt(v){return this.direction.copy(v).sub(this.origin).normalize(),this}recast(v){return this.origin.copy(this.at(v,pe)),this}closestPointToPoint(v,P){P.subVectors(v,this.origin);let e=P.dot(this.direction);return e<0?P.copy(this.origin):P.copy(this.origin).addScaledVector(this.direction,e)}distanceToPoint(v){return Math.sqrt(this.distanceSqToPoint(v))}distanceSqToPoint(v){let P=pe.subVectors(v,this.origin).dot(this.direction);return P<0?this.origin.distanceToSquared(v):(pe.copy(this.origin).addScaledVector(this.direction,P),pe.distanceToSquared(v))}distanceSqToSegment(v,P,e,r){R7.copy(v).add(P).multiplyScalar(.5),Ur.copy(P).sub(v).normalize(),Ir.copy(this.origin).sub(R7);let i=v.distanceTo(P)*.5,n=-this.direction.dot(Ur),s=Ir.dot(this.direction),o=-Ir.dot(Ur),a=Ir.lengthSq(),b=Math.abs(1-n*n),c,T,z,l;if(b>0)if(c=n*o-s,T=n*s-o,l=i*b,c>=0)if(T>=-l)if(T<=l){let p=1/b;c*=p,T*=p,z=c*(c+n*T+2*s)+T*(n*c+T+2*o)+a}else T=i,c=Math.max(0,-(n*T+s)),z=-c*c+T*(T+2*o)+a;else T=-i,c=Math.max(0,-(n*T+s)),z=-c*c+T*(T+2*o)+a;else T<=-l?(c=Math.max(0,-(-n*i+s)),T=c>0?-i:Math.min(Math.max(-i,-o),i),z=-c*c+T*(T+2*o)+a):T<=l?(c=0,T=Math.min(Math.max(-i,-o),i),z=T*(T+2*o)+a):(c=Math.max(0,-(n*i+s)),T=c>0?i:Math.min(Math.max(-i,-o),i),z=-c*c+T*(T+2*o)+a);else T=n>0?-i:i,c=Math.max(0,-(n*T+s)),z=-c*c+T*(T+2*o)+a;return e&&e.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(R7).addScaledVector(Ur,T),z}intersectSphere(v,P){if(v.radius<0)return null;pe.subVectors(v.center,this.origin);let e=pe.dot(this.direction),r=pe.dot(pe)-e*e,i=v.radius*v.radius;if(r>i)return null;let n=Math.sqrt(i-r),s=e-n,o=e+n;return o<0?null:s<0?this.at(o,P):this.at(s,P)}intersectsSphere(v){return v.radius<0?!1:this.distanceSqToPoint(v.center)<=v.radius*v.radius}distanceToPlane(v){let P=v.normal.dot(this.direction);if(P===0)return v.distanceToPoint(this.origin)===0?0:null;let e=-(this.origin.dot(v.normal)+v.constant)/P;return e>=0?e:null}intersectPlane(v,P){let e=this.distanceToPlane(v);return e===null?null:this.at(e,P)}intersectsPlane(v){let P=v.distanceToPoint(this.origin);return P===0||v.normal.dot(this.direction)*P<0}intersectBox(v,P){let e,r,i,n,s,o,a=1/this.direction.x,b=1/this.direction.y,c=1/this.direction.z,T=this.origin;return a>=0?(e=(v.min.x-T.x)*a,r=(v.max.x-T.x)*a):(e=(v.max.x-T.x)*a,r=(v.min.x-T.x)*a),b>=0?(i=(v.min.y-T.y)*b,n=(v.max.y-T.y)*b):(i=(v.max.y-T.y)*b,n=(v.min.y-T.y)*b),e>n||i>r||((i>e||isNaN(e))&&(e=i),(n<r||isNaN(r))&&(r=n),c>=0?(s=(v.min.z-T.z)*c,o=(v.max.z-T.z)*c):(s=(v.max.z-T.z)*c,o=(v.min.z-T.z)*c),e>o||s>r)||((s>e||e!==e)&&(e=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(e>=0?e:r,P)}intersectsBox(v){return this.intersectBox(v,pe)!==null}intersectTriangle(v,P,e,r,i){let n=this.origin,s=this.direction,o=s.x,a=s.y,b=s.z,c=v.x-n.x,T=v.y-n.y,z=v.z-n.z,l=P.x-n.x,p=P.y-n.y,u=P.z-n.z,j=e.x-n.x,f=e.y-n.y,x=e.z-n.z,g=Math.abs(o),m=Math.abs(a),w=Math.abs(b),A,h,d,M,U,Y,K,C,W,H,J,ev;if(g>=m&&g>=w?(d=o,Y=c,W=l,ev=j,o>=0?(A=a,h=b,M=T,U=z,K=p,C=u,H=f,J=x):(A=b,h=a,M=z,U=T,K=u,C=p,H=x,J=f)):m>=w?(d=a,Y=T,W=p,ev=f,a>=0?(A=b,h=o,M=z,U=c,K=u,C=l,H=x,J=j):(A=o,h=b,M=c,U=z,K=l,C=u,H=j,J=x)):(d=b,Y=z,W=u,ev=x,b>=0?(A=o,h=a,M=c,U=T,K=l,C=p,H=j,J=f):(A=a,h=o,M=T,U=c,K=p,C=l,H=f,J=j)),d===0)return null;let F=A/d,$=h/d,Pv=1/d,fv=M-F*Y,wv=U-$*Y,$v=K-F*W,Kv=C-$*W,Vv=H-F*ev,V=J-$*ev,_=Vv*Kv-V*$v,Lv=fv*V-wv*Vv,Ev=$v*wv-Kv*fv;if(r){if(_<0||Lv<0||Ev<0)return null}else if((_<0||Lv<0||Ev<0)&&(_>0||Lv>0||Ev>0))return null;let cv=_+Lv+Ev;if(cv===0)return null;let Iv=Pv*(_*Y+Lv*W+Ev*ev);return(cv>0?Iv<0:Iv>0)?null:this.at(Iv/cv,i)}applyMatrix4(v){return this.origin.applyMatrix4(v),this.direction.transformDirection(v),this}equals(v){return v.origin.equals(this.origin)&&v.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},er=class extends Pt{constructor(v){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rv(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ie,this.combine=t9,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(v)}copy(v){return super.copy(v),this.color.copy(v.color),this.map=v.map,this.lightMap=v.lightMap,this.lightMapIntensity=v.lightMapIntensity,this.aoMap=v.aoMap,this.aoMapIntensity=v.aoMapIntensity,this.specularMap=v.specularMap,this.alphaMap=v.alphaMap,this.envMap=v.envMap,this.envMapRotation.copy(v.envMapRotation),this.combine=v.combine,this.reflectivity=v.reflectivity,this.refractionRatio=v.refractionRatio,this.wireframe=v.wireframe,this.wireframeLinewidth=v.wireframeLinewidth,this.wireframeLinecap=v.wireframeLinecap,this.wireframeLinejoin=v.wireframeLinejoin,this.fog=v.fog,this}},yn=new aP,_e=new oi,Qr=new xt,wn=new G,qr=new G,Yr=new G,Or=new G,K7=new G,Gr=new G,dn=new G,Wr=new G,qP=class extends VP{constructor(v=new NP,P=new er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=v,this.material=P,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(v,P){return super.copy(v,P),v.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=v.morphTargetInfluences.slice()),v.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},v.morphTargetDictionary)),this.material=Array.isArray(v.material)?v.material.slice():v.material,this.geometry=v.geometry,this}updateMorphTargets(){let P=this.geometry.morphAttributes,e=Object.keys(P);if(e.length>0){let r=P[e[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,n=r.length;i<n;i++){let s=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}getVertexPosition(v,P){let e=this.geometry,r=e.attributes.position,i=e.morphAttributes.position,n=e.morphTargetsRelative;P.fromBufferAttribute(r,v);let s=this.morphTargetInfluences;if(i&&s){Gr.set(0,0,0);for(let o=0,a=i.length;o<a;o++){let b=s[o],c=i[o];b!==0&&(K7.fromBufferAttribute(c,v),n?Gr.addScaledVector(K7,b):Gr.addScaledVector(K7.sub(P),b))}P.add(Gr)}return P}intersectsFrustum(v){return v.intersectsObject(this)}raycast(v,P){let e=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere),Qr.applyMatrix4(i),_e.copy(v.ray).recast(v.near),!(Qr.containsPoint(_e.origin)===!1&&(_e.intersectSphere(Qr,wn)===null||_e.origin.distanceToSquared(wn)>(v.far-v.near)**2))&&(yn.copy(i).invert(),_e.copy(v.ray).applyMatrix4(yn),!(e.boundingBox!==null&&_e.intersectsBox(e.boundingBox)===!1)&&this._computeIntersections(v,P,_e)))}_computeIntersections(v,P,e){let r,i=this.geometry,n=this.material,s=i.index,o=i.attributes.position,a=i.attributes.uv,b=i.attributes.uv1,c=i.attributes.normal,T=i.groups,z=i.drawRange;if(s!==null)if(Array.isArray(n))for(let l=0,p=T.length;l<p;l++){let u=T[l],j=n[u.materialIndex],f=Math.max(u.start,z.start),x=Math.min(s.count,Math.min(u.start+u.count,z.start+z.count));for(let g=f,m=x;g<m;g+=3){let w=s.getX(g),A=s.getX(g+1),h=s.getX(g+2);r=Rr(this,j,v,e,a,b,c,w,A,h),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=u.materialIndex,P.push(r))}}else{let l=Math.max(0,z.start),p=Math.min(s.count,z.start+z.count);for(let u=l,j=p;u<j;u+=3){let f=s.getX(u),x=s.getX(u+1),g=s.getX(u+2);r=Rr(this,n,v,e,a,b,c,f,x,g),r&&(r.faceIndex=Math.floor(u/3),P.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let l=0,p=T.length;l<p;l++){let u=T[l],j=n[u.materialIndex],f=Math.max(u.start,z.start),x=Math.min(o.count,Math.min(u.start+u.count,z.start+z.count));for(let g=f,m=x;g<m;g+=3){let w=g,A=g+1,h=g+2;r=Rr(this,j,v,e,a,b,c,w,A,h),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=u.materialIndex,P.push(r))}}else{let l=Math.max(0,z.start),p=Math.min(o.count,z.start+z.count);for(let u=l,j=p;u<j;u+=3){let f=u,x=u+1,g=u+2;r=Rr(this,n,v,e,a,b,c,f,x,g),r&&(r.faceIndex=Math.floor(u/3),P.push(r))}}}};function Oo(t,v,P,e,r,i,n,s){let o;if(v.side===CP?o=e.intersectTriangle(n,i,r,!0,s):o=e.intersectTriangle(r,i,n,v.side===We,s),o===null)return null;Wr.copy(s),Wr.applyMatrix4(t.matrixWorld);let a=P.ray.origin.distanceTo(Wr);return a<P.near||a>P.far?null:{distance:a,point:Wr.clone(),object:t}}function Rr(t,v,P,e,r,i,n,s,o,a){t.getVertexPosition(s,qr),t.getVertexPosition(o,Yr),t.getVertexPosition(a,Or);let b=Oo(t,v,P,e,qr,Yr,Or,dn);if(b){let c=new G;Ue.getBarycoord(dn,qr,Yr,Or,c),r&&(b.uv=Ue.getInterpolatedAttribute(r,s,o,a,c,new Wv)),i&&(b.uv1=Ue.getInterpolatedAttribute(i,s,o,a,c,new Wv)),n&&(b.normal=Ue.getInterpolatedAttribute(n,s,o,a,c,new G),b.normal.dot(e.direction)>0&&b.normal.multiplyScalar(-1));let T={a:s,b:o,c:a,normal:new G,materialIndex:0};Ue.getNormal(qr,Yr,Or,T.normal),b.face=T,b.barycoord=c}return b}var ai=class extends EP{constructor(v=null,P=1,e=1,r,i,n,s,o,a=lP,b=lP,c,T){super(null,n,s,o,a,b,r,i,c,T),this.isDataTexture=!0,this.image={data:v,width:P,height:e},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=new xt,Go=new Wv(.5,.5),Kr=new G,tr=class{constructor(v=new ve,P=new ve,e=new ve,r=new ve,i=new ve,n=new ve){this.planes=[v,P,e,r,i,n]}set(v,P,e,r,i,n){let s=this.planes;return s[0].copy(v),s[1].copy(P),s[2].copy(e),s[3].copy(r),s[4].copy(i),s[5].copy(n),this}copy(v){let P=this.planes;for(let e=0;e<6;e++)P[e].copy(v.planes[e]);return this}setFromProjectionMatrix(v,P=Pe,e=!1){let r=this.planes,i=v.elements,n=i[0],s=i[1],o=i[2],a=i[3],b=i[4],c=i[5],T=i[6],z=i[7],l=i[8],p=i[9],u=i[10],j=i[11],f=i[12],x=i[13],g=i[14],m=i[15];if(r[0].setComponents(a-n,z-b,j-l,m-f).normalize(),r[1].setComponents(a+n,z+b,j+l,m+f).normalize(),r[2].setComponents(a+s,z+c,j+p,m+x).normalize(),r[3].setComponents(a-s,z-c,j-p,m-x).normalize(),e)r[4].setComponents(o,T,u,g).normalize(),r[5].setComponents(a-o,z-T,j-u,m-g).normalize();else if(r[4].setComponents(a-o,z-T,j-u,m-g).normalize(),P===Pe)r[5].setComponents(a+o,z+T,j+u,m+g).normalize();else if(P===Ht)r[5].setComponents(o,T,u,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+P);return this}intersectsObject(v){if(v.boundingSphere!==void 0)v.boundingSphere===null&&v.computeBoundingSphere(),$e.copy(v.boundingSphere).applyMatrix4(v.matrixWorld);else{let P=v.geometry;P.boundingSphere===null&&P.computeBoundingSphere(),$e.copy(P.boundingSphere).applyMatrix4(v.matrixWorld)}return this.intersectsSphere($e)}intersectsSprite(v){$e.center.set(0,0,0);let P=Go.distanceTo(v.center);return $e.radius=.7071067811865476+P,$e.applyMatrix4(v.matrixWorld),this.intersectsSphere($e)}intersectsSphere(v){let P=this.planes,e=v.center,r=-v.radius;for(let i=0;i<6;i++)if(P[i].distanceToPoint(e)<r)return!1;return!0}intersectsBox(v){let P=this.planes;for(let e=0;e<6;e++){let r=P[e];if(Kr.x=r.normal.x>0?v.max.x:v.min.x,Kr.y=r.normal.y>0?v.max.y:v.min.y,Kr.z=r.normal.z>0?v.max.z:v.min.z,r.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(v){let P=this.planes;for(let e=0;e<6;e++)if(P[e].distanceToPoint(v)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rr=class extends EP{constructor(v=[],P=Re,e,r,i,n,s,o,a,b){super(v,P,e,r,i,n,s,o,a,b),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(v){this.image=v}},ir=class extends EP{constructor(v,P,e,r,i,n,s,o,a){super(v,P,e,r,i,n,s,o,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qe=class extends EP{constructor(v,P,e=te,r,i,n,s=lP,o=lP,a,b=be,c=1){if(b!==be&&b!==Be)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let T={width:v,height:P,depth:c};super(T,r,i,n,s,o,b,e,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(v){return super.copy(v),this.source=new At(Object.assign({},v.image)),this.compareFunction=v.compareFunction,this}toJSON(v){let P=super.toJSON(v);return P.compareFunction=this.compareFunction,P}},zi=class extends qe{constructor(v,P=te,e=Re,r,i,n=lP,s=lP,o,a=be){let b={width:v,height:v,depth:1},c=[b,b,b,b,b,b];super(v,v,P,e,r,i,n,s,o,a),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(v){this.image=v}},nr=class extends EP{constructor(v=null){super(),this.sourceTexture=v,this.isExternalTexture=!0}copy(v){return super.copy(v),this.sourceTexture=v.sourceTexture,this}},kt=class t extends NP{constructor(v=1,P=1,e=1,r=1,i=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:v,height:P,depth:e,widthSegments:r,heightSegments:i,depthSegments:n};let s=this;r=Math.floor(r),i=Math.floor(i),n=Math.floor(n);let o=[],a=[],b=[],c=[],T=0,z=0;l("z","y","x",-1,-1,e,P,v,n,i,0),l("z","y","x",1,-1,e,P,-v,n,i,1),l("x","z","y",1,1,v,e,P,r,n,2),l("x","z","y",1,-1,v,e,-P,r,n,3),l("x","y","z",1,-1,v,P,e,r,i,4),l("x","y","z",-1,-1,v,P,-e,r,i,5),this.setIndex(o),this.setAttribute("position",new AP(a,3)),this.setAttribute("normal",new AP(b,3)),this.setAttribute("uv",new AP(c,2));function l(p,u,j,f,x,g,m,w,A,h,d){let M=g/A,U=m/h,Y=g/2,K=m/2,C=w/2,W=A+1,H=h+1,J=0,ev=0,F=new G;for(let $=0;$<H;$++){let Pv=$*U-K;for(let fv=0;fv<W;fv++){let wv=fv*M-Y;F[p]=wv*f,F[u]=Pv*x,F[j]=C,a.push(F.x,F.y,F.z),F[p]=0,F[u]=0,F[j]=w>0?1:-1,b.push(F.x,F.y,F.z),c.push(fv/A),c.push(1-$/h),J+=1}}for(let $=0;$<h;$++)for(let Pv=0;Pv<A;Pv++){let fv=T+Pv+W*$,wv=T+Pv+W*($+1),$v=T+(Pv+1)+W*($+1),Kv=T+(Pv+1)+W*$;o.push(fv,wv,Kv),o.push(wv,$v,Kv),ev+=6}s.addGroup(z,ev,d),z+=ev,T+=J}}copy(v){return super.copy(v),this.parameters=Object.assign({},v.parameters),this}static fromJSON(v){return new t(v.width,v.height,v.depth,v.widthSegments,v.heightSegments,v.depthSegments)}};var sr=class t extends NP{constructor(v=1,P=1,e=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:v,height:P,widthSegments:e,heightSegments:r};let i=v/2,n=P/2,s=Math.floor(e),o=Math.floor(r),a=s+1,b=o+1,c=v/s,T=P/o,z=[],l=[],p=[],u=[];for(let j=0;j<b;j++){let f=j*T-n;for(let x=0;x<a;x++){let g=x*c-i;l.push(g,-f,0),p.push(0,0,1),u.push(x/s),u.push(1-j/o)}}for(let j=0;j<o;j++)for(let f=0;f<s;f++){let x=f+a*j,g=f+a*(j+1),m=f+1+a*(j+1),w=f+1+a*j;z.push(x,g,w),z.push(g,m,w)}this.setIndex(z),this.setAttribute("position",new AP(l,3)),this.setAttribute("normal",new AP(p,3)),this.setAttribute("uv",new AP(u,2))}copy(v){return super.copy(v),this.parameters=Object.assign({},v.parameters),this}static fromJSON(v){return new t(v.width,v.height,v.widthSegments,v.heightSegments)}};function rt(t){let v={};for(let P in t){v[P]={};for(let e in t[P]){let r=t[P][e];if(fn(r))r.isRenderTargetTexture?(Sv("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),v[P][e]=null):v[P][e]=r.clone();else if(Array.isArray(r))if(fn(r[0])){let i=[];for(let n=0,s=r.length;n<s;n++)i[n]=r[n].clone();v[P][e]=i}else v[P][e]=r.slice();else v[P][e]=r}}return v}function SP(t){let v={};for(let P=0;P<t.length;P++){let e=rt(t[P]);for(let r in e)v[r]=e[r]}return v}function fn(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Wo(t){let v=[];for(let P=0;P<t.length;P++)v.push(t[P].clone());return v}function p9(t){let v=t.getRenderTarget();return v===null?t.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:Ov.workingColorSpace}var cs={clone:rt,merge:SP},Ro=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ko=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,MP=class extends Pt{constructor(v){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ro,this.fragmentShader=Ko,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,v!==void 0&&this.setValues(v)}copy(v){return super.copy(v),this.fragmentShader=v.fragmentShader,this.vertexShader=v.vertexShader,this.uniforms=rt(v.uniforms),this.uniformsGroups=Wo(v.uniformsGroups),this.defines=Object.assign({},v.defines),this.wireframe=v.wireframe,this.wireframeLinewidth=v.wireframeLinewidth,this.fog=v.fog,this.lights=v.lights,this.clipping=v.clipping,this.extensions=Object.assign({},v.extensions),this.glslVersion=v.glslVersion,this.defaultAttributeValues=Object.assign({},v.defaultAttributeValues),this.index0AttributeName=v.index0AttributeName,this.uniformsNeedUpdate=v.uniformsNeedUpdate,this}toJSON(v){let P=super.toJSON(v);P.glslVersion=this.glslVersion,P.uniforms={};for(let r in this.uniforms){let n=this.uniforms[r].value;n&&n.isTexture?P.uniforms[r]={type:"t",value:n.toJSON(v).uuid}:n&&n.isColor?P.uniforms[r]={type:"c",value:n.getHex()}:n&&n.isVector2?P.uniforms[r]={type:"v2",value:n.toArray()}:n&&n.isVector3?P.uniforms[r]={type:"v3",value:n.toArray()}:n&&n.isVector4?P.uniforms[r]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?P.uniforms[r]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?P.uniforms[r]={type:"m4",value:n.toArray()}:P.uniforms[r]={value:n}}Object.keys(this.defines).length>0&&(P.defines=this.defines),P.vertexShader=this.vertexShader,P.fragmentShader=this.fragmentShader,P.lights=this.lights,P.clipping=this.clipping;let e={};for(let r in this.extensions)this.extensions[r]===!0&&(e[r]=!0);return Object.keys(e).length>0&&(P.extensions=e),P}fromJSON(v,P){if(super.fromJSON(v,P),v.uniforms!==void 0)for(let e in v.uniforms){let r=v.uniforms[e];switch(this.uniforms[e]={},r.type){case"t":this.uniforms[e].value=P[r.value]||null;break;case"c":this.uniforms[e].value=new Rv().setHex(r.value);break;case"v2":this.uniforms[e].value=new Wv().fromArray(r.value);break;case"v3":this.uniforms[e].value=new G().fromArray(r.value);break;case"v4":this.uniforms[e].value=new sP().fromArray(r.value);break;case"m3":this.uniforms[e].value=new kv().fromArray(r.value);break;case"m4":this.uniforms[e].value=new aP().fromArray(r.value);break;default:this.uniforms[e].value=r.value}}if(v.defines!==void 0&&(this.defines=v.defines),v.vertexShader!==void 0&&(this.vertexShader=v.vertexShader),v.fragmentShader!==void 0&&(this.fragmentShader=v.fragmentShader),v.glslVersion!==void 0&&(this.glslVersion=v.glslVersion),v.extensions!==void 0)for(let e in v.extensions)this.extensions[e]=v.extensions[e];return v.lights!==void 0&&(this.lights=v.lights),v.clipping!==void 0&&(this.clipping=v.clipping),this}},Ti=class extends MP{constructor(v){super(v),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bi=class extends Pt{constructor(v){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vs,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(v)}copy(v){return super.copy(v),this.depthPacking=v.depthPacking,this.map=v.map,this.alphaMap=v.alphaMap,this.displacementMap=v.displacementMap,this.displacementScale=v.displacementScale,this.displacementBias=v.displacementBias,this.wireframe=v.wireframe,this.wireframeLinewidth=v.wireframeLinewidth,this}},ji=class extends Pt{constructor(v){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(v)}copy(v){return super.copy(v),this.map=v.map,this.alphaMap=v.alphaMap,this.displacementMap=v.displacementMap,this.displacementScale=v.displacementScale,this.displacementBias=v.displacementBias,this}};function mt(t,v){return!t||t.constructor===v?t:typeof v.BYTES_PER_ELEMENT=="number"?new v(t):Array.prototype.slice.call(t)}function B7(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Ye=class{constructor(v,P,e,r){this.parameterPositions=v,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new P.constructor(e),this.sampleValues=P,this.valueSize=e,this.settings=null,this.DefaultSettings_={}}evaluate(v){let P=this.parameterPositions,e=this._cachedIndex,r=P[e],i=P[e-1];e:{v:{let n;P:{t:if(!(v<r)){for(let s=e+2;;){if(r===void 0){if(v<i)break t;return e=P.length,this._cachedIndex=e,this.copySampleValue_(e-1)}if(e===s)break;if(i=r,r=P[++e],v<r)break v}n=P.length;break P}if(!(v>=i)){let s=P[1];v<s&&(e=2,i=s);for(let o=e-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(e===o)break;if(r=i,i=P[--e-1],v>=i)break v}n=e,e=0;break P}break e}for(;e<n;){let s=e+n>>>1;v<P[s]?n=s:e=s+1}if(r=P[e],i=P[e-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return e=P.length,this._cachedIndex=e,this.copySampleValue_(e-1)}this._cachedIndex=e,this.intervalChanged_(e,i,r)}return this.interpolate_(e,i,v,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(v){let P=this.resultBuffer,e=this.sampleValues,r=this.valueSize,i=v*r;for(let n=0;n!==r;++n)P[n]=e[i+n];return P}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Di=class extends Ye{constructor(v,P,e,r){super(v,P,e,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:V7,endingEnd:V7}}intervalChanged_(v,P,e){let r=this.parameterPositions,i=v-2,n=v+1,s=r[i],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case N7:i=v,s=2*P-e;break;case J7:i=r.length-2,s=P+r[i]-r[i+1];break;default:i=v,s=e}if(o===void 0)switch(this.getSettings_().endingEnd){case N7:n=v,o=2*e-P;break;case J7:n=1,o=e+r[1]-r[0];break;default:n=v-1,o=P}let a=(e-P)*.5,b=this.valueSize;this._weightPrev=a/(P-s),this._weightNext=a/(o-e),this._offsetPrev=i*b,this._offsetNext=n*b}interpolate_(v,P,e,r){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=v*s,a=o-s,b=this._offsetPrev,c=this._offsetNext,T=this._weightPrev,z=this._weightNext,l=(e-P)/(r-P),p=l*l,u=p*l,j=-T*u+2*T*p-T*l,f=(1+T)*u+(-1.5-2*T)*p+(-.5+T)*l+1,x=(-1-z)*u+(1.5+z)*p+.5*l,g=z*u-z*p;for(let m=0;m!==s;++m)i[m]=j*n[b+m]+f*n[a+m]+x*n[o+m]+g*n[c+m];return i}},ci=class extends Ye{constructor(v,P,e,r){super(v,P,e,r)}interpolate_(v,P,e,r){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=v*s,a=o-s,b=(e-P)/(r-P),c=1-b;for(let T=0;T!==s;++T)i[T]=n[a+T]*c+n[o+T]*b;return i}},ui=class extends Ye{constructor(v,P,e,r){super(v,P,e,r)}interpolate_(v){return this.copySampleValue_(v-1)}},Li=class extends Ye{interpolate_(v,P,e,r){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=v*s,a=o-s,b=this.inTangents,c=this.outTangents;if(!b||!c){let l=(e-P)/(r-P),p=1-l;for(let u=0;u!==s;++u)i[u]=n[a+u]*p+n[o+u]*l;return i}let T=s*2,z=v-1;for(let l=0;l!==s;++l){let p=n[a+l],u=n[o+l],j=z*T+l*2,f=c[j],x=c[j+1],g=v*T+l*2,m=b[g],w=b[g+1],A=Fo(e,P,f,m,r);i[l]=us(A,p,x,w,u)}return i}};function us(t,v,P,e,r){let i=1-t;return i*i*i*v+3*i*i*t*P+3*i*t*t*e+t*t*t*r}function Bo(t,v,P,e,r){let i=1-t;return 3*i*i*(P-v)+6*i*t*(e-P)+3*t*t*(r-e)}function Fo(t,v,P,e,r){let i=(t-v)/(r-v);for(let n=0;n<8;n++){let s=us(i,v,P,e,r)-t;if(Math.abs(s)<1e-10)break;let o=Bo(i,v,P,e,r);if(Math.abs(o)<1e-10)break;i=Math.max(0,Math.min(1,i-s/o))}return i}var WP=class{constructor(v,P,e,r){if(v===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(P===void 0||P.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+v);this.name=v,this.times=mt(P,this.TimeBufferType),this.values=mt(e,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(v){let P=v.constructor,e;if(P.toJSON!==this.toJSON)e=P.toJSON(v);else{e={name:v.name,times:mt(v.times,Array),values:mt(v.values,Array)};let r=v.getInterpolation();r!==v.DefaultInterpolation&&(e.interpolation=r),B7(v.settings)&&(e.settings={inTangents:mt(v.settings.inTangents,Array),outTangents:mt(v.settings.outTangents,Array)})}return e.type=v.ValueTypeName,e}InterpolantFactoryMethodDiscrete(v){return new ui(this.times,this.values,this.getValueSize(),v)}InterpolantFactoryMethodLinear(v){return new ci(this.times,this.values,this.getValueSize(),v)}InterpolantFactoryMethodSmooth(v){return new Di(this.times,this.values,this.getValueSize(),v)}InterpolantFactoryMethodBezier(v){let P=new Li(this.times,this.values,this.getValueSize(),v);return this.settings&&(P.inTangents=this.settings.inTangents,P.outTangents=this.settings.outTangents),P}setInterpolation(v){let P;switch(v){case Vt:P=this.InterpolantFactoryMethodDiscrete;break;case ti:P=this.InterpolantFactoryMethodLinear;break;case Vr:P=this.InterpolantFactoryMethodSmooth;break;case F7:P=this.InterpolantFactoryMethodBezier;break}if(P===void 0){let e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(v!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(e);return Sv("KeyframeTrack:",e),this}return this.createInterpolant=P,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vt;case this.InterpolantFactoryMethodLinear:return ti;case this.InterpolantFactoryMethodSmooth:return Vr;case this.InterpolantFactoryMethodBezier:return F7}}getValueSize(){return this.values.length/this.times.length}shift(v){if(v!==0){let P=this.times;for(let e=0,r=P.length;e!==r;++e)P[e]+=v}return this}scale(v){if(v!==1){let P=this.times;for(let e=0,r=P.length;e!==r;++e)P[e]*=v;B7(this.settings)&&(An(this.settings.inTangents,v),An(this.settings.outTangents,v))}return this}trim(v,P){let e=this.times,r=e.length,i=0,n=r-1;for(;i!==r&&e[i]<v;)++i;for(;n!==-1&&e[n]>P;)--n;if(++n,i!==0||n!==r){i>=n&&(n=Math.max(n,1),i=n-1);let s=this.getValueSize();this.times=e.slice(i,n),this.values=this.values.slice(i*s,n*s)}return this}validate(){let v=!0,P=this.getValueSize();P-Math.floor(P)!==0&&(xv("KeyframeTrack: Invalid value size in track.",this),v=!1);let e=this.times,r=this.values,i=e.length;i===0&&(xv("KeyframeTrack: Track is empty.",this),v=!1);let n=null;for(let s=0;s!==i;s++){let o=e[s];if(typeof o=="number"&&isNaN(o)){xv("KeyframeTrack: Time is not a valid number.",this,s,o),v=!1;break}if(n!==null&&n>o){xv("KeyframeTrack: Out of order keys.",this,s,o,n),v=!1;break}n=o}if(r!==void 0&&go(r))for(let s=0,o=r.length;s!==o;++s){let a=r[s];if(isNaN(a)){xv("KeyframeTrack: Value is not a valid number.",this,s,a),v=!1;break}}return v}optimize(){let v=this.times.slice(),P=this.values.slice(),e=this.getValueSize(),r=this.getInterpolation()===Vr,i=v.length-1,n=1;for(let s=1;s<i;++s){let o=!1,a=v[s],b=v[s+1];if(a!==b&&(s!==1||a!==v[0]))if(r)o=!0;else{let c=s*e,T=c-e,z=c+e;for(let l=0;l!==e;++l){let p=P[c+l];if(p!==P[T+l]||p!==P[z+l]){o=!0;break}}}if(o){if(s!==n){v[n]=v[s];let c=s*e,T=n*e;for(let z=0;z!==e;++z)P[T+z]=P[c+z]}++n}}if(i>0){v[n]=v[i];for(let s=i*e,o=n*e,a=0;a!==e;++a)P[o+a]=P[s+a];++n}return n!==v.length?(this.times=v.slice(0,n),this.values=P.slice(0,n*e)):(this.times=v,this.values=P),this}clone(){let v=this.times.slice(),P=this.values.slice(),e=this.constructor,r=new e(this.name,v,P);return r.createInterpolant=this.createInterpolant,B7(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function An(t,v){for(let P=0,e=t.length;P!==e;P+=2)t[P]*=v}WP.prototype.ValueTypeName="";WP.prototype.TimeBufferType=Float32Array;WP.prototype.ValueBufferType=Float32Array;WP.prototype.DefaultInterpolation=ti;var Oe=class extends WP{constructor(v,P,e){super(v,P,e)}};Oe.prototype.ValueTypeName="bool";Oe.prototype.ValueBufferType=Array;Oe.prototype.DefaultInterpolation=Vt;Oe.prototype.InterpolantFactoryMethodLinear=void 0;Oe.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends WP{constructor(v,P,e,r){super(v,P,e,r)}};li.prototype.ValueTypeName="color";var hi=class extends WP{constructor(v,P,e,r){super(v,P,e,r)}};hi.prototype.ValueTypeName="number";var gi=class extends Ye{constructor(v,P,e,r){super(v,P,e,r)}interpolate_(v,P,e,r){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(e-P)/(r-P),a=v*s;for(let b=a+s;a!==b;a+=4)De.slerpFlat(i,0,n,a-s,n,a,o);return i}},or=class extends WP{constructor(v,P,e,r){super(v,P,e,r)}InterpolantFactoryMethodLinear(v){return new gi(this.times,this.values,this.getValueSize(),v)}};or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ge=class extends WP{constructor(v,P,e){super(v,P,e)}};Ge.prototype.ValueTypeName="string";Ge.prototype.ValueBufferType=Array;Ge.prototype.DefaultInterpolation=Vt;Ge.prototype.InterpolantFactoryMethodLinear=void 0;Ge.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends WP{constructor(v,P,e,r){super(v,P,e,r)}};mi.prototype.ValueTypeName="vector";var pi=class{constructor(v,P,e){let r=this,i=!1,n=0,s=0,o,a=[];this.onStart=void 0,this.onLoad=v,this.onProgress=P,this.onError=e,this._abortController=null,this.itemStart=function(b){s++,i===!1&&r.onStart!==void 0&&r.onStart(b,n,s),i=!0},this.itemEnd=function(b){n++,r.onProgress!==void 0&&r.onProgress(b,n,s),n===s&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(b){r.onError!==void 0&&r.onError(b)},this.resolveURL=function(b){return b=b.normalize("NFC"),o?o(b):b},this.setURLModifier=function(b){return o=b,this},this.addHandler=function(b,c){return a.push(b,c),this},this.removeHandler=function(b){let c=a.indexOf(b);return c!==-1&&a.splice(c,2),this},this.getHandler=function(b){for(let c=0,T=a.length;c<T;c+=2){let z=a[c],l=a[c+1];if(z.global&&(z.lastIndex=0),z.test(b))return l}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ls=new pi,yi=class{constructor(v){this.manager=v!==void 0?v:Ls,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(v,P){let e=this;return new Promise(function(r,i){e.load(v,r,P,i)})}parse(){}setCrossOrigin(v){return this.crossOrigin=v,this}setWithCredentials(v){return this.withCredentials=v,this}setPath(v){return this.path=v,this}setResourcePath(v){return this.resourcePath=v,this}setRequestHeader(v){return this.requestHeader=v,this}abort(){return this}};yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=new G,Fr=new De,ze=new G,ar=class extends VP{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new aP,this.projectionMatrix=new aP,this.projectionMatrixInverse=new aP,this.coordinateSystem=Pe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(v,P){return super.copy(v,P),this.matrixWorldInverse.copy(v.matrixWorldInverse),this.projectionMatrix.copy(v.projectionMatrix),this.projectionMatrixInverse.copy(v.projectionMatrixInverse),this.coordinateSystem=v.coordinateSystem,this}getWorldDirection(v){return super.getWorldDirection(v).negate()}updateMatrixWorld(v){super.updateMatrixWorld(v),this.matrixWorld.decompose(Br,Fr,ze),ze.x===1&&ze.y===1&&ze.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,Fr,ze.set(1,1,1)).invert()}updateWorldMatrix(v,P,e=!1){super.updateWorldMatrix(v,P,e),this.matrixWorld.decompose(Br,Fr,ze),ze.x===1&&ze.y===1&&ze.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,Fr,ze.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ce=new G,Sn=new Wv,xn=new Wv,fP=class extends ar{constructor(v=50,P=1,e=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=v,this.zoom=1,this.near=e,this.far=r,this.focus=10,this.aspect=P,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(v,P){return super.copy(v,P),this.fov=v.fov,this.zoom=v.zoom,this.near=v.near,this.far=v.far,this.focus=v.focus,this.aspect=v.aspect,this.view=v.view===null?null:Object.assign({},v.view),this.filmGauge=v.filmGauge,this.filmOffset=v.filmOffset,this}setFocalLength(v){let P=.5*this.getFilmHeight()/v;this.fov=ri*2*Math.atan(P),this.updateProjectionMatrix()}getFocalLength(){let v=Math.tan(y7*.5*this.fov);return .5*this.getFilmHeight()/v}getEffectiveFOV(){return ri*2*Math.atan(Math.tan(y7*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(v,P,e){Ce.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),P.set(Ce.x,Ce.y).multiplyScalar(-v/Ce.z),Ce.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ce.x,Ce.y).multiplyScalar(-v/Ce.z)}getViewSize(v,P){return this.getViewBounds(v,Sn,xn),P.subVectors(xn,Sn)}setViewOffset(v,P,e,r,i,n){this.aspect=v/P,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=v,this.view.fullHeight=P,this.view.offsetX=e,this.view.offsetY=r,this.view.width=i,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let v=this.near,P=v*Math.tan(y7*.5*this.fov)/this.zoom,e=2*P,r=this.aspect*e,i=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,a=n.fullHeight;i+=n.offsetX*r/o,P-=n.offsetY*e/a,r*=n.width/o,e*=n.height/a}let s=this.filmOffset;s!==0&&(i+=v*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,P,P-e,v,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(v){let P=super.toJSON(v);return P.object.fov=this.fov,P.object.zoom=this.zoom,P.object.near=this.near,P.object.far=this.far,P.object.focus=this.focus,P.object.aspect=this.aspect,this.view!==null&&(P.object.view=Object.assign({},this.view)),P.object.filmGauge=this.filmGauge,P.object.filmOffset=this.filmOffset,P}};var zr=class extends ar{constructor(v=-1,P=1,e=1,r=-1,i=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=v,this.right=P,this.top=e,this.bottom=r,this.near=i,this.far=n,this.updateProjectionMatrix()}copy(v,P){return super.copy(v,P),this.left=v.left,this.right=v.right,this.top=v.top,this.bottom=v.bottom,this.near=v.near,this.far=v.far,this.zoom=v.zoom,this.view=v.view===null?null:Object.assign({},v.view),this}setViewOffset(v,P,e,r,i,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=v,this.view.fullHeight=P,this.view.offsetX=e,this.view.offsetY=r,this.view.width=i,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let v=(this.right-this.left)/(2*this.zoom),P=(this.top-this.bottom)/(2*this.zoom),e=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=e-v,n=e+v,s=r+P,o=r-P;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,b=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=a*this.view.offsetX,n=i+a*this.view.width,s-=b*this.view.offsetY,o=s-b*this.view.height}this.projectionMatrix.makeOrthographic(i,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(v){let P=super.toJSON(v);return P.object.zoom=this.zoom,P.object.left=this.left,P.object.right=this.right,P.object.top=this.top,P.object.bottom=this.bottom,P.object.near=this.near,P.object.far=this.far,this.view!==null&&(P.object.view=Object.assign({},this.view)),P}};var pt=-90,yt=1,wi=class extends VP{constructor(v,P,e){super(),this.type="CubeCamera",this.renderTarget=e,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fP(pt,yt,v,P);r.layers=this.layers,this.add(r);let i=new fP(pt,yt,v,P);i.layers=this.layers,this.add(i);let n=new fP(pt,yt,v,P);n.layers=this.layers,this.add(n);let s=new fP(pt,yt,v,P);s.layers=this.layers,this.add(s);let o=new fP(pt,yt,v,P);o.layers=this.layers,this.add(o);let a=new fP(pt,yt,v,P);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let v=this.coordinateSystem,P=this.children.concat(),[e,r,i,n,s,o]=P;for(let a of P)this.remove(a);if(v===Pe)e.up.set(0,1,0),e.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(v===Ht)e.up.set(0,-1,0),e.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+v);for(let a of P)this.add(a),a.updateMatrixWorld()}update(v,P){this.parent===null&&this.updateMatrixWorld();let{renderTarget:e,activeMipmapLevel:r}=this;this.coordinateSystem!==v.coordinateSystem&&(this.coordinateSystem=v.coordinateSystem,this.updateCoordinateSystem());let[i,n,s,o,a,b]=this.children,c=v.getRenderTarget(),T=v.getActiveCubeFace(),z=v.getActiveMipmapLevel(),l=v.xr.enabled;v.xr.enabled=!1;let p=e.texture.generateMipmaps;e.texture.generateMipmaps=!1;let u=!1;v.isWebGLRenderer===!0?u=v.state.buffers.depth.getReversed():u=v.reversedDepthBuffer,v.setRenderTarget(e,0,r),u&&v.autoClear===!1&&v.clearDepth(),v.render(P,i),v.setRenderTarget(e,1,r),u&&v.autoClear===!1&&v.clearDepth(),v.render(P,n),v.setRenderTarget(e,2,r),u&&v.autoClear===!1&&v.clearDepth(),v.render(P,s),v.setRenderTarget(e,3,r),u&&v.autoClear===!1&&v.clearDepth(),v.render(P,o),v.setRenderTarget(e,4,r),u&&v.autoClear===!1&&v.clearDepth(),v.render(P,a),e.texture.generateMipmaps=p,v.setRenderTarget(e,5,r),u&&v.autoClear===!1&&v.clearDepth(),v.render(P,b),v.setRenderTarget(c,T,z),v.xr.enabled=l,e.texture.needsPMREMUpdate=!0}},di=class extends fP{constructor(v=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=v}};var y9="\\[\\]\\.:\\/",Vo=new RegExp("["+y9+"]","g"),w9="[^"+y9+"]",No="[^"+y9.replace("\\.","")+"]",Jo=/((?:WC+[\/:])*)/.source.replace("WC",w9),Ho=/(WCOD+)?/.source.replace("WCOD",No),Zo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",w9),Xo=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",w9),_o=new RegExp("^"+Jo+Ho+Zo+Xo+"$"),$o=["material","materials","bones","map"],H7=class{constructor(v,P,e){let r=e||rP.parseTrackName(P);this._targetGroup=v,this._bindings=v.subscribe_(P,r)}getValue(v,P){this.bind();let e=this._targetGroup.nCachedObjects_,r=this._bindings[e];r!==void 0&&r.getValue(v,P)}setValue(v,P){let e=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=e.length;r!==i;++r)e[r].setValue(v,P)}bind(){let v=this._bindings;for(let P=this._targetGroup.nCachedObjects_,e=v.length;P!==e;++P)v[P].bind()}unbind(){let v=this._bindings;for(let P=this._targetGroup.nCachedObjects_,e=v.length;P!==e;++P)v[P].unbind()}},rP=class t{constructor(v,P,e){this.path=P,this.parsedPath=e||t.parseTrackName(P),this.node=t.findNode(v,this.parsedPath.nodeName),this.rootNode=v,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(v,P,e){return v&&v.isAnimationObjectGroup?new t.Composite(v,P,e):new t(v,P,e)}static sanitizeNodeName(v){return v.replace(/\s/g,"_").replace(Vo,"")}static parseTrackName(v){let P=_o.exec(v);if(P===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+v);let e={nodeName:P[2],objectName:P[3],objectIndex:P[4],propertyName:P[5],propertyIndex:P[6]},r=e.nodeName&&e.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let i=e.nodeName.substring(r+1);$o.indexOf(i)!==-1&&(e.nodeName=e.nodeName.substring(0,r),e.objectName=i)}if(e.propertyName===null||e.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+v);return e}static findNode(v,P){if(P===void 0||P===""||P==="."||P===-1||P===v.name||P===v.uuid)return v;if(v.skeleton){let e=v.skeleton.getBoneByName(P);if(e!==void 0)return e}if(v.children){let e=function(i){for(let n=0;n<i.length;n++){let s=i[n];if(s.name===P||s.uuid===P)return s;let o=e(s.children);if(o)return o}return null},r=e(v.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(v,P){v[P]=this.targetObject[this.propertyName]}_getValue_array(v,P){let e=this.resolvedProperty;for(let r=0,i=e.length;r!==i;++r)v[P++]=e[r]}_getValue_arrayElement(v,P){v[P]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(v,P){this.resolvedProperty.toArray(v,P)}_setValue_direct(v,P){this.targetObject[this.propertyName]=v[P]}_setValue_direct_setNeedsUpdate(v,P){this.targetObject[this.propertyName]=v[P],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(v,P){this.targetObject[this.propertyName]=v[P],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(v,P){let e=this.resolvedProperty;for(let r=0,i=e.length;r!==i;++r)e[r]=v[P++]}_setValue_array_setNeedsUpdate(v,P){let e=this.resolvedProperty;for(let r=0,i=e.length;r!==i;++r)e[r]=v[P++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(v,P){let e=this.resolvedProperty;for(let r=0,i=e.length;r!==i;++r)e[r]=v[P++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(v,P){this.resolvedProperty[this.propertyIndex]=v[P]}_setValue_arrayElement_setNeedsUpdate(v,P){this.resolvedProperty[this.propertyIndex]=v[P],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(v,P){this.resolvedProperty[this.propertyIndex]=v[P],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(v,P){this.resolvedProperty.fromArray(v,P)}_setValue_fromArray_setNeedsUpdate(v,P){this.resolvedProperty.fromArray(v,P),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(v,P){this.resolvedProperty.fromArray(v,P),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(v,P){this.bind(),this.getValue(v,P)}_setValue_unbound(v,P){this.bind(),this.setValue(v,P)}bind(){let v=this.node,P=this.parsedPath,e=P.objectName,r=P.propertyName,i=P.propertyIndex;if(v||(v=t.findNode(this.rootNode,P.nodeName),this.node=v),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!v){Sv("PropertyBinding: No target node found for track: "+this.path+".");return}if(e){let a=P.objectIndex;switch(e){case"materials":if(!v.material){xv("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!v.material.materials){xv("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}v=v.material.materials;break;case"bones":if(!v.skeleton){xv("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}v=v.skeleton.bones;for(let b=0;b<v.length;b++)if(v[b].name===a){a=b;break}break;case"map":if("map"in v){v=v.map;break}if(!v.material){xv("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!v.material.map){xv("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}v=v.material.map;break;default:if(v[e]===void 0){xv("PropertyBinding: Can not bind to objectName of node undefined.",this);return}v=v[e]}if(a!==void 0){if(v[a]===void 0){xv("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,v);return}v=v[a]}}let n=v[r];if(n===void 0){let a=P.nodeName;xv("PropertyBinding: Trying to update property for track: "+a+"."+r+" but it wasn't found.",v);return}let s=this.Versioning.None;this.targetObject=v,v.isMaterial===!0?s=this.Versioning.NeedsUpdate:v.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(i!==void 0){if(r==="morphTargetInfluences"){if(!v.geometry){xv("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!v.geometry.morphAttributes){xv("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}v.morphTargetDictionary[i]!==void 0&&(i=v.morphTargetDictionary[i])}o=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=i}else n.fromArray!==void 0&&n.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(o=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=r;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rP.Composite=H7;rP.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rP.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rP.prototype.GetterByBindingType=[rP.prototype._getValue_direct,rP.prototype._getValue_array,rP.prototype._getValue_arrayElement,rP.prototype._getValue_toArray];rP.prototype.SetterByBindingTypeAndVersioning=[[rP.prototype._setValue_direct,rP.prototype._setValue_direct_setNeedsUpdate,rP.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rP.prototype._setValue_array,rP.prototype._setValue_array_setNeedsUpdate,rP.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rP.prototype._setValue_arrayElement,rP.prototype._setValue_arrayElement_setNeedsUpdate,rP.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rP.prototype._setValue_fromArray,rP.prototype._setValue_fromArray_setNeedsUpdate,rP.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _6=new Float32Array(1);var k9=class k9{constructor(v,P,e,r){this.elements=[1,0,0,1],v!==void 0&&this.set(v,P,e,r)}identity(){return this.set(1,0,0,1),this}fromArray(v,P=0){for(let e=0;e<4;e++)this.elements[e]=v[e+P];return this}set(v,P,e,r){let i=this.elements;return i[0]=v,i[2]=P,i[1]=e,i[3]=r,this}};k9.prototype.isMatrix2=!0;var Z7=k9;function d9(t,v,P,e){let r=va(e);switch(P){case u9:return t*v;case l9:return t*v/r.components*r.byteLength;case Ci:return t*v/r.components*r.byteLength;case Fe:return t*v*2/r.components*r.byteLength;case Ui:return t*v*2/r.components*r.byteLength;case L9:return t*v*3/r.components*r.byteLength;case HP:return t*v*4/r.components*r.byteLength;case Ii:return t*v*4/r.components*r.byteLength;case Dr:case cr:return Math.floor((t+3)/4)*Math.floor((v+3)/4)*8;case ur:case Lr:return Math.floor((t+3)/4)*Math.floor((v+3)/4)*16;case qi:case Oi:return Math.max(t,16)*Math.max(v,8)/4;case Qi:case Yi:return Math.max(t,8)*Math.max(v,8)/2;case Gi:case Wi:case Ki:case Bi:return Math.floor((t+3)/4)*Math.floor((v+3)/4)*8;case Ri:case lr:case Fi:return Math.floor((t+3)/4)*Math.floor((v+3)/4)*16;case Vi:return Math.floor((t+3)/4)*Math.floor((v+3)/4)*16;case Ni:return Math.floor((t+4)/5)*Math.floor((v+3)/4)*16;case Ji:return Math.floor((t+4)/5)*Math.floor((v+4)/5)*16;case Hi:return Math.floor((t+5)/6)*Math.floor((v+4)/5)*16;case Zi:return Math.floor((t+5)/6)*Math.floor((v+5)/6)*16;case Xi:return Math.floor((t+7)/8)*Math.floor((v+4)/5)*16;case _i:return Math.floor((t+7)/8)*Math.floor((v+5)/6)*16;case $i:return Math.floor((t+7)/8)*Math.floor((v+7)/8)*16;case v7:return Math.floor((t+9)/10)*Math.floor((v+4)/5)*16;case P7:return Math.floor((t+9)/10)*Math.floor((v+5)/6)*16;case e7:return Math.floor((t+9)/10)*Math.floor((v+7)/8)*16;case t7:return Math.floor((t+9)/10)*Math.floor((v+9)/10)*16;case r7:return Math.floor((t+11)/12)*Math.floor((v+9)/10)*16;case i7:return Math.floor((t+11)/12)*Math.floor((v+11)/12)*16;case n7:case s7:case o7:return Math.ceil(t/4)*Math.ceil(v/4)*16;case a7:case z7:return Math.ceil(t/4)*Math.ceil(v/4)*8;case hr:case T7:return Math.ceil(t/4)*Math.ceil(v/4)*16}throw new Error(`Unable to determine texture byte length for ${P} format.`)}function va(t){switch(t){case RP:case b9:return{byteLength:1,components:1};case Ct:case j9:case ie:return{byteLength:2,components:1};case Ei:case Mi:return{byteLength:2,components:4};case te:case ki:case re:return{byteLength:4,components:1};case D9:case c9:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Sv("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Os(){let t=null,v=!1,P=null,e=null;function r(i,n){e=t.requestAnimationFrame(r),P(i,n)}return{start:function(){v!==!0&&P!==null&&t!==null&&(e=t.requestAnimationFrame(r),v=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(e),v=!1},setAnimationLoop:function(i){P=i},setContext:function(i){t=i}}}function ea(t){let v=new WeakMap;function P(s,o){let a=s.array,b=s.usage,c=a.byteLength,T=t.createBuffer();t.bindBuffer(o,T),t.bufferData(o,a,b),s.onUploadCallback();let z;if(a instanceof Float32Array)z=t.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)z=t.HALF_FLOAT;else if(a instanceof Uint16Array)s.isFloat16BufferAttribute?z=t.HALF_FLOAT:z=t.UNSIGNED_SHORT;else if(a instanceof Int16Array)z=t.SHORT;else if(a instanceof Uint32Array)z=t.UNSIGNED_INT;else if(a instanceof Int32Array)z=t.INT;else if(a instanceof Int8Array)z=t.BYTE;else if(a instanceof Uint8Array)z=t.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)z=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:T,type:z,bytesPerElement:a.BYTES_PER_ELEMENT,version:s.version,size:c}}function e(s,o,a){let b=o.array,c=o.updateRanges;if(t.bindBuffer(a,s),c.length===0)t.bufferSubData(a,0,b);else{c.sort((z,l)=>z.start-l.start);let T=0;for(let z=1;z<c.length;z++){let l=c[T],p=c[z];p.start<=l.start+l.count+1?l.count=Math.max(l.count,p.start+p.count-l.start):(++T,c[T]=p)}c.length=T+1;for(let z=0,l=c.length;z<l;z++){let p=c[z];t.bufferSubData(a,p.start*b.BYTES_PER_ELEMENT,b,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),v.get(s)}function i(s){s.isInterleavedBufferAttribute&&(s=s.data);let o=v.get(s);o&&(t.deleteBuffer(o.buffer),v.delete(s))}function n(s,o){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let b=v.get(s);(!b||b.version<s.version)&&v.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let a=v.get(s);if(a===void 0)v.set(s,P(s,o));else if(a.version<s.version){if(a.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");e(a.buffer,s,o),a.version=s.version}}return{get:r,remove:i,update:n}}var ta=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ra=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ia=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,na=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sa=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oa=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aa=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,za=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ta=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ba=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ja=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Da=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ca=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ua=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,La=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,la=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ha=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ga=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ma=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pa=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ya=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wa=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,da=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fa=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Aa=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sa=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,xa=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ka=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ea=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ma=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ca="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ua=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ia=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Qa=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,qa=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ya=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Oa=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ga=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wa=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ra=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ka=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ba=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fa=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Va=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Na=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ja=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ha=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Za=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xa=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_a=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$a=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v8=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,P8=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,e8=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,t8=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,r8=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i8=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,n8=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s8=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o8=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a8=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z8=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T8=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b8=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,j8=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D8=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c8=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u8=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L8=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l8=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h8=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,g8=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m8=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,p8=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,y8=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w8=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d8=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f8=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,A8=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S8=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x8=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k8=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E8=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M8=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,C8=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U8=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I8=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q8=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q8=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y8=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O8=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,G8=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,W8=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,R8=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,K8=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B8=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,F8=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V8=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,N8=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J8=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H8=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z8=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,X8=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_8=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,P4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,e4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r4=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n4=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a4=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z4=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,T4=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,b4=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,j4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c4=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,u4=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,L4=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,l4=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h4=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g4=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m4=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,p4=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y4=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,w4=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,d4=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f4=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A4=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,S4=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x4=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k4=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E4=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,M4=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C4=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U4=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,I4=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q4=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Uv={alphahash_fragment:ta,alphahash_pars_fragment:ra,alphamap_fragment:ia,alphamap_pars_fragment:na,alphatest_fragment:sa,alphatest_pars_fragment:oa,aomap_fragment:aa,aomap_pars_fragment:za,batching_pars_vertex:Ta,batching_vertex:ba,begin_vertex:ja,beginnormal_vertex:Da,bsdfs:ca,iridescence_fragment:ua,bumpmap_pars_fragment:La,clipping_planes_fragment:la,clipping_planes_pars_fragment:ha,clipping_planes_pars_vertex:ga,clipping_planes_vertex:ma,color_fragment:pa,color_pars_fragment:ya,color_pars_vertex:wa,color_vertex:da,common:fa,cube_uv_reflection_fragment:Aa,defaultnormal_vertex:Sa,displacementmap_pars_vertex:xa,displacementmap_vertex:ka,emissivemap_fragment:Ea,emissivemap_pars_fragment:Ma,colorspace_fragment:Ca,colorspace_pars_fragment:Ua,envmap_fragment:Ia,envmap_common_pars_fragment:Qa,envmap_pars_fragment:qa,envmap_pars_vertex:Ya,envmap_physical_pars_fragment:Ha,envmap_vertex:Oa,fog_vertex:Ga,fog_pars_vertex:Wa,fog_fragment:Ra,fog_pars_fragment:Ka,gradientmap_pars_fragment:Ba,lightmap_pars_fragment:Fa,lights_lambert_fragment:Va,lights_lambert_pars_fragment:Na,lights_pars_begin:Ja,lights_toon_fragment:Za,lights_toon_pars_fragment:Xa,lights_phong_fragment:_a,lights_phong_pars_fragment:$a,lights_physical_fragment:v8,lights_physical_pars_fragment:P8,lights_fragment_begin:e8,lights_fragment_maps:t8,lights_fragment_end:r8,lightprobes_pars_fragment:i8,logdepthbuf_fragment:n8,logdepthbuf_pars_fragment:s8,logdepthbuf_pars_vertex:o8,logdepthbuf_vertex:a8,map_fragment:z8,map_pars_fragment:T8,map_particle_fragment:b8,map_particle_pars_fragment:j8,metalnessmap_fragment:D8,metalnessmap_pars_fragment:c8,morphinstance_vertex:u8,morphcolor_vertex:L8,morphnormal_vertex:l8,morphtarget_pars_vertex:h8,morphtarget_vertex:g8,normal_fragment_begin:m8,normal_fragment_maps:p8,normal_pars_fragment:y8,normal_pars_vertex:w8,normal_vertex:d8,normalmap_pars_fragment:f8,clearcoat_normal_fragment_begin:A8,clearcoat_normal_fragment_maps:S8,clearcoat_pars_fragment:x8,iridescence_pars_fragment:k8,opaque_fragment:E8,packing:M8,premultiplied_alpha_fragment:C8,project_vertex:U8,dithering_fragment:I8,dithering_pars_fragment:Q8,roughnessmap_fragment:q8,roughnessmap_pars_fragment:Y8,shadowmap_pars_fragment:O8,shadowmap_pars_vertex:G8,shadowmap_vertex:W8,shadowmask_pars_fragment:R8,skinbase_vertex:K8,skinning_pars_vertex:B8,skinning_vertex:F8,skinnormal_vertex:V8,specularmap_fragment:N8,specularmap_pars_fragment:J8,tonemapping_fragment:H8,tonemapping_pars_fragment:Z8,transmission_fragment:X8,transmission_pars_fragment:_8,uv_pars_fragment:$8,uv_pars_vertex:v4,uv_vertex:P4,worldpos_vertex:e4,background_vert:t4,background_frag:r4,backgroundCube_vert:i4,backgroundCube_frag:n4,cube_vert:s4,cube_frag:o4,depth_vert:a4,depth_frag:z4,distance_vert:T4,distance_frag:b4,equirect_vert:j4,equirect_frag:D4,linedashed_vert:c4,linedashed_frag:u4,meshbasic_vert:L4,meshbasic_frag:l4,meshlambert_vert:h4,meshlambert_frag:g4,meshmatcap_vert:m4,meshmatcap_frag:p4,meshnormal_vert:y4,meshnormal_frag:w4,meshphong_vert:d4,meshphong_frag:f4,meshphysical_vert:A4,meshphysical_frag:S4,meshtoon_vert:x4,meshtoon_frag:k4,points_vert:E4,points_frag:M4,shadow_vert:C4,shadow_frag:U4,sprite_vert:I4,sprite_frag:Q4},zv={common:{diffuse:{value:new Rv(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kv},alphaMap:{value:null},alphaMapTransform:{value:new kv},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kv}},envmap:{envMap:{value:null},envMapRotation:{value:new kv},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kv}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kv}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kv},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kv},normalScale:{value:new Wv(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kv},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kv}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kv}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kv}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rv(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new Rv(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kv},alphaTest:{value:0},uvTransform:{value:new kv}},sprite:{diffuse:{value:new Rv(16777215)},opacity:{value:1},center:{value:new Wv(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kv},alphaMap:{value:null},alphaMapTransform:{value:new kv},alphaTest:{value:0}}},Le={basic:{uniforms:SP([zv.common,zv.specularmap,zv.envmap,zv.aomap,zv.lightmap,zv.fog]),vertexShader:Uv.meshbasic_vert,fragmentShader:Uv.meshbasic_frag},lambert:{uniforms:SP([zv.common,zv.specularmap,zv.envmap,zv.aomap,zv.lightmap,zv.emissivemap,zv.bumpmap,zv.normalmap,zv.displacementmap,zv.fog,zv.lights,{emissive:{value:new Rv(0)},envMapIntensity:{value:1}}]),vertexShader:Uv.meshlambert_vert,fragmentShader:Uv.meshlambert_frag},phong:{uniforms:SP([zv.common,zv.specularmap,zv.envmap,zv.aomap,zv.lightmap,zv.emissivemap,zv.bumpmap,zv.normalmap,zv.displacementmap,zv.fog,zv.lights,{emissive:{value:new Rv(0)},specular:{value:new Rv(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Uv.meshphong_vert,fragmentShader:Uv.meshphong_frag},standard:{uniforms:SP([zv.common,zv.envmap,zv.aomap,zv.lightmap,zv.emissivemap,zv.bumpmap,zv.normalmap,zv.displacementmap,zv.roughnessmap,zv.metalnessmap,zv.fog,zv.lights,{emissive:{value:new Rv(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Uv.meshphysical_vert,fragmentShader:Uv.meshphysical_frag},toon:{uniforms:SP([zv.common,zv.aomap,zv.lightmap,zv.emissivemap,zv.bumpmap,zv.normalmap,zv.displacementmap,zv.gradientmap,zv.fog,zv.lights,{emissive:{value:new Rv(0)}}]),vertexShader:Uv.meshtoon_vert,fragmentShader:Uv.meshtoon_frag},matcap:{uniforms:SP([zv.common,zv.bumpmap,zv.normalmap,zv.displacementmap,zv.fog,{matcap:{value:null}}]),vertexShader:Uv.meshmatcap_vert,fragmentShader:Uv.meshmatcap_frag},points:{uniforms:SP([zv.points,zv.fog]),vertexShader:Uv.points_vert,fragmentShader:Uv.points_frag},dashed:{uniforms:SP([zv.common,zv.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Uv.linedashed_vert,fragmentShader:Uv.linedashed_frag},depth:{uniforms:SP([zv.common,zv.displacementmap]),vertexShader:Uv.depth_vert,fragmentShader:Uv.depth_frag},normal:{uniforms:SP([zv.common,zv.bumpmap,zv.normalmap,zv.displacementmap,{opacity:{value:1}}]),vertexShader:Uv.meshnormal_vert,fragmentShader:Uv.meshnormal_frag},sprite:{uniforms:SP([zv.sprite,zv.fog]),vertexShader:Uv.sprite_vert,fragmentShader:Uv.sprite_frag},background:{uniforms:{uvTransform:{value:new kv},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Uv.background_vert,fragmentShader:Uv.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kv}},vertexShader:Uv.backgroundCube_vert,fragmentShader:Uv.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Uv.cube_vert,fragmentShader:Uv.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Uv.equirect_vert,fragmentShader:Uv.equirect_frag},distance:{uniforms:SP([zv.common,zv.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Uv.distance_vert,fragmentShader:Uv.distance_frag},shadow:{uniforms:SP([zv.lights,zv.fog,{color:{value:new Rv(0)},opacity:{value:1}}]),vertexShader:Uv.shadow_vert,fragmentShader:Uv.shadow_frag}};Le.physical={uniforms:SP([Le.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kv},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kv},clearcoatNormalScale:{value:new Wv(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kv},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kv},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kv},sheen:{value:0},sheenColor:{value:new Rv(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kv},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kv},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kv},transmissionSamplerSize:{value:new Wv},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kv},attenuationDistance:{value:0},attenuationColor:{value:new Rv(0)},specularColor:{value:new Rv(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kv},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kv},anisotropyVector:{value:new Wv},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kv}}]),vertexShader:Uv.meshphysical_vert,fragmentShader:Uv.meshphysical_frag};var D7={r:0,b:0,g:0},q4=new aP,Gs=new kv;Gs.set(-1,0,0,0,1,0,0,0,1);function Y4(t,v,P,e,r,i){let n=new Rv(0),s=r===!0?0:1,o,a,b=null,c=0,T=null;function z(f){let x=f.isScene===!0?f.background:null;if(x&&x.isTexture){let g=f.backgroundBlurriness>0;x=v.get(x,g)}return x}function l(f){let x=!1,g=z(f);g===null?u(n,s):g&&g.isColor&&(u(g,1),x=!0);let m=t.xr.getEnvironmentBlendMode();m==="additive"?P.buffers.color.setClear(0,0,0,1,i):m==="alpha-blend"&&P.buffers.color.setClear(0,0,0,0,i),(t.autoClear||x)&&(P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function p(f,x){let g=z(x);g&&(g.isCubeTexture||g.mapping===br)?(a===void 0&&(a=new qP(new kt(1,1,1),new MP({name:"BackgroundCubeMaterial",uniforms:rt(Le.backgroundCube.uniforms),vertexShader:Le.backgroundCube.vertexShader,fragmentShader:Le.backgroundCube.fragmentShader,side:CP,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(m,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),e.update(a)),a.material.uniforms.envMap.value=g,a.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(q4.makeRotationFromEuler(x.backgroundRotation)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(Gs),a.material.toneMapped=Ov.getTransfer(g.colorSpace)!==Hv,(b!==g||c!==g.version||T!==t.toneMapping)&&(a.material.needsUpdate=!0,b=g,c=g.version,T=t.toneMapping),a.layers.enableAll(),f.unshift(a,a.geometry,a.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new qP(new sr(2,2),new MP({name:"BackgroundMaterial",uniforms:rt(Le.background.uniforms),vertexShader:Le.background.vertexShader,fragmentShader:Le.background.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),e.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,o.material.toneMapped=Ov.getTransfer(g.colorSpace)!==Hv,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(b!==g||c!==g.version||T!==t.toneMapping)&&(o.material.needsUpdate=!0,b=g,c=g.version,T=t.toneMapping),o.layers.enableAll(),f.unshift(o,o.geometry,o.material,0,0,null))}function u(f,x){f.getRGB(D7,p9(t)),P.buffers.color.setClear(D7.r,D7.g,D7.b,x,i)}function j(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return n},setClearColor:function(f,x=1){n.set(f),s=x,u(n,s)},getClearAlpha:function(){return s},setClearAlpha:function(f){s=f,u(n,s)},render:l,addToRenderList:p,dispose:j}}function O4(t,v){let P=t.getParameter(t.MAX_VERTEX_ATTRIBS),e={},r=T(null),i=r,n=!1;function s(U,Y,K,C,W){let H=!1,J=c(U,C,K,Y);i!==J&&(i=J,a(i.object)),H=z(U,C,K,W),H&&l(U,C,K,W),W!==null&&v.update(W,t.ELEMENT_ARRAY_BUFFER),(H||n)&&(n=!1,g(U,Y,K,C),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,v.get(W).buffer))}function o(){return t.createVertexArray()}function a(U){return t.bindVertexArray(U)}function b(U){return t.deleteVertexArray(U)}function c(U,Y,K,C){let W=C.wireframe===!0,H=e[Y.id];H===void 0&&(H={},e[Y.id]=H);let J=U.isInstancedMesh===!0?U.id:0,ev=H[J];ev===void 0&&(ev={},H[J]=ev);let F=ev[K.id];F===void 0&&(F={},ev[K.id]=F);let $=F[W];return $===void 0&&($=T(o()),F[W]=$),$}function T(U){let Y=[],K=[],C=[];for(let W=0;W<P;W++)Y[W]=0,K[W]=0,C[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:K,attributeDivisors:C,object:U,attributes:{},index:null}}function z(U,Y,K,C){let W=i.attributes,H=Y.attributes,J=0,ev=K.getAttributes();for(let F in ev)if(ev[F].location>=0){let Pv=W[F],fv=H[F];if(fv===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(fv=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(fv=U.instanceColor)),Pv===void 0||Pv.attribute!==fv||fv&&Pv.data!==fv.data)return!0;J++}return i.attributesNum!==J||i.index!==C}function l(U,Y,K,C){let W={},H=Y.attributes,J=0,ev=K.getAttributes();for(let F in ev)if(ev[F].location>=0){let Pv=H[F];Pv===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(Pv=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(Pv=U.instanceColor));let fv={};fv.attribute=Pv,Pv&&Pv.data&&(fv.data=Pv.data),W[F]=fv,J++}i.attributes=W,i.attributesNum=J,i.index=C}function p(){let U=i.newAttributes;for(let Y=0,K=U.length;Y<K;Y++)U[Y]=0}function u(U){j(U,0)}function j(U,Y){let K=i.newAttributes,C=i.enabledAttributes,W=i.attributeDivisors;K[U]=1,C[U]===0&&(t.enableVertexAttribArray(U),C[U]=1),W[U]!==Y&&(t.vertexAttribDivisor(U,Y),W[U]=Y)}function f(){let U=i.newAttributes,Y=i.enabledAttributes;for(let K=0,C=Y.length;K<C;K++)Y[K]!==U[K]&&(t.disableVertexAttribArray(K),Y[K]=0)}function x(U,Y,K,C,W,H,J){J===!0?t.vertexAttribIPointer(U,Y,K,W,H):t.vertexAttribPointer(U,Y,K,C,W,H)}function g(U,Y,K,C){p();let W=C.attributes,H=K.getAttributes(),J=Y.defaultAttributeValues;for(let ev in H){let F=H[ev];if(F.location>=0){let $=W[ev];if($===void 0&&(ev==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),ev==="instanceColor"&&U.instanceColor&&($=U.instanceColor)),$!==void 0){let Pv=$.normalized,fv=$.itemSize,wv=v.get($);if(wv===void 0)continue;let $v=wv.buffer,Kv=wv.type,Vv=wv.bytesPerElement,V=Kv===t.INT||Kv===t.UNSIGNED_INT||$.gpuType===ki;if($.isInterleavedBufferAttribute){let _=$.data,Lv=_.stride,Ev=$.offset;if(_.isInstancedInterleavedBuffer){for(let cv=0;cv<F.locationSize;cv++)j(F.location+cv,_.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_.meshPerAttribute*_.count)}else for(let cv=0;cv<F.locationSize;cv++)u(F.location+cv);t.bindBuffer(t.ARRAY_BUFFER,$v);for(let cv=0;cv<F.locationSize;cv++)x(F.location+cv,fv/F.locationSize,Kv,Pv,Lv*Vv,(Ev+fv/F.locationSize*cv)*Vv,V)}else{if($.isInstancedBufferAttribute){for(let _=0;_<F.locationSize;_++)j(F.location+_,$.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let _=0;_<F.locationSize;_++)u(F.location+_);t.bindBuffer(t.ARRAY_BUFFER,$v);for(let _=0;_<F.locationSize;_++)x(F.location+_,fv/F.locationSize,Kv,Pv,fv*Vv,fv/F.locationSize*_*Vv,V)}}else if(J!==void 0){let Pv=J[ev];if(Pv!==void 0)switch(Pv.length){case 2:t.vertexAttrib2fv(F.location,Pv);break;case 3:t.vertexAttrib3fv(F.location,Pv);break;case 4:t.vertexAttrib4fv(F.location,Pv);break;default:t.vertexAttrib1fv(F.location,Pv)}}}}f()}function m(){d();for(let U in e){let Y=e[U];for(let K in Y){let C=Y[K];for(let W in C){let H=C[W];for(let J in H)b(H[J].object),delete H[J];delete C[W]}}delete e[U]}}function w(U){if(e[U.id]===void 0)return;let Y=e[U.id];for(let K in Y){let C=Y[K];for(let W in C){let H=C[W];for(let J in H)b(H[J].object),delete H[J];delete C[W]}}delete e[U.id]}function A(U){for(let Y in e){let K=e[Y];for(let C in K){let W=K[C];if(W[U.id]===void 0)continue;let H=W[U.id];for(let J in H)b(H[J].object),delete H[J];delete W[U.id]}}}function h(U){for(let Y in e){let K=e[Y],C=U.isInstancedMesh===!0?U.id:0,W=K[C];if(W!==void 0){for(let H in W){let J=W[H];for(let ev in J)b(J[ev].object),delete J[ev];delete W[H]}delete K[C],Object.keys(K).length===0&&delete e[Y]}}}function d(){M(),n=!0,i!==r&&(i=r,a(i.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:d,resetDefaultState:M,dispose:m,releaseStatesOfGeometry:w,releaseStatesOfObject:h,releaseStatesOfProgram:A,initAttributes:p,enableAttribute:u,disableUnusedAttributes:f}}function G4(t,v,P){let e;function r(o){e=o}function i(o,a){t.drawArrays(e,o,a),P.update(a,e,1)}function n(o,a,b){b!==0&&(t.drawArraysInstanced(e,o,a,b),P.update(a,e,b))}function s(o,a,b){if(b===0)return;v.get("WEBGL_multi_draw").multiDrawArraysWEBGL(e,o,0,a,0,b);let T=0;for(let z=0;z<b;z++)T+=a[z];P.update(T,e,1)}this.setMode=r,this.render=i,this.renderInstances=n,this.renderMultiDraw=s}function W4(t,v,P,e){let r;function i(){if(r!==void 0)return r;if(v.has("EXT_texture_filter_anisotropic")===!0){let A=v.get("EXT_texture_filter_anisotropic");r=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function n(A){return!(A!==HP&&e.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(A){let h=A===ie&&(v.has("EXT_color_buffer_half_float")||v.has("EXT_color_buffer_float"));return!(A!==RP&&A!==re&&!h&&e.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function o(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=P.precision!==void 0?P.precision:"highp",b=o(a);b!==a&&(Sv("WebGLRenderer:",a,"not supported, using",b,"instead."),a=b);let c=P.logarithmicDepthBuffer===!0,T=P.reversedDepthBuffer===!0&&v.has("EXT_clip_control");P.reversedDepthBuffer===!0&&T===!1&&Sv("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let z=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),l=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_TEXTURE_SIZE),u=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),j=t.getParameter(t.MAX_VERTEX_ATTRIBS),f=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),g=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),m=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:o,textureFormatReadable:n,textureTypeReadable:s,precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:T,maxTextures:z,maxVertexTextures:l,maxTextureSize:p,maxCubemapSize:u,maxAttributes:j,maxVertexUniforms:f,maxVaryings:x,maxFragmentUniforms:g,maxSamples:m,samples:w}}function R4(t){let v=this,P=null,e=0,r=!1,i=!1,n=new ve,s=new kv,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(c,T){let z=c.length!==0||T||e!==0||r;return r=T,e=c.length,z},this.beginShadows=function(){i=!0,b(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(c,T){P=b(c,T,0)},this.setState=function(c,T,z){let l=c.clippingPlanes,p=c.clipIntersection,u=c.clipShadows,j=t.get(c);if(!r||l===null||l.length===0||i&&!u)i?b(null):a();else{let f=i?0:e,x=f*4,g=j.clippingState||null;o.value=g,g=b(l,T,x,z);for(let m=0;m!==x;++m)g[m]=P[m];j.clippingState=g,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=f}};function a(){o.value!==P&&(o.value=P,o.needsUpdate=e>0),v.numPlanes=e,v.numIntersection=0}function b(c,T,z,l){let p=c!==null?c.length:0,u=null;if(p!==0){if(u=o.value,l!==!0||u===null){let j=z+p*4,f=T.matrixWorldInverse;s.getNormalMatrix(f),(u===null||u.length<j)&&(u=new Float32Array(j));for(let x=0,g=z;x!==p;++x,g+=4)n.copy(c[x]).applyMatrix4(f,s),n.normal.toArray(u,g),u[g+3]=n.constant}o.value=u,o.needsUpdate=!0}return v.numPlanes=p,v.numIntersection=0,u}}var Qt=4,K4=6,B4=20,F4=256,mr=new zr,ls=new Rv,E9=null,M9=0,C9=0,U9=!1,V4=new G,it=new G,u7=class{constructor(v){this._renderer=v,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(v,P=0,e=.1,r=100,i={}){let{size:n=256,position:s=V4}=i;E9=this._renderer.getRenderTarget(),M9=this._renderer.getActiveCubeFace(),C9=this._renderer.getActiveMipmapLevel(),U9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(v,e,r,o,s),P>0&&this._blur(o,0,0,P),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(v,P=null){return this._fromTexture(v,P)}fromCubemap(v,P=null){return this._fromTexture(v,P)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ms(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(v){this._lodMax=Math.floor(Math.log2(v)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let v=0;v<this._lodMeshes.length;v++)this._lodMeshes[v].geometry.dispose()}_cleanup(v){this._renderer.setRenderTarget(E9,M9,C9),this._renderer.xr.enabled=U9,v.scissorTest=!1,It(v,0,0,v.width,v.height)}_fromTexture(v,P){v.mapping===Re||v.mapping===tt?this._setSize(v.image.length===0?16:v.image[0].width||v.image[0].image.width):this._setSize(v.image.width/4),E9=this._renderer.getRenderTarget(),M9=this._renderer.getActiveCubeFace(),C9=this._renderer.getActiveMipmapLevel(),U9=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let e=P||this._allocateTargets();return this._textureToCubeUV(v,e),this._applyPMREM(e),this._cleanup(e),e}_allocateTargets(){let v=3*Math.max(this._cubeSize,112),P=4*this._cubeSize,e={magFilter:gP,minFilter:gP,generateMipmaps:!1,type:ie,format:HP,colorSpace:Nt,depthBuffer:!1},r=hs(v,P,e);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==v||this._pingPongRenderTarget.height!==P){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hs(v,P,e);let{_lodMax:i}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=N4(i)),this._blurMaterial=H4(i,v,P),this._ggxMaterial=J4(i,v,P)}return r}_compileMaterial(v){let P=new qP(new NP,v);this._renderer.compile(P,mr)}_sceneToCubeUV(v,P,e,r,i){let o=new fP(90,1,P,e),a=[1,-1,1,1,1,1],b=[1,1,1,-1,-1,-1],c=this._renderer,T=c.autoClear,z=c.toneMapping;c.getClearColor(ls),c.toneMapping=ee,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new qP(new kt,new er({name:"PMREM.Background",side:CP,depthWrite:!1,depthTest:!1})));let p=this._backgroundBox,u=p.material,j=!1,f=v.background;f?f.isColor&&(u.color.copy(f),v.background=null,j=!0):(u.color.copy(ls),j=!0);for(let x=0;x<6;x++){let g=x%3;g===0?(o.up.set(0,a[x],0),o.position.set(i.x,i.y,i.z),o.lookAt(i.x+b[x],i.y,i.z)):g===1?(o.up.set(0,0,a[x]),o.position.set(i.x,i.y,i.z),o.lookAt(i.x,i.y+b[x],i.z)):(o.up.set(0,a[x],0),o.position.set(i.x,i.y,i.z),o.lookAt(i.x,i.y,i.z+b[x]));let m=this._cubeSize;It(r,g*m,x>2?m:0,m,m),c.setRenderTarget(r),j&&c.render(p,o),c.render(v,o)}c.toneMapping=z,c.autoClear=T,v.background=f}_textureToCubeUV(v,P){let e=this._renderer,r=v.mapping===Re||v.mapping===tt;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ms()),this._cubemapMaterial.uniforms.flipEnvMap.value=v.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gs());let i=r?this._cubemapMaterial:this._equirectMaterial,n=this._lodMeshes[0];n.material=i;let s=i.uniforms;s.envMap.value=v;let o=this._cubeSize;It(P,0,0,3*o,2*o),e.setRenderTarget(P),e.render(n,mr)}_applyPMREM(v){let P=this._renderer,e=P.autoClear;P.autoClear=!1;let r=this._lodMeshes.length;for(let i=1;i<r;i++)this._applyGGXFilter(v,i-1,i);P.autoClear=e}_applyGGXFilter(v,P,e){let r=this._renderer,i=this._pingPongRenderTarget,n=this._ggxMaterial,s=this._lodMeshes[e];s.material=n;let o=n.uniforms,a=e/(this._lodMeshes.length-1),b=P/(this._lodMeshes.length-1),c=Math.sqrt(a*a-b*b),T=a*1.25,z=c*T,{_lodMax:l}=this,p=this._sizeLods[e],u=3*p*(e>l-Qt?e-l+Qt:0),j=4*(this._cubeSize-p);o.envMap.value=v.texture,o.roughness.value=z,o.mipInt.value=l-P,It(i,u,j,3*p,2*p),r.setRenderTarget(i),r.render(s,mr),o.envMap.value=i.texture,o.roughness.value=0,o.mipInt.value=l-e,It(v,u,j,3*p,2*p),r.setRenderTarget(v),r.render(s,mr)}_blur(v,P,e,r){let i=this._pingPongRenderTarget,n=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(v,i,P,e,n),this._blurPass(i,v,e,e,n)}_blurPass(v,P,e,r,i){let n=this._renderer,s=this._blurMaterial,o=this._lodMeshes[r];o.material=s;let a=s.uniforms;a.envMap.value=v.texture,a.sigma.value=i,a.mipInt.value=this._lodMax-e;let b=this._sizeLods[r],c=3*b*(r>this._lodMax-Qt?r-this._lodMax+Qt:0),T=4*(this._cubeSize-b);It(P,c,T,3*b,2*b),n.setRenderTarget(P),n.render(o,mr)}};function N4(t){let v=[],P=[],e=t,r=t-Qt+1+K4;for(let i=0;i<r;i++){let n=Math.pow(2,e);v.push(n);let s=1/(n-2),o=-s,a=1+s,b=[o,o,a,o,a,a,o,o,a,a,o,a],c=6,T=6,z=3,l=new Float32Array(z*T*c),p=new Float32Array(z*T*c);for(let j=0;j<c;j++){let f=j%3*2/3-1,x=j>2?0:-1,g=[f,x,0,f+2/3,x,0,f+2/3,x+1,0,f,x,0,f+2/3,x+1,0,f,x+1,0];l.set(g,z*T*j);for(let m=0;m<T;m++){let w=b[m*2]*2-1,A=b[m*2+1]*2-1;j===0?it.set(1,A,w):j===1?it.set(-w,1,-A):j===2?it.set(-w,A,1):j===3?it.set(-1,A,-w):j===4?it.set(-w,-1,A):it.set(w,A,-1),it.toArray(p,(j*T+m)*z)}}let u=new NP;u.setAttribute("position",new FP(l,z)),u.setAttribute("outputDirection",new FP(p,z)),P.push(new qP(u,null)),e>Qt&&e--}return{lodMeshes:P,sizeLods:v}}function hs(t,v,P){let e=new QP(t,v,P);return e.texture.mapping=br,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function It(t,v,P,e,r){t.viewport.set(v,P,e,r),t.scissor.set(v,P,e,r)}function J4(t,v,P){return new MP({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:F4,CUBEUV_TEXEL_WIDTH:1/v,CUBEUV_TEXEL_HEIGHT:1/P,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:h7(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ce,depthTest:!1,depthWrite:!1})}function H4(t,v,P){return new MP({name:"SphericalGaussianBlur",defines:{SAMPLES:B4,CUBEUV_TEXEL_WIDTH:1/v,CUBEUV_TEXEL_HEIGHT:1/P,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:h7(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ce,depthTest:!1,depthWrite:!1})}function gs(){return new MP({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:h7(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ce,depthTest:!1,depthWrite:!1})}function ms(){return new MP({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:h7(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ce,depthTest:!1,depthWrite:!1})}function h7(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var L7=class extends QP{constructor(v=1,P={}){super(v,v,P),this.isWebGLCubeRenderTarget=!0;let e={width:v,height:v,depth:1},r=[e,e,e,e,e,e];this.texture=new rr(r),this._setTextureOptions(P),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(v,P){this.texture.type=P.type,this.texture.colorSpace=P.colorSpace,this.texture.generateMipmaps=P.generateMipmaps,this.texture.minFilter=P.minFilter,this.texture.magFilter=P.magFilter;let e={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new kt(5,5,5),i=new MP({name:"CubemapFromEquirect",uniforms:rt(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:CP,blending:ce});i.uniforms.tEquirect.value=P;let n=new qP(r,i),s=P.minFilter;return P.minFilter===Ke&&(P.minFilter=gP),new wi(1,10,this).update(v,n),P.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(v,P=!0,e=!0,r=!0){let i=v.getRenderTarget();for(let n=0;n<6;n++)v.setRenderTarget(this,n),v.clear(P,e,r);v.setRenderTarget(i)}};function Z4(t){let v=new WeakMap,P=new WeakMap,e=null;function r(T,z=!1){return T==null?null:z?n(T):i(T)}function i(T){if(T&&T.isTexture){let z=T.mapping;if(z===Ai||z===Si)if(v.has(T)){let l=v.get(T).texture;return s(l,T.mapping)}else{let l=T.image;if(l&&l.height>0){let p=new L7(l.height);return p.fromEquirectangularTexture(t,T),v.set(T,p),T.addEventListener("dispose",a),s(p.texture,T.mapping)}else return null}}return T}function n(T){if(T&&T.isTexture){let z=T.mapping,l=z===Ai||z===Si,p=z===Re||z===tt;if(l||p){let u=P.get(T),j=u!==void 0?u.texture.pmremVersion:0;if(T.isRenderTargetTexture&&T.pmremVersion!==j)return e===null&&(e=new u7(t)),u=l?e.fromEquirectangular(T,u):e.fromCubemap(T,u),u.texture.pmremVersion=T.pmremVersion,P.set(T,u),u.texture;if(u!==void 0)return u.texture;{let f=T.image;return l&&f&&f.height>0||p&&f&&o(f)?(e===null&&(e=new u7(t)),u=l?e.fromEquirectangular(T):e.fromCubemap(T),u.texture.pmremVersion=T.pmremVersion,P.set(T,u),T.addEventListener("dispose",b),u.texture):null}}}return T}function s(T,z){return z===Ai?T.mapping=Re:z===Si&&(T.mapping=tt),T}function o(T){let z=0,l=6;for(let p=0;p<l;p++)T[p]!==void 0&&z++;return z===l}function a(T){let z=T.target;z.removeEventListener("dispose",a);let l=v.get(z);l!==void 0&&(v.delete(z),l.dispose())}function b(T){let z=T.target;z.removeEventListener("dispose",b);let l=P.get(z);l!==void 0&&(P.delete(z),l.dispose())}function c(){v=new WeakMap,P=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:r,dispose:c}}function X4(t){let v={};function P(e){if(v[e]!==void 0)return v[e];let r=t.getExtension(e);return v[e]=r,r}return{has:function(e){return P(e)!==null},init:function(){P("EXT_color_buffer_float"),P("WEBGL_clip_cull_distance"),P("OES_texture_float_linear"),P("EXT_color_buffer_half_float"),P("WEBGL_multisampled_render_to_texture"),P("WEBGL_render_shared_exponent")},get:function(e){let r=P(e);return r===null&&vt("WebGLRenderer: "+e+" extension not supported."),r}}}function _4(t,v,P,e){let r={},i=new WeakMap;function n(c){let T=c.target;T.index!==null&&v.remove(T.index);for(let l in T.attributes)v.remove(T.attributes[l]);T.removeEventListener("dispose",n),delete r[T.id];let z=i.get(T);z&&(v.remove(z),i.delete(T)),e.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,P.memory.geometries--}function s(c,T){return r[T.id]===!0||(T.addEventListener("dispose",n),r[T.id]=!0,P.memory.geometries++),T}function o(c){let T=c.attributes;for(let z in T)v.update(T[z],t.ARRAY_BUFFER)}function a(c){let T=[],z=c.index,l=c.attributes.position,p=0;if(l===void 0)return;if(z!==null){let f=z.array;p=z.version;for(let x=0,g=f.length;x<g;x+=3){let m=f[x+0],w=f[x+1],A=f[x+2];T.push(m,w,w,A,A,m)}}else{let f=l.array;p=l.version;for(let x=0,g=f.length/3-1;x<g;x+=3){let m=x+0,w=x+1,A=x+2;T.push(m,w,w,A,A,m)}}let u=new(l.count>=65535?Pr:vr)(T,1);u.version=p;let j=i.get(c);j&&v.remove(j),i.set(c,u)}function b(c){let T=i.get(c);if(T){let z=c.index;z!==null&&T.version<z.version&&a(c)}else a(c);return i.get(c)}return{get:s,update:o,getWireframeAttribute:b}}function $4(t,v,P){let e;function r(c){e=c}let i,n;function s(c){i=c.type,n=c.bytesPerElement}function o(c,T){t.drawElements(e,T,i,c*n),P.update(T,e,1)}function a(c,T,z){z!==0&&(t.drawElementsInstanced(e,T,i,c*n,z),P.update(T,e,z))}function b(c,T,z){if(z===0)return;v.get("WEBGL_multi_draw").multiDrawElementsWEBGL(e,T,0,i,c,0,z);let p=0;for(let u=0;u<z;u++)p+=T[u];P.update(p,e,1)}this.setMode=r,this.setIndex=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=b}function vz(t){let v={geometries:0,textures:0},P={frame:0,calls:0,triangles:0,points:0,lines:0};function e(i,n,s){switch(P.calls++,n){case t.TRIANGLES:P.triangles+=s*(i/3);break;case t.LINES:P.lines+=s*(i/2);break;case t.LINE_STRIP:P.lines+=s*(i-1);break;case t.LINE_LOOP:P.lines+=s*i;break;case t.POINTS:P.points+=s*i;break;default:xv("WebGLInfo: Unknown draw mode:",n);break}}function r(){P.calls=0,P.triangles=0,P.points=0,P.lines=0}return{memory:v,render:P,programs:null,autoReset:!0,reset:r,update:e}}function Pz(t,v,P){let e=new WeakMap,r=new sP;function i(n,s,o){let a=n.morphTargetInfluences,b=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,c=b!==void 0?b.length:0,T=e.get(s);if(T===void 0||T.count!==c){let d=function(){A.dispose(),e.delete(s),s.removeEventListener("dispose",d)};T!==void 0&&T.texture.dispose();let z=s.morphAttributes.position!==void 0,l=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,u=s.morphAttributes.position||[],j=s.morphAttributes.normal||[],f=s.morphAttributes.color||[],x=0;z===!0&&(x=1),l===!0&&(x=2),p===!0&&(x=3);let g=s.attributes.position.count*x,m=1;g>v.maxTextureSize&&(m=Math.ceil(g/v.maxTextureSize),g=v.maxTextureSize);let w=new Float32Array(g*m*4*c),A=new Xt(w,g,m,c);A.type=re,A.needsUpdate=!0;let h=x*4;for(let M=0;M<c;M++){let U=u[M],Y=j[M],K=f[M],C=g*m*4*M;for(let W=0;W<U.count;W++){let H=W*h;z===!0&&(r.fromBufferAttribute(U,W),w[C+H+0]=r.x,w[C+H+1]=r.y,w[C+H+2]=r.z,w[C+H+3]=0),l===!0&&(r.fromBufferAttribute(Y,W),w[C+H+4]=r.x,w[C+H+5]=r.y,w[C+H+6]=r.z,w[C+H+7]=0),p===!0&&(r.fromBufferAttribute(K,W),w[C+H+8]=r.x,w[C+H+9]=r.y,w[C+H+10]=r.z,w[C+H+11]=K.itemSize===4?r.w:1)}}T={count:c,texture:A,size:new Wv(g,m)},e.set(s,T),s.addEventListener("dispose",d)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",n.morphTexture,P);else{let z=0;for(let p=0;p<a.length;p++)z+=a[p];let l=s.morphTargetsRelative?1:1-z;o.getUniforms().setValue(t,"morphTargetBaseInfluence",l),o.getUniforms().setValue(t,"morphTargetInfluences",a)}o.getUniforms().setValue(t,"morphTargetsTexture",T.texture,P),o.getUniforms().setValue(t,"morphTargetsTextureSize",T.size)}return{update:i}}function ez(t,v,P,e,r){let i=new WeakMap;function n(a){let b=r.render.frame,c=a.geometry,T=v.get(a,c);if(i.get(T)!==b&&(v.update(T),i.set(T,b)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==b&&(P.update(a.instanceMatrix,t.ARRAY_BUFFER),a.instanceColor!==null&&P.update(a.instanceColor,t.ARRAY_BUFFER),i.set(a,b))),a.isSkinnedMesh){let z=a.skeleton;i.get(z)!==b&&(z.update(),i.set(z,b))}return T}function s(){i=new WeakMap}function o(a){let b=a.target;b.removeEventListener("dispose",o),e.releaseStatesOfObject(b),P.remove(b.instanceMatrix),b.instanceColor!==null&&P.remove(b.instanceColor)}return{update:n,dispose:s}}var tz={[r9]:"LINEAR_TONE_MAPPING",[i9]:"REINHARD_TONE_MAPPING",[n9]:"CINEON_TONE_MAPPING",[s9]:"ACES_FILMIC_TONE_MAPPING",[a9]:"AGX_TONE_MAPPING",[z9]:"NEUTRAL_TONE_MAPPING",[o9]:"CUSTOM_TONE_MAPPING"};function rz(t,v,P,e,r,i){let n=new QP(v,P,{type:t,depthBuffer:r,stencilBuffer:i,samples:e?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,o=null,a=new NP;a.setAttribute("position",new AP([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new AP([0,2,0,0,2,0],2));let b=new Ti({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new qP(a,b),T=new zr(-1,1,1,-1,0,1),z=null,l=null,p=!1,u,j=null,f=[],x=!1;this.setSize=function(g,m){n.setSize(g,m),s!==null&&s.setSize(g,m),o!==null&&o.setSize(g,m);for(let w=0;w<f.length;w++){let A=f[w];A.setSize&&A.setSize(g,m)}},this.setEffects=function(g){f=g,x=f.length>0&&f[0].isRenderPass===!0;let m=n.width,w=n.height;f.length>0&&s===null&&(s=new QP(m,w,{type:ie,depthBuffer:!1,stencilBuffer:!1}),o=new QP(m,w,{type:ie,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<f.length;A++){let h=f[A];h.setSize&&h.setSize(m,w)}},this.begin=function(g,m){if(p||g.toneMapping===ee&&f.length===0)return!1;if(j=m,m!==null){let w=m.width,A=m.height;(n.width!==w||n.height!==A)&&this.setSize(w,A)}return x===!1&&g.setRenderTarget(n),u=g.toneMapping,g.toneMapping=ee,!0},this.hasRenderPass=function(){return x},this.end=function(g,m){g.toneMapping=u,p=!0;let w=n,A=s;for(let h=0;h<f.length;h++){let d=f[h];d.enabled!==!1&&(d.render(g,A,w,m),d.needsSwap!==!1&&(w=A,A=A===s?o:s))}if(z!==g.outputColorSpace||l!==g.toneMapping){z=g.outputColorSpace,l=g.toneMapping,b.defines={},Ov.getTransfer(z)===Hv&&(b.defines.SRGB_TRANSFER="");let h=tz[l];h&&(b.defines[h]=""),b.needsUpdate=!0}b.uniforms.tDiffuse.value=w.texture,g.setRenderTarget(j),g.render(c,T),j=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){n.dispose(),s!==null&&s.dispose(),o!==null&&o.dispose(),a.dispose(),b.dispose()}}var Ws=new EP,q9=new qe(1,1),Rs=new Xt,Ks=new si,Bs=new rr,ps=[],ys=[],ws=new Float32Array(16),ds=new Float32Array(9),fs=new Float32Array(4);function Yt(t,v,P){let e=t[0];if(e<=0||e>0)return t;let r=v*P,i=ps[r];if(i===void 0&&(i=new Float32Array(r),ps[r]=i),v!==0){e.toArray(i,0);for(let n=1,s=0;n!==v;++n)s+=P,t[n].toArray(i,s)}return i}function DP(t,v){if(t.length!==v.length)return!1;for(let P=0,e=t.length;P<e;P++)if(t[P]!==v[P])return!1;return!0}function cP(t,v){for(let P=0,e=v.length;P<e;P++)t[P]=v[P]}function g7(t,v){let P=ys[v];P===void 0&&(P=new Int32Array(v),ys[v]=P);for(let e=0;e!==v;++e)P[e]=t.allocateTextureUnit();return P}function iz(t,v){let P=this.cache;P[0]!==v&&(t.uniform1f(this.addr,v),P[0]=v)}function nz(t,v){let P=this.cache;if(v.x!==void 0)(P[0]!==v.x||P[1]!==v.y)&&(t.uniform2f(this.addr,v.x,v.y),P[0]=v.x,P[1]=v.y);else{if(DP(P,v))return;t.uniform2fv(this.addr,v),cP(P,v)}}function sz(t,v){let P=this.cache;if(v.x!==void 0)(P[0]!==v.x||P[1]!==v.y||P[2]!==v.z)&&(t.uniform3f(this.addr,v.x,v.y,v.z),P[0]=v.x,P[1]=v.y,P[2]=v.z);else if(v.r!==void 0)(P[0]!==v.r||P[1]!==v.g||P[2]!==v.b)&&(t.uniform3f(this.addr,v.r,v.g,v.b),P[0]=v.r,P[1]=v.g,P[2]=v.b);else{if(DP(P,v))return;t.uniform3fv(this.addr,v),cP(P,v)}}function oz(t,v){let P=this.cache;if(v.x!==void 0)(P[0]!==v.x||P[1]!==v.y||P[2]!==v.z||P[3]!==v.w)&&(t.uniform4f(this.addr,v.x,v.y,v.z,v.w),P[0]=v.x,P[1]=v.y,P[2]=v.z,P[3]=v.w);else{if(DP(P,v))return;t.uniform4fv(this.addr,v),cP(P,v)}}function az(t,v){let P=this.cache,e=v.elements;if(e===void 0){if(DP(P,v))return;t.uniformMatrix2fv(this.addr,!1,v),cP(P,v)}else{if(DP(P,e))return;fs.set(e),t.uniformMatrix2fv(this.addr,!1,fs),cP(P,e)}}function zz(t,v){let P=this.cache,e=v.elements;if(e===void 0){if(DP(P,v))return;t.uniformMatrix3fv(this.addr,!1,v),cP(P,v)}else{if(DP(P,e))return;ds.set(e),t.uniformMatrix3fv(this.addr,!1,ds),cP(P,e)}}function Tz(t,v){let P=this.cache,e=v.elements;if(e===void 0){if(DP(P,v))return;t.uniformMatrix4fv(this.addr,!1,v),cP(P,v)}else{if(DP(P,e))return;ws.set(e),t.uniformMatrix4fv(this.addr,!1,ws),cP(P,e)}}function bz(t,v){let P=this.cache;P[0]!==v&&(t.uniform1i(this.addr,v),P[0]=v)}function jz(t,v){let P=this.cache;if(v.x!==void 0)(P[0]!==v.x||P[1]!==v.y)&&(t.uniform2i(this.addr,v.x,v.y),P[0]=v.x,P[1]=v.y);else{if(DP(P,v))return;t.uniform2iv(this.addr,v),cP(P,v)}}function Dz(t,v){let P=this.cache;if(v.x!==void 0)(P[0]!==v.x||P[1]!==v.y||P[2]!==v.z)&&(t.uniform3i(this.addr,v.x,v.y,v.z),P[0]=v.x,P[1]=v.y,P[2]=v.z);else{if(DP(P,v))return;t.uniform3iv(this.addr,v),cP(P,v)}}function cz(t,v){let P=this.cache;if(v.x!==void 0)(P[0]!==v.x||P[1]!==v.y||P[2]!==v.z||P[3]!==v.w)&&(t.uniform4i(this.addr,v.x,v.y,v.z,v.w),P[0]=v.x,P[1]=v.y,P[2]=v.z,P[3]=v.w);else{if(DP(P,v))return;t.uniform4iv(this.addr,v),cP(P,v)}}function uz(t,v){let P=this.cache;P[0]!==v&&(t.uniform1ui(this.addr,v),P[0]=v)}function Lz(t,v){let P=this.cache;if(v.x!==void 0)(P[0]!==v.x||P[1]!==v.y)&&(t.uniform2ui(this.addr,v.x,v.y),P[0]=v.x,P[1]=v.y);else{if(DP(P,v))return;t.uniform2uiv(this.addr,v),cP(P,v)}}function lz(t,v){let P=this.cache;if(v.x!==void 0)(P[0]!==v.x||P[1]!==v.y||P[2]!==v.z)&&(t.uniform3ui(this.addr,v.x,v.y,v.z),P[0]=v.x,P[1]=v.y,P[2]=v.z);else{if(DP(P,v))return;t.uniform3uiv(this.addr,v),cP(P,v)}}function hz(t,v){let P=this.cache;if(v.x!==void 0)(P[0]!==v.x||P[1]!==v.y||P[2]!==v.z||P[3]!==v.w)&&(t.uniform4ui(this.addr,v.x,v.y,v.z,v.w),P[0]=v.x,P[1]=v.y,P[2]=v.z,P[3]=v.w);else{if(DP(P,v))return;t.uniform4uiv(this.addr,v),cP(P,v)}}function gz(t,v,P){let e=this.cache,r=P.allocateTextureUnit();e[0]!==r&&(t.uniform1i(this.addr,r),e[0]=r);let i;this.type===t.SAMPLER_2D_SHADOW?(q9.compareFunction=P.isReversedDepthBuffer()?j7:b7,i=q9):i=Ws,P.setTexture2D(v||i,r)}function mz(t,v,P){let e=this.cache,r=P.allocateTextureUnit();e[0]!==r&&(t.uniform1i(this.addr,r),e[0]=r),P.setTexture3D(v||Ks,r)}function pz(t,v,P){let e=this.cache,r=P.allocateTextureUnit();e[0]!==r&&(t.uniform1i(this.addr,r),e[0]=r),P.setTextureCube(v||Bs,r)}function yz(t,v,P){let e=this.cache,r=P.allocateTextureUnit();e[0]!==r&&(t.uniform1i(this.addr,r),e[0]=r),P.setTexture2DArray(v||Rs,r)}function wz(t){switch(t){case 5126:return iz;case 35664:return nz;case 35665:return sz;case 35666:return oz;case 35674:return az;case 35675:return zz;case 35676:return Tz;case 5124:case 35670:return bz;case 35667:case 35671:return jz;case 35668:case 35672:return Dz;case 35669:case 35673:return cz;case 5125:return uz;case 36294:return Lz;case 36295:return lz;case 36296:return hz;case 35678:case 36198:case 36298:case 36306:case 35682:return gz;case 35679:case 36299:case 36307:return mz;case 35680:case 36300:case 36308:case 36293:return pz;case 36289:case 36303:case 36311:case 36292:return yz}}function dz(t,v){t.uniform1fv(this.addr,v)}function fz(t,v){let P=Yt(v,this.size,2);t.uniform2fv(this.addr,P)}function Az(t,v){let P=Yt(v,this.size,3);t.uniform3fv(this.addr,P)}function Sz(t,v){let P=Yt(v,this.size,4);t.uniform4fv(this.addr,P)}function xz(t,v){let P=Yt(v,this.size,4);t.uniformMatrix2fv(this.addr,!1,P)}function kz(t,v){let P=Yt(v,this.size,9);t.uniformMatrix3fv(this.addr,!1,P)}function Ez(t,v){let P=Yt(v,this.size,16);t.uniformMatrix4fv(this.addr,!1,P)}function Mz(t,v){t.uniform1iv(this.addr,v)}function Cz(t,v){t.uniform2iv(this.addr,v)}function Uz(t,v){t.uniform3iv(this.addr,v)}function Iz(t,v){t.uniform4iv(this.addr,v)}function Qz(t,v){t.uniform1uiv(this.addr,v)}function qz(t,v){t.uniform2uiv(this.addr,v)}function Yz(t,v){t.uniform3uiv(this.addr,v)}function Oz(t,v){t.uniform4uiv(this.addr,v)}function Gz(t,v,P){let e=this.cache,r=v.length,i=g7(P,r);DP(e,i)||(t.uniform1iv(this.addr,i),cP(e,i));let n;this.type===t.SAMPLER_2D_SHADOW?n=q9:n=Ws;for(let s=0;s!==r;++s)P.setTexture2D(v[s]||n,i[s])}function Wz(t,v,P){let e=this.cache,r=v.length,i=g7(P,r);DP(e,i)||(t.uniform1iv(this.addr,i),cP(e,i));for(let n=0;n!==r;++n)P.setTexture3D(v[n]||Ks,i[n])}function Rz(t,v,P){let e=this.cache,r=v.length,i=g7(P,r);DP(e,i)||(t.uniform1iv(this.addr,i),cP(e,i));for(let n=0;n!==r;++n)P.setTextureCube(v[n]||Bs,i[n])}function Kz(t,v,P){let e=this.cache,r=v.length,i=g7(P,r);DP(e,i)||(t.uniform1iv(this.addr,i),cP(e,i));for(let n=0;n!==r;++n)P.setTexture2DArray(v[n]||Rs,i[n])}function Bz(t){switch(t){case 5126:return dz;case 35664:return fz;case 35665:return Az;case 35666:return Sz;case 35674:return xz;case 35675:return kz;case 35676:return Ez;case 5124:case 35670:return Mz;case 35667:case 35671:return Cz;case 35668:case 35672:return Uz;case 35669:case 35673:return Iz;case 5125:return Qz;case 36294:return qz;case 36295:return Yz;case 36296:return Oz;case 35678:case 36198:case 36298:case 36306:case 35682:return Gz;case 35679:case 36299:case 36307:return Wz;case 35680:case 36300:case 36308:case 36293:return Rz;case 36289:case 36303:case 36311:case 36292:return Kz}}var Y9=class{constructor(v,P,e){this.id=v,this.addr=e,this.cache=[],this.type=P.type,this.setValue=wz(P.type)}},O9=class{constructor(v,P,e){this.id=v,this.addr=e,this.cache=[],this.type=P.type,this.size=P.size,this.setValue=Bz(P.type)}},G9=class{constructor(v){this.id=v,this.seq=[],this.map={}}setValue(v,P,e){let r=this.seq;for(let i=0,n=r.length;i!==n;++i){let s=r[i];s.setValue(v,P[s.id],e)}}},I9=/(\w+)(\])?(\[|\.)?/g;function As(t,v){t.seq.push(v),t.map[v.id]=v}function Fz(t,v,P){let e=t.name,r=e.length;for(I9.lastIndex=0;;){let i=I9.exec(e),n=I9.lastIndex,s=i[1],o=i[2]==="]",a=i[3];if(o&&(s=s|0),a===void 0||a==="["&&n+2===r){As(P,a===void 0?new Y9(s,t,v):new O9(s,t,v));break}else{let c=P.map[s];c===void 0&&(c=new G9(s),As(P,c)),P=c}}}var qt=class{constructor(v,P){this.seq=[],this.map={};let e=v.getProgramParameter(P,v.ACTIVE_UNIFORMS);for(let n=0;n<e;++n){let s=v.getActiveUniform(P,n),o=v.getUniformLocation(P,s.name);Fz(s,o,this)}let r=[],i=[];for(let n of this.seq)n.type===v.SAMPLER_2D_SHADOW||n.type===v.SAMPLER_CUBE_SHADOW||n.type===v.SAMPLER_2D_ARRAY_SHADOW?r.push(n):i.push(n);r.length>0&&(this.seq=r.concat(i))}setValue(v,P,e,r){let i=this.map[P];i!==void 0&&i.setValue(v,e,r)}setOptional(v,P,e){let r=P[e];r!==void 0&&this.setValue(v,e,r)}static upload(v,P,e,r){for(let i=0,n=P.length;i!==n;++i){let s=P[i],o=e[s.id];o.needsUpdate!==!1&&s.setValue(v,o.value,r)}}static seqWithValue(v,P){let e=[];for(let r=0,i=v.length;r!==i;++r){let n=v[r];n.id in P&&e.push(n)}return e}};function Ss(t,v,P){let e=t.createShader(v);return t.shaderSource(e,P),t.compileShader(e),e}var Vz=37297,Nz=0;function Jz(t,v){let P=t.split(`
`),e=[],r=Math.max(v-6,0),i=Math.min(v+6,P.length);for(let n=r;n<i;n++){let s=n+1;e.push(`${s===v?">":" "} ${s}: ${P[n]}`)}return e.join(`
`)}var xs=new kv;function Hz(t){Ov._getMatrix(xs,Ov.workingColorSpace,t);let v=`mat3( ${xs.elements.map(P=>P.toFixed(4))} )`;switch(Ov.getTransfer(t)){case Jt:return[v,"LinearTransferOETF"];case Hv:return[v,"sRGBTransferOETF"];default:return Sv("WebGLProgram: Unsupported color space: ",t),[v,"LinearTransferOETF"]}}function ks(t,v,P){let e=t.getShaderParameter(v,t.COMPILE_STATUS),i=(t.getShaderInfoLog(v)||"").trim();if(e&&i==="")return"";let n=/ERROR: 0:(\d+)/.exec(i);if(n){let s=parseInt(n[1]);return P.toUpperCase()+`

`+i+`

`+Jz(t.getShaderSource(v),s)}else return i}function Zz(t,v){let P=Hz(v);return[`vec4 ${t}( vec4 value ) {`,`	return ${P[1]}( vec4( value.rgb * ${P[0]}, value.a ) );`,"}"].join(`
`)}var Xz={[r9]:"Linear",[i9]:"Reinhard",[n9]:"Cineon",[s9]:"ACESFilmic",[a9]:"AgX",[z9]:"Neutral",[o9]:"Custom"};function _z(t,v){let P=Xz[v];return P===void 0?(Sv("WebGLProgram: Unsupported toneMapping:",v),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+P+"ToneMapping( color ); }"}var c7=new G;function $z(){Ov.getLuminanceCoefficients(c7);let t=c7.x.toFixed(4),v=c7.y.toFixed(4),P=c7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${v}, ${P} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v6(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function P6(t){let v=[];for(let P in t){let e=t[P];e!==!1&&v.push("#define "+P+" "+e)}return v.join(`
`)}function e6(t,v){let P={},e=t.getProgramParameter(v,t.ACTIVE_ATTRIBUTES);for(let r=0;r<e;r++){let i=t.getActiveAttrib(v,r),n=i.name,s=1;i.type===t.FLOAT_MAT2&&(s=2),i.type===t.FLOAT_MAT3&&(s=3),i.type===t.FLOAT_MAT4&&(s=4),P[n]={type:i.type,location:t.getAttribLocation(v,n),locationSize:s}}return P}function yr(t){return t!==""}function Es(t,v){let P=v.numSpotLightShadows+v.numSpotLightMaps-v.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,v.numSunLights).replace(/NUM_DIR_LIGHTS/g,v.numDirLights).replace(/NUM_SPOT_LIGHTS/g,v.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,v.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,P).replace(/NUM_RECT_AREA_LIGHTS/g,v.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,v.numPointLights).replace(/NUM_HEMI_LIGHTS/g,v.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,v.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,v.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,v.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,v.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,v.numPointLightShadows)}function Ms(t,v){return t.replace(/NUM_CLIPPING_PLANES/g,v.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,v.numClippingPlanes-v.numClipIntersection)}var t6=/^[ \t]*#include +<([\w\d./]+)>/gm;function W9(t){return t.replace(t6,i6)}var r6=new Map;function i6(t,v){let P=Uv[v];if(P===void 0){let e=r6.get(v);if(e!==void 0)P=Uv[e],Sv('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',v,e);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+v+">")}return W9(P)}var n6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cs(t){return t.replace(n6,s6)}function s6(t,v,P,e){let r="";for(let i=parseInt(v);i<parseInt(P);i++)r+=e.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return r}function Us(t){let v=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?v+=`
#define HIGH_PRECISION`:t.precision==="mediump"?v+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(v+=`
#define LOW_PRECISION`),v}var o6={[Tr]:"SHADOWMAP_TYPE_PCF",[Et]:"SHADOWMAP_TYPE_VSM"};function a6(t){return o6[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z6={[Re]:"ENVMAP_TYPE_CUBE",[tt]:"ENVMAP_TYPE_CUBE",[br]:"ENVMAP_TYPE_CUBE_UV"};function T6(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":z6[t.envMapMode]||"ENVMAP_TYPE_CUBE"}var b6={[tt]:"ENVMAP_MODE_REFRACTION"};function j6(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":b6[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D6={[t9]:"ENVMAP_BLENDING_MULTIPLY",[Xn]:"ENVMAP_BLENDING_MIX",[_n]:"ENVMAP_BLENDING_ADD"};function c6(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":D6[t.combine]||"ENVMAP_BLENDING_NONE"}function u6(t){let v=t.envMapCubeUVHeight;if(v===null)return null;let P=Math.log2(v)-2,e=1/v;return{texelWidth:1/(3*Math.max(Math.pow(2,P),112)),texelHeight:e,maxMip:P}}function L6(t,v,P,e){let r=t.getContext(),i=P.defines,n=P.vertexShader,s=P.fragmentShader,o=a6(P),a=T6(P),b=j6(P),c=c6(P),T=u6(P),z=v6(P),l=P6(i),p=r.createProgram(),u,j,f=P.glslVersion?"#version "+P.glslVersion+`
`:"";P.isRawShaderMaterial?(u=["#define SHADER_TYPE "+P.shaderType,"#define SHADER_NAME "+P.shaderName,l].filter(yr).join(`
`),u.length>0&&(u+=`
`),j=["#define SHADER_TYPE "+P.shaderType,"#define SHADER_NAME "+P.shaderName,l].filter(yr).join(`
`),j.length>0&&(j+=`
`)):(u=[Us(P),"#define SHADER_TYPE "+P.shaderType,"#define SHADER_NAME "+P.shaderName,l,P.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",P.batching?"#define USE_BATCHING":"",P.batchingColor?"#define USE_BATCHING_COLOR":"",P.instancing?"#define USE_INSTANCING":"",P.instancingColor?"#define USE_INSTANCING_COLOR":"",P.instancingMorph?"#define USE_INSTANCING_MORPH":"",P.useFog&&P.fog?"#define USE_FOG":"",P.useFog&&P.fogExp2?"#define FOG_EXP2":"",P.map?"#define USE_MAP":"",P.envMap?"#define USE_ENVMAP":"",P.envMap?"#define "+b:"",P.lightMap?"#define USE_LIGHTMAP":"",P.aoMap?"#define USE_AOMAP":"",P.bumpMap?"#define USE_BUMPMAP":"",P.normalMap?"#define USE_NORMALMAP":"",P.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",P.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",P.displacementMap?"#define USE_DISPLACEMENTMAP":"",P.emissiveMap?"#define USE_EMISSIVEMAP":"",P.anisotropy?"#define USE_ANISOTROPY":"",P.anisotropyMap?"#define USE_ANISOTROPYMAP":"",P.clearcoatMap?"#define USE_CLEARCOATMAP":"",P.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",P.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",P.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",P.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",P.specularMap?"#define USE_SPECULARMAP":"",P.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",P.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",P.roughnessMap?"#define USE_ROUGHNESSMAP":"",P.metalnessMap?"#define USE_METALNESSMAP":"",P.alphaMap?"#define USE_ALPHAMAP":"",P.alphaHash?"#define USE_ALPHAHASH":"",P.transmission?"#define USE_TRANSMISSION":"",P.transmissionMap?"#define USE_TRANSMISSIONMAP":"",P.thicknessMap?"#define USE_THICKNESSMAP":"",P.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",P.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",P.mapUv?"#define MAP_UV "+P.mapUv:"",P.alphaMapUv?"#define ALPHAMAP_UV "+P.alphaMapUv:"",P.lightMapUv?"#define LIGHTMAP_UV "+P.lightMapUv:"",P.aoMapUv?"#define AOMAP_UV "+P.aoMapUv:"",P.emissiveMapUv?"#define EMISSIVEMAP_UV "+P.emissiveMapUv:"",P.bumpMapUv?"#define BUMPMAP_UV "+P.bumpMapUv:"",P.normalMapUv?"#define NORMALMAP_UV "+P.normalMapUv:"",P.displacementMapUv?"#define DISPLACEMENTMAP_UV "+P.displacementMapUv:"",P.metalnessMapUv?"#define METALNESSMAP_UV "+P.metalnessMapUv:"",P.roughnessMapUv?"#define ROUGHNESSMAP_UV "+P.roughnessMapUv:"",P.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+P.anisotropyMapUv:"",P.clearcoatMapUv?"#define CLEARCOATMAP_UV "+P.clearcoatMapUv:"",P.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+P.clearcoatNormalMapUv:"",P.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+P.clearcoatRoughnessMapUv:"",P.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+P.iridescenceMapUv:"",P.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+P.iridescenceThicknessMapUv:"",P.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+P.sheenColorMapUv:"",P.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+P.sheenRoughnessMapUv:"",P.specularMapUv?"#define SPECULARMAP_UV "+P.specularMapUv:"",P.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+P.specularColorMapUv:"",P.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+P.specularIntensityMapUv:"",P.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+P.transmissionMapUv:"",P.thicknessMapUv?"#define THICKNESSMAP_UV "+P.thicknessMapUv:"",P.vertexTangents&&P.flatShading===!1?"#define USE_TANGENT":"",P.vertexNormals?"#define HAS_NORMAL":"",P.vertexColors?"#define USE_COLOR":"",P.vertexAlphas?"#define USE_COLOR_ALPHA":"",P.vertexUv1s?"#define USE_UV1":"",P.vertexUv2s?"#define USE_UV2":"",P.vertexUv3s?"#define USE_UV3":"",P.pointsUvs?"#define USE_POINTS_UV":"",P.flatShading?"#define FLAT_SHADED":"",P.skinning?"#define USE_SKINNING":"",P.morphTargets?"#define USE_MORPHTARGETS":"",P.morphNormals&&P.flatShading===!1?"#define USE_MORPHNORMALS":"",P.morphColors?"#define USE_MORPHCOLORS":"",P.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+P.morphTextureStride:"",P.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+P.morphTargetsCount:"",P.doubleSided?"#define DOUBLE_SIDED":"",P.flipSided?"#define FLIP_SIDED":"",P.shadowMapEnabled?"#define USE_SHADOWMAP":"",P.shadowMapEnabled?"#define "+o:"",P.sizeAttenuation?"#define USE_SIZEATTENUATION":"",P.numLightProbes>0?"#define USE_LIGHT_PROBES":"",P.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",P.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),j=[Us(P),"#define SHADER_TYPE "+P.shaderType,"#define SHADER_NAME "+P.shaderName,l,P.useFog&&P.fog?"#define USE_FOG":"",P.useFog&&P.fogExp2?"#define FOG_EXP2":"",P.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",P.map?"#define USE_MAP":"",P.matcap?"#define USE_MATCAP":"",P.envMap?"#define USE_ENVMAP":"",P.envMap?"#define "+a:"",P.envMap?"#define "+b:"",P.envMap?"#define "+c:"",T?"#define CUBEUV_TEXEL_WIDTH "+T.texelWidth:"",T?"#define CUBEUV_TEXEL_HEIGHT "+T.texelHeight:"",T?"#define CUBEUV_MAX_MIP "+T.maxMip+".0":"",P.lightMap?"#define USE_LIGHTMAP":"",P.aoMap?"#define USE_AOMAP":"",P.bumpMap?"#define USE_BUMPMAP":"",P.normalMap?"#define USE_NORMALMAP":"",P.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",P.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",P.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",P.emissiveMap?"#define USE_EMISSIVEMAP":"",P.anisotropy?"#define USE_ANISOTROPY":"",P.anisotropyMap?"#define USE_ANISOTROPYMAP":"",P.clearcoat?"#define USE_CLEARCOAT":"",P.clearcoatMap?"#define USE_CLEARCOATMAP":"",P.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",P.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",P.dispersion?"#define USE_DISPERSION":"",P.retroreflection?"#define USE_RETROREFLECTION":"",P.iridescence?"#define USE_IRIDESCENCE":"",P.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",P.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",P.specularMap?"#define USE_SPECULARMAP":"",P.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",P.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",P.roughnessMap?"#define USE_ROUGHNESSMAP":"",P.metalnessMap?"#define USE_METALNESSMAP":"",P.alphaMap?"#define USE_ALPHAMAP":"",P.alphaTest?"#define USE_ALPHATEST":"",P.alphaHash?"#define USE_ALPHAHASH":"",P.sheen?"#define USE_SHEEN":"",P.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",P.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",P.transmission?"#define USE_TRANSMISSION":"",P.transmissionMap?"#define USE_TRANSMISSIONMAP":"",P.thicknessMap?"#define USE_THICKNESSMAP":"",P.vertexTangents&&P.flatShading===!1?"#define USE_TANGENT":"",P.vertexColors||P.instancingColor?"#define USE_COLOR":"",P.vertexAlphas||P.batchingColor?"#define USE_COLOR_ALPHA":"",P.vertexUv1s?"#define USE_UV1":"",P.vertexUv2s?"#define USE_UV2":"",P.vertexUv3s?"#define USE_UV3":"",P.pointsUvs?"#define USE_POINTS_UV":"",P.gradientMap?"#define USE_GRADIENTMAP":"",P.flatShading?"#define FLAT_SHADED":"",P.doubleSided?"#define DOUBLE_SIDED":"",P.flipSided?"#define FLIP_SIDED":"",P.shadowMapEnabled?"#define USE_SHADOWMAP":"",P.shadowMapEnabled?"#define "+o:"",P.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",P.numLightProbes>0?"#define USE_LIGHT_PROBES":"",P.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",P.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",P.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",P.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",P.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",P.toneMapping!==ee?"#define TONE_MAPPING":"",P.toneMapping!==ee?Uv.tonemapping_pars_fragment:"",P.toneMapping!==ee?_z("toneMapping",P.toneMapping):"",P.dithering?"#define DITHERING":"",P.opaque?"#define OPAQUE":"",Uv.colorspace_pars_fragment,Zz("linearToOutputTexel",P.outputColorSpace),$z(),P.useDepthPacking?"#define DEPTH_PACKING "+P.depthPacking:"",`
`].filter(yr).join(`
`)),n=W9(n),n=Es(n,P),n=Ms(n,P),s=W9(s),s=Es(s,P),s=Ms(s,P),n=Cs(n),s=Cs(s),P.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,u=[z,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,j=["#define varying in",P.glslVersion===g9?"":"layout(location = 0) out highp vec4 pc_fragColor;",P.glslVersion===g9?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+j);let x=f+u+n,g=f+j+s,m=Ss(r,r.VERTEX_SHADER,x),w=Ss(r,r.FRAGMENT_SHADER,g);r.attachShader(p,m),r.attachShader(p,w),P.index0AttributeName!==void 0?r.bindAttribLocation(p,0,P.index0AttributeName):P.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function A(U){if(t.debug.checkShaderErrors){let Y=r.getProgramInfoLog(p)||"",K=r.getShaderInfoLog(m)||"",C=r.getShaderInfoLog(w)||"",W=Y.trim(),H=K.trim(),J=C.trim(),ev=!0,F=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(ev=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,p,m,w);else{let $=ks(r,m,"vertex"),Pv=ks(r,w,"fragment");xv("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+W+`
`+$+`
`+Pv)}else W!==""?Sv("WebGLProgram: Program Info Log:",W):(H===""||J==="")&&(F=!1);F&&(U.diagnostics={runnable:ev,programLog:W,vertexShader:{log:H,prefix:u},fragmentShader:{log:J,prefix:j}})}r.deleteShader(m),r.deleteShader(w),h=new qt(r,p),d=e6(r,p)}let h;this.getUniforms=function(){return h===void 0&&A(this),h};let d;this.getAttributes=function(){return d===void 0&&A(this),d};let M=P.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(p,Vz)),M},this.destroy=function(){e.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=P.shaderType,this.name=P.shaderName,this.id=Nz++,this.cacheKey=v,this.usedTimes=1,this.program=p,this.vertexShader=m,this.fragmentShader=w,this}var l6=0,R9=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(v,P,e){let r=this._getShaderCacheForMaterial(v);return r.has(P)===!1&&(r.add(P),P.usedTimes++),r.has(e)===!1&&(r.add(e),e.usedTimes++),this}remove(v){let P=this.materialCache.get(v);for(let e of P)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(v),this}getVertexShaderStage(v){return this._getShaderStage(v.vertexShader)}getFragmentShaderStage(v){return this._getShaderStage(v.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(v){let P=this.materialCache,e=P.get(v);return e===void 0&&(e=new Set,P.set(v,e)),e}_getShaderStage(v){let P=this.shaderCache,e=P.get(v);return e===void 0&&(e=new K9(v),P.set(v,e)),e}},K9=class{constructor(v){this.id=l6++,this.code=v,this.usedTimes=0}};function h6(t){return t===Fe||t===lr||t===hr}function g6(t,v,P,e,r,i){let n=new _t,s=new R9,o=new Set,a=[],b=new Map,c=e.logarithmicDepthBuffer,T=e.precision,z={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function l(h){return o.add(h),h===0?"uv":`uv${h}`}function p(h,d,M,U,Y,K){let C=U.fog,W=Y.geometry,H=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?U.environment:null,J=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,ev=v.get(h.envMap||H,J),F=ev&&ev.mapping===br?ev.image.height:null,$=z[h.type];h.precision!==null&&(T=e.getMaxPrecision(h.precision),T!==h.precision&&Sv("WebGLProgram.getParameters:",h.precision,"not supported, using",T,"instead."));let Pv=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fv=Pv!==void 0?Pv.length:0,wv=0;W.morphAttributes.position!==void 0&&(wv=1),W.morphAttributes.normal!==void 0&&(wv=2),W.morphAttributes.color!==void 0&&(wv=3);let $v,Kv,Vv,V;if($){let PP=Le[$];$v=PP.vertexShader,Kv=PP.fragmentShader}else{$v=h.vertexShader,Kv=h.fragmentShader;let PP=s.getVertexShaderStage(h),Nv=s.getFragmentShaderStage(h);s.update(h,PP,Nv),Vv=PP.id,V=Nv.id}let _=t.getRenderTarget(),Lv=t.state.buffers.depth.getReversed(),Ev=Y.isInstancedMesh===!0,cv=Y.isBatchedMesh===!0,Iv=!!h.map,jP=!!h.matcap,Qv=!!ev,Fv=!!h.aoMap,vP=!!h.lightMap,Yv=!!h.bumpMap&&h.wireframe===!1,iP=!!h.normalMap,uP=!!h.displacementMap,UP=!!h.emissiveMap,nP=!!h.metalnessMap,zP=!!h.roughnessMap,E=h.anisotropy>0,pP=h.clearcoat>0,Zv=h.dispersion>0,y=h.retroreflectivity>0,D=h.iridescence>0,I=h.sheen>0,O=h.transmission>0,B=E&&!!h.anisotropyMap,tv=pP&&!!h.clearcoatMap,rv=pP&&!!h.clearcoatNormalMap,N=pP&&!!h.clearcoatRoughnessMap,X=D&&!!h.iridescenceMap,iv=D&&!!h.iridescenceThicknessMap,pv=I&&!!h.sheenColorMap,av=I&&!!h.sheenRoughnessMap,nv=!!h.specularMap,yv=!!h.specularColorMap,Av=!!h.specularIntensityMap,Mv=O&&!!h.transmissionMap,k=O&&!!h.thicknessMap,sv=!!h.gradientMap,Z=!!h.alphaMap,ov=h.alphaTest>0,jv=!!h.alphaHash,vv=!!h.extensions,dv=ee;h.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(dv=t.toneMapping);let gv={shaderID:$,shaderType:h.type,shaderName:h.name,vertexShader:$v,fragmentShader:Kv,defines:h.defines,customVertexShaderID:Vv,customFragmentShaderID:V,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:T,batching:cv,batchingColor:cv&&Y._colorsTexture!==null,instancing:Ev,instancingColor:Ev&&Y.instanceColor!==null,instancingMorph:Ev&&Y.morphTexture!==null,outputColorSpace:_===null?t.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Ov.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Iv,matcap:jP,envMap:Qv,envMapMode:Qv&&ev.mapping,envMapCubeUVHeight:F,aoMap:Fv,lightMap:vP,bumpMap:Yv,normalMap:iP,displacementMap:uP,emissiveMap:UP,normalMapObjectSpace:iP&&h.normalMapType===Ps,normalMapTangentSpace:iP&&h.normalMapType===h9,packedNormalMap:iP&&h.normalMapType===h9&&h6(h.normalMap.format),metalnessMap:nP,roughnessMap:zP,anisotropy:E,anisotropyMap:B,clearcoat:pP,clearcoatMap:tv,clearcoatNormalMap:rv,clearcoatRoughnessMap:N,dispersion:Zv,retroreflection:y,iridescence:D,iridescenceMap:X,iridescenceThicknessMap:iv,sheen:I,sheenColorMap:pv,sheenRoughnessMap:av,specularMap:nv,specularColorMap:yv,specularIntensityMap:Av,transmission:O,transmissionMap:Mv,thicknessMap:k,gradientMap:sv,opaque:h.transparent===!1&&h.blending===Mt&&h.alphaToCoverage===!1,alphaMap:Z,alphaTest:ov,alphaHash:jv,combine:h.combine,mapUv:Iv&&l(h.map.channel),aoMapUv:Fv&&l(h.aoMap.channel),lightMapUv:vP&&l(h.lightMap.channel),bumpMapUv:Yv&&l(h.bumpMap.channel),normalMapUv:iP&&l(h.normalMap.channel),displacementMapUv:uP&&l(h.displacementMap.channel),emissiveMapUv:UP&&l(h.emissiveMap.channel),metalnessMapUv:nP&&l(h.metalnessMap.channel),roughnessMapUv:zP&&l(h.roughnessMap.channel),anisotropyMapUv:B&&l(h.anisotropyMap.channel),clearcoatMapUv:tv&&l(h.clearcoatMap.channel),clearcoatNormalMapUv:rv&&l(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&l(h.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&l(h.iridescenceMap.channel),iridescenceThicknessMapUv:iv&&l(h.iridescenceThicknessMap.channel),sheenColorMapUv:pv&&l(h.sheenColorMap.channel),sheenRoughnessMapUv:av&&l(h.sheenRoughnessMap.channel),specularMapUv:nv&&l(h.specularMap.channel),specularColorMapUv:yv&&l(h.specularColorMap.channel),specularIntensityMapUv:Av&&l(h.specularIntensityMap.channel),transmissionMapUv:Mv&&l(h.transmissionMap.channel),thicknessMapUv:k&&l(h.thicknessMap.channel),alphaMapUv:Z&&l(h.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(iP||E),vertexNormals:!!W.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!W.attributes.uv&&(Iv||Z),fog:!!C,useFog:h.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||W.attributes.normal===void 0&&iP===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Lv,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:fv,morphTextureStride:wv,numSunLights:d.sun.length,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numSunLightShadows:d.sunShadowMap.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbes:d.numLightProbes,numLightProbeGrids:K.length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:h.dithering,shadowMapEnabled:t.shadowMap.enabled&&M.length>0,shadowMapType:t.shadowMap.type,toneMapping:dv,decodeVideoTexture:Iv&&h.map.isVideoTexture===!0&&Ov.getTransfer(h.map.colorSpace)===Hv,decodeVideoTextureEmissive:UP&&h.emissiveMap.isVideoTexture===!0&&Ov.getTransfer(h.emissiveMap.colorSpace)===Hv,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===JP,flipSided:h.side===CP,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:vv&&h.extensions.clipCullDistance===!0&&P.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vv&&h.extensions.multiDraw===!0||cv)&&P.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:P.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return gv.vertexUv1s=o.has(1),gv.vertexUv2s=o.has(2),gv.vertexUv3s=o.has(3),o.clear(),gv}function u(h){let d=[];if(h.shaderID?d.push(h.shaderID):(d.push(h.customVertexShaderID),d.push(h.customFragmentShaderID)),h.defines!==void 0)for(let M in h.defines)d.push(M),d.push(h.defines[M]);return h.isRawShaderMaterial===!1&&(j(d,h),f(d,h),d.push(t.outputColorSpace)),d.push(h.customProgramCacheKey),d.join()}function j(h,d){h.push(d.precision),h.push(d.outputColorSpace),h.push(d.envMapMode),h.push(d.envMapCubeUVHeight),h.push(d.mapUv),h.push(d.alphaMapUv),h.push(d.lightMapUv),h.push(d.aoMapUv),h.push(d.bumpMapUv),h.push(d.normalMapUv),h.push(d.displacementMapUv),h.push(d.emissiveMapUv),h.push(d.metalnessMapUv),h.push(d.roughnessMapUv),h.push(d.anisotropyMapUv),h.push(d.clearcoatMapUv),h.push(d.clearcoatNormalMapUv),h.push(d.clearcoatRoughnessMapUv),h.push(d.iridescenceMapUv),h.push(d.iridescenceThicknessMapUv),h.push(d.sheenColorMapUv),h.push(d.sheenRoughnessMapUv),h.push(d.specularMapUv),h.push(d.specularColorMapUv),h.push(d.specularIntensityMapUv),h.push(d.transmissionMapUv),h.push(d.thicknessMapUv),h.push(d.combine),h.push(d.fogExp2),h.push(d.sizeAttenuation),h.push(d.morphTargetsCount),h.push(d.morphAttributeCount),h.push(d.numSunLights),h.push(d.numDirLights),h.push(d.numPointLights),h.push(d.numSpotLights),h.push(d.numSpotLightMaps),h.push(d.numHemiLights),h.push(d.numRectAreaLights),h.push(d.numSunLightShadows),h.push(d.numDirLightShadows),h.push(d.numPointLightShadows),h.push(d.numSpotLightShadows),h.push(d.numSpotLightShadowsWithMaps),h.push(d.numLightProbes),h.push(d.shadowMapType),h.push(d.toneMapping),h.push(d.numClippingPlanes),h.push(d.numClipIntersection),h.push(d.depthPacking)}function f(h,d){n.disableAll(),d.instancing&&n.enable(0),d.instancingColor&&n.enable(1),d.instancingMorph&&n.enable(2),d.matcap&&n.enable(3),d.envMap&&n.enable(4),d.normalMapObjectSpace&&n.enable(5),d.normalMapTangentSpace&&n.enable(6),d.clearcoat&&n.enable(7),d.iridescence&&n.enable(8),d.alphaTest&&n.enable(9),d.vertexColors&&n.enable(10),d.vertexAlphas&&n.enable(11),d.vertexUv1s&&n.enable(12),d.vertexUv2s&&n.enable(13),d.vertexUv3s&&n.enable(14),d.vertexTangents&&n.enable(15),d.anisotropy&&n.enable(16),d.alphaHash&&n.enable(17),d.batching&&n.enable(18),d.dispersion&&n.enable(19),d.retroreflection&&n.enable(24),d.batchingColor&&n.enable(20),d.gradientMap&&n.enable(21),d.packedNormalMap&&n.enable(22),d.vertexNormals&&n.enable(23),h.push(n.mask),n.disableAll(),d.fog&&n.enable(0),d.useFog&&n.enable(1),d.flatShading&&n.enable(2),d.logarithmicDepthBuffer&&n.enable(3),d.reversedDepthBuffer&&n.enable(4),d.skinning&&n.enable(5),d.morphTargets&&n.enable(6),d.morphNormals&&n.enable(7),d.morphColors&&n.enable(8),d.premultipliedAlpha&&n.enable(9),d.shadowMapEnabled&&n.enable(10),d.doubleSided&&n.enable(11),d.flipSided&&n.enable(12),d.useDepthPacking&&n.enable(13),d.dithering&&n.enable(14),d.transmission&&n.enable(15),d.sheen&&n.enable(16),d.opaque&&n.enable(17),d.pointsUvs&&n.enable(18),d.decodeVideoTexture&&n.enable(19),d.decodeVideoTextureEmissive&&n.enable(20),d.alphaToCoverage&&n.enable(21),d.numLightProbeGrids>0&&n.enable(22),d.hasPositionAttribute&&n.enable(23),h.push(n.mask)}function x(h){let d=z[h.type],M;if(d){let U=Le[d];M=cs.clone(U.uniforms)}else M=h.uniforms;return M}function g(h,d){let M=b.get(d);return M!==void 0?++M.usedTimes:(M=new L6(t,d,h,r),a.push(M),b.set(d,M)),M}function m(h){if(--h.usedTimes===0){let d=a.indexOf(h);a[d]=a[a.length-1],a.pop(),b.delete(h.cacheKey),h.destroy()}}function w(h){s.remove(h)}function A(){s.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:x,acquireProgram:g,releaseProgram:m,releaseShaderCache:w,programs:a,dispose:A}}function m6(){let t=new WeakMap;function v(n){return t.has(n)}function P(n){let s=t.get(n);return s===void 0&&(s={},t.set(n,s)),s}function e(n){t.delete(n)}function r(n,s,o){t.get(n)[s]=o}function i(){t=new WeakMap}return{has:v,get:P,remove:e,update:r,dispose:i}}function p6(t,v){return t.groupOrder!==v.groupOrder?t.groupOrder-v.groupOrder:t.renderOrder!==v.renderOrder?t.renderOrder-v.renderOrder:t.material.id!==v.material.id?t.material.id-v.material.id:t.materialVariant!==v.materialVariant?t.materialVariant-v.materialVariant:t.z!==v.z?t.z-v.z:t.id-v.id}function Is(t,v){return t.groupOrder!==v.groupOrder?t.groupOrder-v.groupOrder:t.renderOrder!==v.renderOrder?t.renderOrder-v.renderOrder:t.z!==v.z?v.z-t.z:t.id-v.id}function Qs(){let t=[],v=0,P=[],e=[],r=[];function i(){v=0,P.length=0,e.length=0,r.length=0}function n(T){let z=0;return T.isInstancedMesh&&(z+=2),T.isSkinnedMesh&&(z+=1),z}function s(T,z,l,p,u,j){let f=t[v];return f===void 0?(f={id:T.id,object:T,geometry:z,material:l,materialVariant:n(T),groupOrder:p,renderOrder:T.renderOrder,z:u,group:j},t[v]=f):(f.id=T.id,f.object=T,f.geometry=z,f.material=l,f.materialVariant=n(T),f.groupOrder=p,f.renderOrder=T.renderOrder,f.z=u,f.group=j),v++,f}function o(T,z,l,p,u,j,f){f.reversedDepth===!0&&(u=-u);let x=s(T,z,l,p,u,j);l.transmission>0?e.push(x):l.transparent===!0?r.push(x):P.push(x)}function a(T,z,l,p,u,j){let f=s(T,z,l,p,u,j);l.transmission>0?e.unshift(f):l.transparent===!0?r.unshift(f):P.unshift(f)}function b(T,z){P.length>1&&P.sort(T||p6),e.length>1&&e.sort(z||Is),r.length>1&&r.sort(z||Is)}function c(){for(let T=v,z=t.length;T<z;T++){let l=t[T];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:P,transmissive:e,transparent:r,init:i,push:o,unshift:a,finish:c,sort:b}}function y6(){let t=new WeakMap;function v(e,r){let i=t.get(e),n;return i===void 0?(n=new Qs,t.set(e,[n])):r>=i.length?(n=new Qs,i.push(n)):n=i[r],n}function P(){t=new WeakMap}return{get:v,dispose:P}}function w6(){let t={};return{get:function(v){if(t[v.id]!==void 0)return t[v.id];let P;switch(v.type){case"SunLight":case"DirectionalLight":P={direction:new G,color:new Rv};break;case"SpotLight":P={position:new G,direction:new G,color:new Rv,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":P={position:new G,color:new Rv,distance:0,decay:0};break;case"HemisphereLight":P={direction:new G,skyColor:new Rv,groundColor:new Rv};break;case"RectAreaLight":P={color:new Rv,position:new G,halfWidth:new G,halfHeight:new G};break}return t[v.id]=P,P}}}function d6(){let t={};return{get:function(v){if(t[v.id]!==void 0)return t[v.id];let P;switch(v.type){case"SunLight":case"DirectionalLight":P={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wv};break;case"SpotLight":P={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wv};break;case"PointLight":P={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wv,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[v.id]=P,P}}}var f6=0;function A6(t,v){return(v.castShadow?2:0)-(t.castShadow?2:0)+(v.map?1:0)-(t.map?1:0)}function S6(t){let v=new w6,P=d6(),e={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)e.probe.push(new G);let r=new G,i=new aP,n=new aP;function s(a){let b=0,c=0,T=0;for(let Y=0;Y<9;Y++)e.probe[Y].set(0,0,0);let z=0,l=0,p=0,u=0,j=0,f=0,x=0,g=0,m=0,w=0,A=0,h=0,d=0,M=0;a.sort(A6);for(let Y=0,K=a.length;Y<K;Y++){let C=a[Y],W=C.color,H=C.intensity,J=C.distance,ev=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Fe?ev=C.shadow.map.texture:ev=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)b+=W.r*H,c+=W.g*H,T+=W.b*H;else if(C.isLightProbe){for(let F=0;F<9;F++)e.probe[F].addScaledVector(C.sh.coefficients[F],H);M++}else if(C.isSunLight){let F=v.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,Pv=P.get(C);Pv.shadowIntensity=$.intensity,Pv.shadowBias=$.bias,Pv.shadowNormalBias=$.normalBias,Pv.shadowRadius=$.radius,Pv.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),e.sunShadow[l]=Pv,e.sunShadowMap[l]=ev;let fv=$.getViewportCount();for(let wv=0;wv<fv;wv++)e.sunShadowMatrix[p+wv]=$.getMatrix(wv),e.sunShadowCascade[p+wv]=$._cascadeData[wv];p+=fv,l++}e.sun[z]=F,z++}else if(C.isDirectionalLight){let F=v.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,Pv=P.get(C);Pv.shadowIntensity=$.intensity,Pv.shadowBias=$.bias,Pv.shadowNormalBias=$.normalBias,Pv.shadowRadius=$.radius,Pv.shadowMapSize=$.mapSize,e.directionalShadow[u]=Pv,e.directionalShadowMap[u]=ev,e.directionalShadowMatrix[u]=C.shadow.matrix,m++}e.directional[u]=F,u++}else if(C.isSpotLight){let F=v.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(W).multiplyScalar(H),F.distance=J,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,e.spot[f]=F;let $=C.shadow;if(C.map&&(e.spotLightMap[h]=C.map,h++,$.updateMatrices(C),C.castShadow&&d++),e.spotLightMatrix[f]=$.matrix,C.castShadow){let Pv=P.get(C);Pv.shadowIntensity=$.intensity,Pv.shadowBias=$.bias,Pv.shadowNormalBias=$.normalBias,Pv.shadowRadius=$.radius,Pv.shadowMapSize=$.mapSize,e.spotShadow[f]=Pv,e.spotShadowMap[f]=ev,A++}f++}else if(C.isRectAreaLight){let F=v.get(C);F.color.copy(W).multiplyScalar(H),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),e.rectArea[x]=F,x++}else if(C.isPointLight){let F=v.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let $=C.shadow,Pv=P.get(C);Pv.shadowIntensity=$.intensity,Pv.shadowBias=$.bias,Pv.shadowNormalBias=$.normalBias,Pv.shadowRadius=$.radius,Pv.shadowMapSize=$.mapSize,Pv.shadowCameraNear=$.camera.near,Pv.shadowCameraFar=$.camera.far,e.pointShadow[j]=Pv,e.pointShadowMap[j]=ev,e.pointShadowMatrix[j]=C.shadow.matrix,w++}e.point[j]=F,j++}else if(C.isHemisphereLight){let F=v.get(C);F.skyColor.copy(C.color).multiplyScalar(H),F.groundColor.copy(C.groundColor).multiplyScalar(H),e.hemi[g]=F,g++}}x>0&&(t.has("OES_texture_float_linear")===!0?(e.rectAreaLTC1=zv.LTC_FLOAT_1,e.rectAreaLTC2=zv.LTC_FLOAT_2):(e.rectAreaLTC1=zv.LTC_HALF_1,e.rectAreaLTC2=zv.LTC_HALF_2)),e.ambient[0]=b,e.ambient[1]=c,e.ambient[2]=T;let U=e.hash;(U.sunLength!==z||U.directionalLength!==u||U.pointLength!==j||U.spotLength!==f||U.rectAreaLength!==x||U.hemiLength!==g||U.numSunShadows!==l||U.numDirectionalShadows!==m||U.numPointShadows!==w||U.numSpotShadows!==A||U.numSpotMaps!==h||U.numLightProbes!==M)&&(e.sun.length=z,e.directional.length=u,e.spot.length=f,e.rectArea.length=x,e.point.length=j,e.hemi.length=g,e.sunShadow.length=l,e.sunShadowMap.length=l,e.sunShadowMatrix.length=p,e.sunShadowCascade.length=p,e.directionalShadow.length=m,e.directionalShadowMap.length=m,e.directionalShadowMatrix.length=m,e.pointShadow.length=w,e.pointShadowMap.length=w,e.pointShadowMatrix.length=w,e.spotShadow.length=A,e.spotShadowMap.length=A,e.spotLightMatrix.length=A+h-d,e.spotLightMap.length=h,e.numSpotLightShadowsWithMaps=d,e.numLightProbes=M,U.sunLength=z,U.directionalLength=u,U.pointLength=j,U.spotLength=f,U.rectAreaLength=x,U.hemiLength=g,U.numSunShadows=l,U.numDirectionalShadows=m,U.numPointShadows=w,U.numSpotShadows=A,U.numSpotMaps=h,U.numLightProbes=M,e.version=f6++)}function o(a,b){let c=0,T=0,z=0,l=0,p=0,u=0,j=b.matrixWorldInverse;for(let f=0,x=a.length;f<x;f++){let g=a[f];if(g.isSunLight){let m=e.sun[c];m.direction.setFromMatrixPosition(g.matrixWorld),m.direction.transformDirection(j),c++}else if(g.isDirectionalLight){let m=e.directional[T];m.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(j),T++}else if(g.isSpotLight){let m=e.spot[l];m.position.setFromMatrixPosition(g.matrixWorld),m.position.applyMatrix4(j),m.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(j),l++}else if(g.isRectAreaLight){let m=e.rectArea[p];m.position.setFromMatrixPosition(g.matrixWorld),m.position.applyMatrix4(j),n.identity(),i.copy(g.matrixWorld),i.premultiply(j),n.extractRotation(i),m.halfWidth.set(g.width*.5,0,0),m.halfHeight.set(0,g.height*.5,0),m.halfWidth.applyMatrix4(n),m.halfHeight.applyMatrix4(n),p++}else if(g.isPointLight){let m=e.point[z];m.position.setFromMatrixPosition(g.matrixWorld),m.position.applyMatrix4(j),z++}else if(g.isHemisphereLight){let m=e.hemi[u];m.direction.setFromMatrixPosition(g.matrixWorld),m.direction.transformDirection(j),u++}}}return{setup:s,setupView:o,state:e}}function qs(t){let v=new S6(t),P=[],e=[],r=[];function i(T){c.camera=T,P.length=0,e.length=0,r.length=0}function n(T){P.push(T)}function s(T){e.push(T)}function o(T){r.push(T)}function a(){v.setup(P)}function b(T){v.setupView(P,T)}let c={lightsArray:P,shadowsArray:e,lightProbeGridArray:r,camera:null,lights:v,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:c,setupLights:a,setupLightsView:b,pushLight:n,pushShadow:s,pushLightProbeGrid:o}}function x6(t){let v=new WeakMap;function P(r,i=0){let n=v.get(r),s;return n===void 0?(s=new qs(t),v.set(r,[s])):i>=n.length?(s=new qs(t),n.push(s)):s=n[i],s}function e(){v=new WeakMap}return{get:P,dispose:e}}var k6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E6=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,M6=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],C6=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Ys=new aP,pr=new G,Q9=new G;function U6(t,v,P){let e=new tr,r=new Wv,i=new Wv,n=new sP,s=new bi,o=new ji,a={},b=P.maxTextureSize,c={[We]:CP,[CP]:We,[JP]:JP},T=new MP({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wv},radius:{value:4}},vertexShader:k6,fragmentShader:E6}),z=T.clone();z.defines.HORIZONTAL_PASS=1;let l=new NP;l.setAttribute("position",new FP(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new qP(l,T),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let j=this.type;this.render=function(w,A,h){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;this.type===Mn&&(Sv("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let d=t.getRenderTarget(),M=t.getActiveCubeFace(),U=t.getActiveMipmapLevel(),Y=t.state;Y.setBlending(ce),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let K=j!==this.type;K&&A.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(W=>W.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,W=w.length;C<W;C++){let H=w[C],J=H.shadow;if(J===void 0){Sv("WebGLShadowMap:",H,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let ev=J.getFrameExtents();r.multiply(ev),i.copy(J.mapSize),(r.x>b||r.y>b)&&(r.x>b&&(i.x=Math.floor(b/ev.x),r.x=i.x*ev.x,J.mapSize.x=i.x),r.y>b&&(i.y=Math.floor(b/ev.y),r.y=i.y*ev.y,J.mapSize.y=i.y));let F=t.state.buffers.depth.getReversed();if(J.camera._reversedDepth=F,J.map===null||K===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Et){if(H.isPointLight){Sv("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new QP(r.x,r.y,{format:Fe,type:ie,minFilter:gP,magFilter:gP,generateMipmaps:!1}),J.map.texture.name=H.name+".shadowMap",J.map.depthTexture=new qe(r.x,r.y,re),J.map.depthTexture.name=H.name+".shadowMapDepth",J.map.depthTexture.format=be,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=lP,J.map.depthTexture.magFilter=lP}else H.isPointLight?(J.map=new L7(r.x),J.map.depthTexture=new zi(r.x,te)):(J.map=new QP(r.x,r.y),J.map.depthTexture=new qe(r.x,r.y,te)),J.map.depthTexture.name=H.name+".shadowMap",J.map.depthTexture.format=be,this.type===Tr?(J.map.depthTexture.compareFunction=F?j7:b7,J.map.depthTexture.minFilter=gP,J.map.depthTexture.magFilter=gP):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=lP,J.map.depthTexture.magFilter=lP);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==r.x||J.map.height!==r.y)&&J.map.setSize(r.x,r.y);let $=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();H.isPointLight!==!0&&J.updateMatrices(H,h);for(let Pv=0;Pv<$;Pv++){let fv=J.getCamera(Pv);if(H.isPointLight){let wv=J.camera,$v=J.matrix,Kv=H.distance||wv.far;Kv!==wv.far&&(wv.far=Kv,wv.updateProjectionMatrix()),pr.setFromMatrixPosition(H.matrixWorld),wv.position.copy(pr),Q9.copy(wv.position),Q9.add(M6[Pv]),wv.up.copy(C6[Pv]),wv.lookAt(Q9),wv.updateMatrixWorld(),$v.makeTranslation(-pr.x,-pr.y,-pr.z),Ys.multiplyMatrices(wv.projectionMatrix,wv.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Ys,wv.coordinateSystem,wv.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)t.setRenderTarget(J.map,Pv),t.clear();else{Pv===0&&(t.setRenderTarget(J.map),t.clear());let wv=J.getViewport(Pv);n.set(i.x*wv.x,i.y*wv.y,i.x*wv.z,i.y*wv.w),Y.viewport(n)}e=J.getFrustum(Pv),g(A,h,fv,H,this.type)}J.isPointLightShadow!==!0&&this.type===Et&&f(J,h),J.needsUpdate=!1}j=this.type,u.needsUpdate=!1,t.setRenderTarget(d,M,U)};function f(w,A){let h=v.update(p);T.defines.VSM_SAMPLES!==w.blurSamples&&(T.defines.VSM_SAMPLES=w.blurSamples,z.defines.VSM_SAMPLES=w.blurSamples,T.needsUpdate=!0,z.needsUpdate=!0),w.mapPass===null?w.mapPass=new QP(r.x,r.y,{format:Fe,type:ie}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),T.uniforms.shadow_pass.value=w.map.depthTexture,T.uniforms.resolution.value.set(w.map.width,w.map.height),T.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(A,null,h,T,p,null),z.uniforms.shadow_pass.value=w.mapPass.texture,z.uniforms.resolution.value.set(w.map.width,w.map.height),z.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(A,null,h,z,p,null)}function x(w,A,h,d){let M=null,U=h.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)M=U;else if(M=h.isPointLight===!0?o:s,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let Y=M.uuid,K=A.uuid,C=a[Y];C===void 0&&(C={},a[Y]=C);let W=C[K];W===void 0&&(W=M.clone(),C[K]=W,A.addEventListener("dispose",m)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,d===Et?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:c[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,h.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Y=t.properties.get(M);Y.light=h}return M}function g(w,A,h,d,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Et)&&(!w.frustumCulled||w.intersectsFrustum(e))){w.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,w.matrixWorld);let K=v.update(w),C=w.material;if(Array.isArray(C)){let W=K.groups;for(let H=0,J=W.length;H<J;H++){let ev=W[H],F=C[ev.materialIndex];if(F&&F.visible){let $=x(w,F,d,M);w.onBeforeShadow(t,w,A,h,K,$,ev),t.renderBufferDirect(h,null,K,$,w,ev),w.onAfterShadow(t,w,A,h,K,$,ev)}}}else if(C.visible){let W=x(w,C,d,M);w.onBeforeShadow(t,w,A,h,K,W,null),t.renderBufferDirect(h,null,K,W,w,null),w.onAfterShadow(t,w,A,h,K,W,null)}}let Y=w.children;for(let K=0,C=Y.length;K<C;K++)g(Y[K],A,h,d,M)}function m(w){w.target.removeEventListener("dispose",m);for(let h in a){let d=a[h],M=w.target.uuid;M in d&&(d[M].dispose(),delete d[M])}}}function I6(t,v){function P(){let k=!1,sv=new sP,Z=null,ov=new sP(0,0,0,0);return{setMask:function(jv){Z!==jv&&!k&&(t.colorMask(jv,jv,jv,jv),Z=jv)},setLocked:function(jv){k=jv},setClear:function(jv,vv,dv,gv,PP){PP===!0&&(jv*=gv,vv*=gv,dv*=gv),sv.set(jv,vv,dv,gv),ov.equals(sv)===!1&&(t.clearColor(jv,vv,dv,gv),ov.copy(sv))},reset:function(){k=!1,Z=null,ov.set(-1,0,0,0)}}}function e(){let k=!1,sv=!1,Z=null,ov=null,jv=null;return{setReversed:function(vv){if(sv!==vv){let dv=v.get("EXT_clip_control");vv?dv.clipControlEXT(dv.LOWER_LEFT_EXT,dv.ZERO_TO_ONE_EXT):dv.clipControlEXT(dv.LOWER_LEFT_EXT,dv.NEGATIVE_ONE_TO_ONE_EXT),sv=vv;let gv=jv;jv=null,this.setClear(gv)}},getReversed:function(){return sv},setTest:function(vv){vv?_(t.DEPTH_TEST):Lv(t.DEPTH_TEST)},setMask:function(vv){Z!==vv&&!k&&(t.depthMask(vv),Z=vv)},setFunc:function(vv){if(sv&&(vv=js[vv]),ov!==vv){switch(vv){case Jr:t.depthFunc(t.NEVER);break;case Hr:t.depthFunc(t.ALWAYS);break;case Zr:t.depthFunc(t.LESS);break;case dt:t.depthFunc(t.LEQUAL);break;case Xr:t.depthFunc(t.EQUAL);break;case _r:t.depthFunc(t.GEQUAL);break;case $r:t.depthFunc(t.GREATER);break;case vi:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ov=vv}},setLocked:function(vv){k=vv},setClear:function(vv){jv!==vv&&(jv=vv,sv&&(vv=1-vv),t.clearDepth(vv))},reset:function(){k=!1,Z=null,ov=null,jv=null,sv=!1}}}function r(){let k=!1,sv=null,Z=null,ov=null,jv=null,vv=null,dv=null,gv=null,PP=null;return{setTest:function(Nv){k||(Nv?_(t.STENCIL_TEST):Lv(t.STENCIL_TEST))},setMask:function(Nv){sv!==Nv&&!k&&(t.stencilMask(Nv),sv=Nv)},setFunc:function(Nv,ZP,oe){(Z!==Nv||ov!==ZP||jv!==oe)&&(t.stencilFunc(Nv,ZP,oe),Z=Nv,ov=ZP,jv=oe)},setOp:function(Nv,ZP,oe){(vv!==Nv||dv!==ZP||gv!==oe)&&(t.stencilOp(Nv,ZP,oe),vv=Nv,dv=ZP,gv=oe)},setLocked:function(Nv){k=Nv},setClear:function(Nv){PP!==Nv&&(t.clearStencil(Nv),PP=Nv)},reset:function(){k=!1,sv=null,Z=null,ov=null,jv=null,vv=null,dv=null,gv=null,PP=null}}}let i=new P,n=new e,s=new r,o=new WeakMap,a=new WeakMap,b={},c={},T={},z=new WeakMap,l=[],p=null,u=!1,j=null,f=null,x=null,g=null,m=null,w=null,A=null,h=new Rv(0,0,0),d=0,M=!1,U=null,Y=null,K=null,C=null,W=null,H=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ev=0,F=t.getParameter(t.VERSION);F.indexOf("WebGL")!==-1?(ev=parseFloat(/^WebGL (\d)/.exec(F)[1]),J=ev>=1):F.indexOf("OpenGL ES")!==-1&&(ev=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),J=ev>=2);let $=null,Pv={},fv=t.getParameter(t.SCISSOR_BOX),wv=t.getParameter(t.VIEWPORT),$v=new sP().fromArray(fv),Kv=new sP().fromArray(wv);function Vv(k,sv,Z,ov){let jv=new Uint8Array(4),vv=t.createTexture();t.bindTexture(k,vv),t.texParameteri(k,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(k,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let dv=0;dv<Z;dv++)k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY?t.texImage3D(sv,0,t.RGBA,1,1,ov,0,t.RGBA,t.UNSIGNED_BYTE,jv):t.texImage2D(sv+dv,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,jv);return vv}let V={};V[t.TEXTURE_2D]=Vv(t.TEXTURE_2D,t.TEXTURE_2D,1),V[t.TEXTURE_CUBE_MAP]=Vv(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[t.TEXTURE_2D_ARRAY]=Vv(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),V[t.TEXTURE_3D]=Vv(t.TEXTURE_3D,t.TEXTURE_3D,1,1),i.setClear(0,0,0,1),n.setClear(1),s.setClear(0),_(t.DEPTH_TEST),n.setFunc(dt),Yv(!1),iP(X7),_(t.CULL_FACE),Fv(ce);function _(k){b[k]!==!0&&(t.enable(k),b[k]=!0)}function Lv(k){b[k]!==!1&&(t.disable(k),b[k]=!1)}function Ev(k,sv){return T[k]!==sv?(t.bindFramebuffer(k,sv),T[k]=sv,k===t.DRAW_FRAMEBUFFER&&(T[t.FRAMEBUFFER]=sv),k===t.FRAMEBUFFER&&(T[t.DRAW_FRAMEBUFFER]=sv),!0):!1}function cv(k,sv){let Z=l,ov=!1;if(k){Z=z.get(sv),Z===void 0&&(Z=[],z.set(sv,Z));let jv=k.textures;if(Z.length!==jv.length||Z[0]!==t.COLOR_ATTACHMENT0){for(let vv=0,dv=jv.length;vv<dv;vv++)Z[vv]=t.COLOR_ATTACHMENT0+vv;Z.length=jv.length,ov=!0}}else Z[0]!==t.BACK&&(Z[0]=t.BACK,ov=!0);ov&&t.drawBuffers(Z)}function Iv(k){return p!==k?(t.useProgram(k),p=k,!0):!1}let jP={[et]:t.FUNC_ADD,[Un]:t.FUNC_SUBTRACT,[In]:t.FUNC_REVERSE_SUBTRACT};jP[Qn]=t.MIN,jP[qn]=t.MAX;let Qv={[Yn]:t.ZERO,[On]:t.ONE,[Gn]:t.SRC_COLOR,[P9]:t.SRC_ALPHA,[Vn]:t.SRC_ALPHA_SATURATE,[Bn]:t.DST_COLOR,[Rn]:t.DST_ALPHA,[Wn]:t.ONE_MINUS_SRC_COLOR,[e9]:t.ONE_MINUS_SRC_ALPHA,[Fn]:t.ONE_MINUS_DST_COLOR,[Kn]:t.ONE_MINUS_DST_ALPHA,[Nn]:t.CONSTANT_COLOR,[Jn]:t.ONE_MINUS_CONSTANT_COLOR,[Hn]:t.CONSTANT_ALPHA,[Zn]:t.ONE_MINUS_CONSTANT_ALPHA};function Fv(k,sv,Z,ov,jv,vv,dv,gv,PP,Nv){if(k===ce){u===!0&&(Lv(t.BLEND),u=!1);return}if(u===!1&&(_(t.BLEND),u=!0),k!==Cn){if(k!==j||Nv!==M){if((f!==et||m!==et)&&(t.blendEquation(t.FUNC_ADD),f=et,m=et),Nv)switch(k){case Mt:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case _7:t.blendFunc(t.ONE,t.ONE);break;case $7:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case v9:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:xv("WebGLState: Invalid blending: ",k);break}else switch(k){case Mt:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case _7:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case $7:xv("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case v9:xv("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xv("WebGLState: Invalid blending: ",k);break}x=null,g=null,w=null,A=null,h.set(0,0,0),d=0,j=k,M=Nv}return}jv=jv||sv,vv=vv||Z,dv=dv||ov,(sv!==f||jv!==m)&&(t.blendEquationSeparate(jP[sv],jP[jv]),f=sv,m=jv),(Z!==x||ov!==g||vv!==w||dv!==A)&&(t.blendFuncSeparate(Qv[Z],Qv[ov],Qv[vv],Qv[dv]),x=Z,g=ov,w=vv,A=dv),(gv.equals(h)===!1||PP!==d)&&(t.blendColor(gv.r,gv.g,gv.b,PP),h.copy(gv),d=PP),j=k,M=!1}function vP(k,sv){k.side===JP?Lv(t.CULL_FACE):_(t.CULL_FACE);let Z=k.side===CP;sv&&(Z=!Z),Yv(Z),k.blending===Mt&&k.transparent===!1?Fv(ce):Fv(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),n.setFunc(k.depthFunc),n.setTest(k.depthTest),n.setMask(k.depthWrite),i.setMask(k.colorWrite);let ov=k.stencilWrite;s.setTest(ov),ov&&(s.setMask(k.stencilWriteMask),s.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),s.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),UP(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?_(t.SAMPLE_ALPHA_TO_COVERAGE):Lv(t.SAMPLE_ALPHA_TO_COVERAGE)}function Yv(k){U!==k&&(k?t.frontFace(t.CW):t.frontFace(t.CCW),U=k)}function iP(k){k!==kn?(_(t.CULL_FACE),k!==Y&&(k===X7?t.cullFace(t.BACK):k===En?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Lv(t.CULL_FACE),Y=k}function uP(k){k!==K&&(J&&t.lineWidth(k),K=k)}function UP(k,sv,Z){k?(_(t.POLYGON_OFFSET_FILL),(C!==sv||W!==Z)&&(C=sv,W=Z,n.getReversed()&&(sv=-sv),t.polygonOffset(sv,Z))):Lv(t.POLYGON_OFFSET_FILL)}function nP(k){k?_(t.SCISSOR_TEST):Lv(t.SCISSOR_TEST)}function zP(k){k===void 0&&(k=t.TEXTURE0+H-1),$!==k&&(t.activeTexture(k),$=k)}function E(k,sv,Z){Z===void 0&&($===null?Z=t.TEXTURE0+H-1:Z=$);let ov=Pv[Z];ov===void 0&&(ov={type:void 0,texture:void 0},Pv[Z]=ov),(ov.type!==k||ov.texture!==sv)&&($!==Z&&(t.activeTexture(Z),$=Z),t.bindTexture(k,sv||V[k]),ov.type=k,ov.texture=sv)}function pP(){let k=Pv[$];k!==void 0&&k.type!==void 0&&(t.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Zv(){try{t.compressedTexImage2D(...arguments)}catch(k){xv("WebGLState:",k)}}function y(){try{t.compressedTexImage3D(...arguments)}catch(k){xv("WebGLState:",k)}}function D(){try{t.texSubImage2D(...arguments)}catch(k){xv("WebGLState:",k)}}function I(){try{t.texSubImage3D(...arguments)}catch(k){xv("WebGLState:",k)}}function O(){try{t.compressedTexSubImage2D(...arguments)}catch(k){xv("WebGLState:",k)}}function B(){try{t.compressedTexSubImage3D(...arguments)}catch(k){xv("WebGLState:",k)}}function tv(){try{t.texStorage2D(...arguments)}catch(k){xv("WebGLState:",k)}}function rv(){try{t.texStorage3D(...arguments)}catch(k){xv("WebGLState:",k)}}function N(){try{t.texImage2D(...arguments)}catch(k){xv("WebGLState:",k)}}function X(){try{t.texImage3D(...arguments)}catch(k){xv("WebGLState:",k)}}function iv(k){return c[k]!==void 0?c[k]:t.getParameter(k)}function pv(k,sv){c[k]!==sv&&(t.pixelStorei(k,sv),c[k]=sv)}function av(k){$v.equals(k)===!1&&(t.scissor(k.x,k.y,k.z,k.w),$v.copy(k))}function nv(k){Kv.equals(k)===!1&&(t.viewport(k.x,k.y,k.z,k.w),Kv.copy(k))}function yv(k,sv){let Z=a.get(sv);Z===void 0&&(Z=new WeakMap,a.set(sv,Z));let ov=Z.get(k);ov===void 0&&(ov=t.getUniformBlockIndex(sv,k.name),Z.set(k,ov))}function Av(k,sv){let ov=a.get(sv).get(k);o.get(sv)!==ov&&(t.uniformBlockBinding(sv,ov,k.__bindingPointIndex),o.set(sv,ov))}function Mv(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),n.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),b={},c={},$=null,Pv={},T={},z=new WeakMap,l=[],p=null,u=!1,j=null,f=null,x=null,g=null,m=null,w=null,A=null,h=new Rv(0,0,0),d=0,M=!1,U=null,Y=null,K=null,C=null,W=null,$v.set(0,0,t.canvas.width,t.canvas.height),Kv.set(0,0,t.canvas.width,t.canvas.height),i.reset(),n.reset(),s.reset()}return{buffers:{color:i,depth:n,stencil:s},enable:_,disable:Lv,bindFramebuffer:Ev,drawBuffers:cv,useProgram:Iv,setBlending:Fv,setMaterial:vP,setFlipSided:Yv,setCullFace:iP,setLineWidth:uP,setPolygonOffset:UP,setScissorTest:nP,activeTexture:zP,bindTexture:E,unbindTexture:pP,compressedTexImage2D:Zv,compressedTexImage3D:y,texImage2D:N,texImage3D:X,pixelStorei:pv,getParameter:iv,updateUBOMapping:yv,uniformBlockBinding:Av,texStorage2D:tv,texStorage3D:rv,texSubImage2D:D,texSubImage3D:I,compressedTexSubImage2D:O,compressedTexSubImage3D:B,scissor:av,viewport:nv,reset:Mv}}function Q6(t,v,P,e,r,i,n){let s=v.has("WEBGL_multisampled_render_to_texture")?v.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Wv,b=new WeakMap,c=new Set,T,z=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(y,D){return l?new OffscreenCanvas(y,D):Zt("canvas")}function u(y,D,I){let O=1,B=Zv(y);if((B.width>I||B.height>I)&&(O=I/Math.max(B.width,B.height)),O<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let tv=Math.floor(O*B.width),rv=Math.floor(O*B.height);T===void 0&&(T=p(tv,rv));let N=D?p(tv,rv):T;return N.width=tv,N.height=rv,N.getContext("2d").drawImage(y,0,0,tv,rv),Sv("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+tv+"x"+rv+")."),N}else return"data"in y&&Sv("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),y;return y}function j(y){return y.generateMipmaps}function f(y){t.generateMipmap(y)}function x(y){return y.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?t.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function g(y,D,I,O,B,tv=!1){if(y!==null){if(t[y]!==void 0)return t[y];Sv("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let rv;O&&(rv=v.get("EXT_texture_norm16"),rv||Sv("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=D;if(D===t.RED&&(I===t.FLOAT&&(N=t.R32F),I===t.HALF_FLOAT&&(N=t.R16F),I===t.UNSIGNED_BYTE&&(N=t.R8),I===t.UNSIGNED_SHORT&&rv&&(N=rv.R16_EXT),I===t.SHORT&&rv&&(N=rv.R16_SNORM_EXT)),D===t.RED_INTEGER&&(I===t.UNSIGNED_BYTE&&(N=t.R8UI),I===t.UNSIGNED_SHORT&&(N=t.R16UI),I===t.UNSIGNED_INT&&(N=t.R32UI),I===t.BYTE&&(N=t.R8I),I===t.SHORT&&(N=t.R16I),I===t.INT&&(N=t.R32I)),D===t.RG&&(I===t.FLOAT&&(N=t.RG32F),I===t.HALF_FLOAT&&(N=t.RG16F),I===t.UNSIGNED_BYTE&&(N=t.RG8),I===t.UNSIGNED_SHORT&&rv&&(N=rv.RG16_EXT),I===t.SHORT&&rv&&(N=rv.RG16_SNORM_EXT)),D===t.RG_INTEGER&&(I===t.UNSIGNED_BYTE&&(N=t.RG8UI),I===t.UNSIGNED_SHORT&&(N=t.RG16UI),I===t.UNSIGNED_INT&&(N=t.RG32UI),I===t.BYTE&&(N=t.RG8I),I===t.SHORT&&(N=t.RG16I),I===t.INT&&(N=t.RG32I)),D===t.RGB_INTEGER&&(I===t.UNSIGNED_BYTE&&(N=t.RGB8UI),I===t.UNSIGNED_SHORT&&(N=t.RGB16UI),I===t.UNSIGNED_INT&&(N=t.RGB32UI),I===t.BYTE&&(N=t.RGB8I),I===t.SHORT&&(N=t.RGB16I),I===t.INT&&(N=t.RGB32I)),D===t.RGBA_INTEGER&&(I===t.UNSIGNED_BYTE&&(N=t.RGBA8UI),I===t.UNSIGNED_SHORT&&(N=t.RGBA16UI),I===t.UNSIGNED_INT&&(N=t.RGBA32UI),I===t.BYTE&&(N=t.RGBA8I),I===t.SHORT&&(N=t.RGBA16I),I===t.INT&&(N=t.RGBA32I)),D===t.RGB&&(I===t.UNSIGNED_SHORT&&rv&&(N=rv.RGB16_EXT),I===t.SHORT&&rv&&(N=rv.RGB16_SNORM_EXT),I===t.UNSIGNED_INT_5_9_9_9_REV&&(N=t.RGB9_E5),I===t.UNSIGNED_INT_10F_11F_11F_REV&&(N=t.R11F_G11F_B10F)),D===t.RGBA){let X=tv?Jt:Ov.getTransfer(B);I===t.FLOAT&&(N=t.RGBA32F),I===t.HALF_FLOAT&&(N=t.RGBA16F),I===t.UNSIGNED_BYTE&&(N=X===Hv?t.SRGB8_ALPHA8:t.RGBA8),I===t.UNSIGNED_SHORT&&rv&&(N=rv.RGBA16_EXT),I===t.SHORT&&rv&&(N=rv.RGBA16_SNORM_EXT),I===t.UNSIGNED_SHORT_4_4_4_4&&(N=t.RGBA4),I===t.UNSIGNED_SHORT_5_5_5_1&&(N=t.RGB5_A1)}return(N===t.R16F||N===t.R32F||N===t.RG16F||N===t.RG32F||N===t.RGBA16F||N===t.RGBA32F)&&v.get("EXT_color_buffer_float"),N}function m(y,D){let I;return y?D===null||D===te||D===Ut?I=t.DEPTH24_STENCIL8:D===re?I=t.DEPTH32F_STENCIL8:D===Ct&&(I=t.DEPTH24_STENCIL8,Sv("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===te||D===Ut?I=t.DEPTH_COMPONENT24:D===re?I=t.DEPTH_COMPONENT32F:D===Ct&&(I=t.DEPTH_COMPONENT16),I}function w(y,D){return j(y)===!0||y.isFramebufferTexture&&y.minFilter!==lP&&y.minFilter!==gP?Math.log2(Math.max(D.width,D.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?D.mipmaps.length:1}function A(y){let D=y.target;D.removeEventListener("dispose",A),d(D),D.isVideoTexture&&b.delete(D),D.isHTMLTexture&&c.delete(D)}function h(y){let D=y.target;D.removeEventListener("dispose",h),U(D)}function d(y){let D=e.get(y);if(D.__webglInit===void 0)return;let I=y.source,O=z.get(I);if(O){let B=O[D.__cacheKey];B.usedTimes--,B.usedTimes===0&&M(y),Object.keys(O).length===0&&z.delete(I)}e.remove(y)}function M(y){let D=e.get(y);t.deleteTexture(D.__webglTexture);let I=y.source,O=z.get(I);delete O[D.__cacheKey],n.memory.textures--}function U(y){let D=e.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),e.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(D.__webglFramebuffer[O]))for(let B=0;B<D.__webglFramebuffer[O].length;B++)t.deleteFramebuffer(D.__webglFramebuffer[O][B]);else t.deleteFramebuffer(D.__webglFramebuffer[O]);D.__webglDepthbuffer&&t.deleteRenderbuffer(D.__webglDepthbuffer[O])}else{if(Array.isArray(D.__webglFramebuffer))for(let O=0;O<D.__webglFramebuffer.length;O++)t.deleteFramebuffer(D.__webglFramebuffer[O]);else t.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&t.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&t.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let O=0;O<D.__webglColorRenderbuffer.length;O++)D.__webglColorRenderbuffer[O]&&t.deleteRenderbuffer(D.__webglColorRenderbuffer[O]);D.__webglDepthRenderbuffer&&t.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let I=y.textures;for(let O=0,B=I.length;O<B;O++){let tv=e.get(I[O]);tv.__webglTexture&&(t.deleteTexture(tv.__webglTexture),n.memory.textures--),e.remove(I[O])}e.remove(y)}let Y=0;function K(){Y=0}function C(){return Y}function W(y){Y=y}function H(){let y=Y;return y>=r.maxTextures&&Sv("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,y}function J(y){let D=[];return D.push(y.wrapS),D.push(y.wrapT),D.push(y.wrapR||0),D.push(y.magFilter),D.push(y.minFilter),D.push(y.anisotropy),D.push(y.internalFormat),D.push(y.format),D.push(y.type),D.push(y.generateMipmaps),D.push(y.premultiplyAlpha),D.push(y.flipY),D.push(y.unpackAlignment),D.push(y.colorSpace),D.join()}function ev(y,D){let I=e.get(y);if(y.isVideoTexture&&E(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&I.__version!==y.version){let O=y.image;if(O===null)Sv("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)Sv("WebGLRenderer: Texture marked for update but image is incomplete");else{Lv(I,y,D);return}}else y.isExternalTexture&&(I.__webglTexture=y.sourceTexture?y.sourceTexture:null);P.bindTexture(t.TEXTURE_2D,I.__webglTexture,t.TEXTURE0+D)}function F(y,D){let I=e.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&I.__version!==y.version){Lv(I,y,D);return}else y.isExternalTexture&&(I.__webglTexture=y.sourceTexture?y.sourceTexture:null);P.bindTexture(t.TEXTURE_2D_ARRAY,I.__webglTexture,t.TEXTURE0+D)}function $(y,D){let I=e.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&I.__version!==y.version){Lv(I,y,D);return}P.bindTexture(t.TEXTURE_3D,I.__webglTexture,t.TEXTURE0+D)}function Pv(y,D){let I=e.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&I.__version!==y.version){Ev(I,y,D);return}P.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+D)}let fv={[Pi]:t.REPEAT,[Te]:t.CLAMP_TO_EDGE,[ei]:t.MIRRORED_REPEAT},wv={[lP]:t.NEAREST,[$n]:t.NEAREST_MIPMAP_NEAREST,[jr]:t.NEAREST_MIPMAP_LINEAR,[gP]:t.LINEAR,[xi]:t.LINEAR_MIPMAP_NEAREST,[Ke]:t.LINEAR_MIPMAP_LINEAR},$v={[ts]:t.NEVER,[os]:t.ALWAYS,[rs]:t.LESS,[b7]:t.LEQUAL,[is]:t.EQUAL,[j7]:t.GEQUAL,[ns]:t.GREATER,[ss]:t.NOTEQUAL};function Kv(y,D){if(D.type===re&&v.has("OES_texture_float_linear")===!1&&(D.magFilter===gP||D.magFilter===xi||D.magFilter===jr||D.magFilter===Ke||D.minFilter===gP||D.minFilter===xi||D.minFilter===jr||D.minFilter===Ke)&&Sv("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(y,t.TEXTURE_WRAP_S,fv[D.wrapS]),t.texParameteri(y,t.TEXTURE_WRAP_T,fv[D.wrapT]),(y===t.TEXTURE_3D||y===t.TEXTURE_2D_ARRAY)&&t.texParameteri(y,t.TEXTURE_WRAP_R,fv[D.wrapR]),t.texParameteri(y,t.TEXTURE_MAG_FILTER,wv[D.magFilter]),t.texParameteri(y,t.TEXTURE_MIN_FILTER,wv[D.minFilter]),D.compareFunction&&(t.texParameteri(y,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(y,t.TEXTURE_COMPARE_FUNC,$v[D.compareFunction])),v.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===lP||D.minFilter!==jr&&D.minFilter!==Ke||D.type===re&&v.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||e.get(D).__currentAnisotropy){let I=v.get("EXT_texture_filter_anisotropic");t.texParameterf(y,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),e.get(D).__currentAnisotropy=D.anisotropy}}}function Vv(y,D){let I=!1;y.__webglInit===void 0&&(y.__webglInit=!0,D.addEventListener("dispose",A));let O=D.source,B=z.get(O);B===void 0&&(B={},z.set(O,B));let tv=J(D);if(tv!==y.__cacheKey){B[tv]===void 0&&(B[tv]={texture:t.createTexture(),usedTimes:0},n.memory.textures++,I=!0),B[tv].usedTimes++;let rv=B[y.__cacheKey];rv!==void 0&&(B[y.__cacheKey].usedTimes--,rv.usedTimes===0&&M(D)),y.__cacheKey=tv,y.__webglTexture=B[tv].texture}return I}function V(y,D,I){return Math.floor(Math.floor(y/I)/D)}function _(y,D,I,O){let tv=y.updateRanges;if(tv.length===0)P.texSubImage2D(t.TEXTURE_2D,0,0,0,D.width,D.height,I,O,D.data);else{tv.sort((pv,av)=>pv.start-av.start);let rv=0;for(let pv=1;pv<tv.length;pv++){let av=tv[rv],nv=tv[pv],yv=av.start+av.count,Av=V(nv.start,D.width,4),Mv=V(av.start,D.width,4);nv.start<=yv+1&&Av===Mv&&V(nv.start+nv.count-1,D.width,4)===Av?av.count=Math.max(av.count,nv.start+nv.count-av.start):(++rv,tv[rv]=nv)}tv.length=rv+1;let N=P.getParameter(t.UNPACK_ROW_LENGTH),X=P.getParameter(t.UNPACK_SKIP_PIXELS),iv=P.getParameter(t.UNPACK_SKIP_ROWS);P.pixelStorei(t.UNPACK_ROW_LENGTH,D.width);for(let pv=0,av=tv.length;pv<av;pv++){let nv=tv[pv],yv=Math.floor(nv.start/4),Av=Math.ceil(nv.count/4),Mv=yv%D.width,k=Math.floor(yv/D.width),sv=Av,Z=1;P.pixelStorei(t.UNPACK_SKIP_PIXELS,Mv),P.pixelStorei(t.UNPACK_SKIP_ROWS,k),P.texSubImage2D(t.TEXTURE_2D,0,Mv,k,sv,Z,I,O,D.data)}y.clearUpdateRanges(),P.pixelStorei(t.UNPACK_ROW_LENGTH,N),P.pixelStorei(t.UNPACK_SKIP_PIXELS,X),P.pixelStorei(t.UNPACK_SKIP_ROWS,iv)}}function Lv(y,D,I){let O=t.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(O=t.TEXTURE_2D_ARRAY),D.isData3DTexture&&(O=t.TEXTURE_3D);let B=Vv(y,D),tv=D.source;P.bindTexture(O,y.__webglTexture,t.TEXTURE0+I);let rv=e.get(tv);if(tv.version!==rv.__version||B===!0){if(P.activeTexture(t.TEXTURE0+I),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let Z=Ov.getPrimaries(Ov.workingColorSpace),ov=D.colorSpace===de?null:Ov.getPrimaries(D.colorSpace),jv=D.colorSpace===de||Z===ov?t.NONE:t.BROWSER_DEFAULT_WEBGL;P.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,D.flipY),P.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),P.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,jv)}P.pixelStorei(t.UNPACK_ALIGNMENT,D.unpackAlignment);let X=u(D.image,!1,r.maxTextureSize);X=pP(D,X);let iv=i.convert(D.format,D.colorSpace),pv=i.convert(D.type),av=g(D.internalFormat,iv,pv,D.normalized,D.colorSpace,D.isVideoTexture);Kv(O,D);let nv,yv=D.mipmaps,Av=D.isVideoTexture!==!0,Mv=rv.__version===void 0||B===!0,k=tv.dataReady,sv=w(D,X);if(D.isDepthTexture)av=m(D.format===Be,D.type),Mv&&(Av?P.texStorage2D(t.TEXTURE_2D,1,av,X.width,X.height):P.texImage2D(t.TEXTURE_2D,0,av,X.width,X.height,0,iv,pv,null));else if(D.isDataTexture)if(yv.length>0){Av&&Mv&&P.texStorage2D(t.TEXTURE_2D,sv,av,yv[0].width,yv[0].height);for(let Z=0,ov=yv.length;Z<ov;Z++)nv=yv[Z],Av?k&&P.texSubImage2D(t.TEXTURE_2D,Z,0,0,nv.width,nv.height,iv,pv,nv.data):P.texImage2D(t.TEXTURE_2D,Z,av,nv.width,nv.height,0,iv,pv,nv.data);D.generateMipmaps=!1}else Av?(Mv&&P.texStorage2D(t.TEXTURE_2D,sv,av,X.width,X.height),k&&_(D,X,iv,pv)):P.texImage2D(t.TEXTURE_2D,0,av,X.width,X.height,0,iv,pv,X.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Av&&Mv&&P.texStorage3D(t.TEXTURE_2D_ARRAY,sv,av,yv[0].width,yv[0].height,X.depth);for(let Z=0,ov=yv.length;Z<ov;Z++)if(nv=yv[Z],D.format!==HP)if(iv!==null)if(Av){if(k)if(D.layerUpdates.size>0){let jv=d9(nv.width,nv.height,D.format,D.type);for(let vv of D.layerUpdates){let dv=nv.data.subarray(vv*jv/nv.data.BYTES_PER_ELEMENT,(vv+1)*jv/nv.data.BYTES_PER_ELEMENT);P.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,vv,nv.width,nv.height,1,iv,dv)}}else P.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,nv.width,nv.height,X.depth,iv,nv.data)}else P.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Z,av,nv.width,nv.height,X.depth,0,nv.data,0,0);else Sv("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Av?k&&P.texSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,nv.width,nv.height,X.depth,iv,pv,nv.data):P.texImage3D(t.TEXTURE_2D_ARRAY,Z,av,nv.width,nv.height,X.depth,0,iv,pv,nv.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{Av&&Mv&&P.texStorage2D(t.TEXTURE_2D,sv,av,yv[0].width,yv[0].height);for(let Z=0,ov=yv.length;Z<ov;Z++)nv=yv[Z],D.format!==HP?iv!==null?Av?k&&P.compressedTexSubImage2D(t.TEXTURE_2D,Z,0,0,nv.width,nv.height,iv,nv.data):P.compressedTexImage2D(t.TEXTURE_2D,Z,av,nv.width,nv.height,0,nv.data):Sv("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Av?k&&P.texSubImage2D(t.TEXTURE_2D,Z,0,0,nv.width,nv.height,iv,pv,nv.data):P.texImage2D(t.TEXTURE_2D,Z,av,nv.width,nv.height,0,iv,pv,nv.data)}else if(D.isDataArrayTexture)if(Av){if(Mv&&P.texStorage3D(t.TEXTURE_2D_ARRAY,sv,av,X.width,X.height,X.depth),k)if(D.layerUpdates.size>0){let Z=d9(X.width,X.height,D.format,D.type);for(let ov of D.layerUpdates){let jv=X.data.subarray(ov*Z/X.data.BYTES_PER_ELEMENT,(ov+1)*Z/X.data.BYTES_PER_ELEMENT);P.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ov,X.width,X.height,1,iv,pv,jv)}D.clearLayerUpdates()}else P.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,iv,pv,X.data)}else P.texImage3D(t.TEXTURE_2D_ARRAY,0,av,X.width,X.height,X.depth,0,iv,pv,X.data);else if(D.isData3DTexture)Av?(Mv&&P.texStorage3D(t.TEXTURE_3D,sv,av,X.width,X.height,X.depth),k&&P.texSubImage3D(t.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,iv,pv,X.data)):P.texImage3D(t.TEXTURE_3D,0,av,X.width,X.height,X.depth,0,iv,pv,X.data);else if(D.isFramebufferTexture){if(Mv)if(Av)P.texStorage2D(t.TEXTURE_2D,sv,av,X.width,X.height);else{let Z=X.width,ov=X.height;for(let jv=0;jv<sv;jv++)P.texImage2D(t.TEXTURE_2D,jv,av,Z,ov,0,iv,pv,null),Z>>=1,ov>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in t){let Z=t.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),X.parentNode!==Z){Z.appendChild(X),c.add(D),Z.onpaint=ov=>{let jv=ov.changedElements;for(let vv of c)jv.includes(vv.image)&&(vv.needsUpdate=!0)},Z.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,X);else{let jv=t.RGBA,vv=t.RGBA,dv=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,jv,vv,dv,X)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(yv.length>0){if(Av&&Mv){let Z=Zv(yv[0]);P.texStorage2D(t.TEXTURE_2D,sv,av,Z.width,Z.height)}for(let Z=0,ov=yv.length;Z<ov;Z++)nv=yv[Z],Av?k&&P.texSubImage2D(t.TEXTURE_2D,Z,0,0,iv,pv,nv):P.texImage2D(t.TEXTURE_2D,Z,av,iv,pv,nv);D.generateMipmaps=!1}else if(Av){if(Mv){let Z=Zv(X);P.texStorage2D(t.TEXTURE_2D,sv,av,Z.width,Z.height)}k&&P.texSubImage2D(t.TEXTURE_2D,0,0,0,iv,pv,X)}else P.texImage2D(t.TEXTURE_2D,0,av,iv,pv,X);j(D)&&f(O),rv.__version=tv.version,D.onUpdate&&D.onUpdate(D)}y.__version=D.version}function Ev(y,D,I){if(D.image.length!==6)return;let O=Vv(y,D),B=D.source;P.bindTexture(t.TEXTURE_CUBE_MAP,y.__webglTexture,t.TEXTURE0+I);let tv=e.get(B);if(B.version!==tv.__version||O===!0){P.activeTexture(t.TEXTURE0+I);let rv=Ov.getPrimaries(Ov.workingColorSpace),N=D.colorSpace===de?null:Ov.getPrimaries(D.colorSpace),X=D.colorSpace===de||rv===N?t.NONE:t.BROWSER_DEFAULT_WEBGL;P.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,D.flipY),P.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),P.pixelStorei(t.UNPACK_ALIGNMENT,D.unpackAlignment),P.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let iv=D.isCompressedTexture||D.image[0].isCompressedTexture,pv=D.image[0]&&D.image[0].isDataTexture,av=[];for(let vv=0;vv<6;vv++)!iv&&!pv?av[vv]=u(D.image[vv],!0,r.maxCubemapSize):av[vv]=pv?D.image[vv].image:D.image[vv],av[vv]=pP(D,av[vv]);let nv=av[0],yv=i.convert(D.format,D.colorSpace),Av=i.convert(D.type),Mv=g(D.internalFormat,yv,Av,D.normalized,D.colorSpace),k=D.isVideoTexture!==!0,sv=tv.__version===void 0||O===!0,Z=B.dataReady,ov=w(D,nv);Kv(t.TEXTURE_CUBE_MAP,D);let jv;if(iv){k&&sv&&P.texStorage2D(t.TEXTURE_CUBE_MAP,ov,Mv,nv.width,nv.height);for(let vv=0;vv<6;vv++){jv=av[vv].mipmaps;for(let dv=0;dv<jv.length;dv++){let gv=jv[dv];D.format!==HP?yv!==null?k?Z&&P.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,dv,0,0,gv.width,gv.height,yv,gv.data):P.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,dv,Mv,gv.width,gv.height,0,gv.data):Sv("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Z&&P.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,dv,0,0,gv.width,gv.height,yv,Av,gv.data):P.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,dv,Mv,gv.width,gv.height,0,yv,Av,gv.data)}}}else{if(jv=D.mipmaps,k&&sv){jv.length>0&&ov++;let vv=Zv(av[0]);P.texStorage2D(t.TEXTURE_CUBE_MAP,ov,Mv,vv.width,vv.height)}for(let vv=0;vv<6;vv++)if(pv){k?Z&&P.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,0,0,0,av[vv].width,av[vv].height,yv,Av,av[vv].data):P.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,0,Mv,av[vv].width,av[vv].height,0,yv,Av,av[vv].data);for(let dv=0;dv<jv.length;dv++){let PP=jv[dv].image[vv].image;k?Z&&P.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,dv+1,0,0,PP.width,PP.height,yv,Av,PP.data):P.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,dv+1,Mv,PP.width,PP.height,0,yv,Av,PP.data)}}else{k?Z&&P.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,0,0,0,yv,Av,av[vv]):P.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,0,Mv,yv,Av,av[vv]);for(let dv=0;dv<jv.length;dv++){let gv=jv[dv];k?Z&&P.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,dv+1,0,0,yv,Av,gv.image[vv]):P.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vv,dv+1,Mv,yv,Av,gv.image[vv])}}}j(D)&&f(t.TEXTURE_CUBE_MAP),tv.__version=B.version,D.onUpdate&&D.onUpdate(D)}y.__version=D.version}function cv(y,D,I,O,B,tv){let rv=i.convert(I.format,I.colorSpace),N=i.convert(I.type),X=g(I.internalFormat,rv,N,I.normalized,I.colorSpace),iv=e.get(D),pv=e.get(I);if(pv.__renderTarget=D,!iv.__hasExternalTextures){let av=Math.max(1,D.width>>tv),nv=Math.max(1,D.height>>tv);B===t.TEXTURE_3D||B===t.TEXTURE_2D_ARRAY?P.texImage3D(B,tv,X,av,nv,D.depth,0,rv,N,null):P.texImage2D(B,tv,X,av,nv,0,rv,N,null)}P.bindFramebuffer(t.FRAMEBUFFER,y),zP(D)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,O,B,pv.__webglTexture,0,nP(D)):(B===t.TEXTURE_2D||B>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,O,B,pv.__webglTexture,tv),P.bindFramebuffer(t.FRAMEBUFFER,null)}function Iv(y,D,I){if(t.bindRenderbuffer(t.RENDERBUFFER,y),D.depthBuffer){let O=D.depthTexture,B=O&&O.isDepthTexture?O.type:null,tv=m(D.stencilBuffer,B),rv=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;zP(D)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,nP(D),tv,D.width,D.height):I?t.renderbufferStorageMultisample(t.RENDERBUFFER,nP(D),tv,D.width,D.height):t.renderbufferStorage(t.RENDERBUFFER,tv,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,rv,t.RENDERBUFFER,y)}else{let O=D.textures;for(let B=0;B<O.length;B++){let tv=O[B],rv=i.convert(tv.format,tv.colorSpace),N=i.convert(tv.type),X=g(tv.internalFormat,rv,N,tv.normalized,tv.colorSpace);zP(D)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,nP(D),X,D.width,D.height):I?t.renderbufferStorageMultisample(t.RENDERBUFFER,nP(D),X,D.width,D.height):t.renderbufferStorage(t.RENDERBUFFER,X,D.width,D.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function jP(y,D,I){let O=D.isWebGLCubeRenderTarget===!0;if(P.bindFramebuffer(t.FRAMEBUFFER,y),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=e.get(D.depthTexture);if(B.__renderTarget=D,(!B.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),O){if(B.__webglInit===void 0&&(B.__webglInit=!0,D.depthTexture.addEventListener("dispose",A)),B.__webglTexture===void 0){B.__webglTexture=t.createTexture(),P.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture),Kv(t.TEXTURE_CUBE_MAP,D.depthTexture);let iv=i.convert(D.depthTexture.format),pv=i.convert(D.depthTexture.type),av;D.depthTexture.format===be?av=t.DEPTH_COMPONENT24:D.depthTexture.format===Be&&(av=t.DEPTH24_STENCIL8);for(let nv=0;nv<6;nv++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+nv,0,av,D.width,D.height,0,iv,pv,null)}}else ev(D.depthTexture,0);let tv=B.__webglTexture,rv=nP(D),N=O?t.TEXTURE_CUBE_MAP_POSITIVE_X+I:t.TEXTURE_2D,X=D.depthTexture.format===Be?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(D.depthTexture.format===be)zP(D)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,X,N,tv,0,rv):t.framebufferTexture2D(t.FRAMEBUFFER,X,N,tv,0);else if(D.depthTexture.format===Be)zP(D)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,X,N,tv,0,rv):t.framebufferTexture2D(t.FRAMEBUFFER,X,N,tv,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qv(y){let D=e.get(y),I=y.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==y.depthTexture){let O=y.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),O){let B=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,O.removeEventListener("dispose",B)};O.addEventListener("dispose",B),D.__depthDisposeCallback=B}D.__boundDepthTexture=O}if(y.depthTexture&&!D.__autoAllocateDepthBuffer)if(I)for(let O=0;O<6;O++)jP(D.__webglFramebuffer[O],y,O);else{let O=y.texture.mipmaps;O&&O.length>0?jP(D.__webglFramebuffer[0],y,0):jP(D.__webglFramebuffer,y,0)}else if(I){D.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(P.bindFramebuffer(t.FRAMEBUFFER,D.__webglFramebuffer[O]),D.__webglDepthbuffer[O]===void 0)D.__webglDepthbuffer[O]=t.createRenderbuffer(),Iv(D.__webglDepthbuffer[O],y,!1);else{let B=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,tv=D.__webglDepthbuffer[O];t.bindRenderbuffer(t.RENDERBUFFER,tv),t.framebufferRenderbuffer(t.FRAMEBUFFER,B,t.RENDERBUFFER,tv)}}else{let O=y.texture.mipmaps;if(O&&O.length>0?P.bindFramebuffer(t.FRAMEBUFFER,D.__webglFramebuffer[0]):P.bindFramebuffer(t.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=t.createRenderbuffer(),Iv(D.__webglDepthbuffer,y,!1);else{let B=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,tv=D.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,tv),t.framebufferRenderbuffer(t.FRAMEBUFFER,B,t.RENDERBUFFER,tv)}}P.bindFramebuffer(t.FRAMEBUFFER,null)}function Fv(y,D,I){let O=e.get(y);D!==void 0&&cv(O.__webglFramebuffer,y,y.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),I!==void 0&&Qv(y)}function vP(y){let D=y.texture,I=e.get(y),O=e.get(D);y.addEventListener("dispose",h);let B=y.textures,tv=y.isWebGLCubeRenderTarget===!0,rv=B.length>1;if(rv||(O.__webglTexture===void 0&&(O.__webglTexture=t.createTexture()),O.__version=D.version,n.memory.textures++),tv){I.__webglFramebuffer=[];for(let N=0;N<6;N++)if(D.mipmaps&&D.mipmaps.length>0){I.__webglFramebuffer[N]=[];for(let X=0;X<D.mipmaps.length;X++)I.__webglFramebuffer[N][X]=t.createFramebuffer()}else I.__webglFramebuffer[N]=t.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){I.__webglFramebuffer=[];for(let N=0;N<D.mipmaps.length;N++)I.__webglFramebuffer[N]=t.createFramebuffer()}else I.__webglFramebuffer=t.createFramebuffer();if(rv)for(let N=0,X=B.length;N<X;N++){let iv=e.get(B[N]);iv.__webglTexture===void 0&&(iv.__webglTexture=t.createTexture(),n.memory.textures++)}if(y.samples>0&&zP(y)===!1){I.__webglMultisampledFramebuffer=t.createFramebuffer(),I.__webglColorRenderbuffer=[],P.bindFramebuffer(t.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let N=0;N<B.length;N++){let X=B[N];I.__webglColorRenderbuffer[N]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,I.__webglColorRenderbuffer[N]);let iv=i.convert(X.format,X.colorSpace),pv=i.convert(X.type),av=g(X.internalFormat,iv,pv,X.normalized,X.colorSpace,y.isXRRenderTarget===!0),nv=nP(y);t.renderbufferStorageMultisample(t.RENDERBUFFER,nv,av,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.RENDERBUFFER,I.__webglColorRenderbuffer[N])}t.bindRenderbuffer(t.RENDERBUFFER,null),y.depthBuffer&&(I.__webglDepthRenderbuffer=t.createRenderbuffer(),Iv(I.__webglDepthRenderbuffer,y,!0)),P.bindFramebuffer(t.FRAMEBUFFER,null)}}if(tv){P.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture),Kv(t.TEXTURE_CUBE_MAP,D);for(let N=0;N<6;N++)if(D.mipmaps&&D.mipmaps.length>0)for(let X=0;X<D.mipmaps.length;X++)cv(I.__webglFramebuffer[N][X],y,D,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+N,X);else cv(I.__webglFramebuffer[N],y,D,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);j(D)&&f(t.TEXTURE_CUBE_MAP),P.unbindTexture()}else if(rv){for(let N=0,X=B.length;N<X;N++){let iv=B[N],pv=e.get(iv),av=t.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(av=y.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),P.bindTexture(av,pv.__webglTexture),Kv(av,iv),cv(I.__webglFramebuffer,y,iv,t.COLOR_ATTACHMENT0+N,av,0),j(iv)&&f(av)}P.unbindTexture()}else{let N=t.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(N=y.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),P.bindTexture(N,O.__webglTexture),Kv(N,D),D.mipmaps&&D.mipmaps.length>0)for(let X=0;X<D.mipmaps.length;X++)cv(I.__webglFramebuffer[X],y,D,t.COLOR_ATTACHMENT0,N,X);else cv(I.__webglFramebuffer,y,D,t.COLOR_ATTACHMENT0,N,0);j(D)&&f(N),P.unbindTexture()}y.depthBuffer&&Qv(y)}function Yv(y){let D=y.textures;for(let I=0,O=D.length;I<O;I++){let B=D[I];if(j(B)){let tv=x(y),rv=e.get(B).__webglTexture;P.bindTexture(tv,rv),f(tv),P.unbindTexture()}}}let iP=[],uP=[];function UP(y){if(y.samples>0){if(zP(y)===!1){let D=y.textures,I=y.width,O=y.height,B=t.COLOR_BUFFER_BIT,tv=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,rv=e.get(y),N=D.length>1;if(N)for(let iv=0;iv<D.length;iv++)P.bindFramebuffer(t.FRAMEBUFFER,rv.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+iv,t.RENDERBUFFER,null),P.bindFramebuffer(t.FRAMEBUFFER,rv.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+iv,t.TEXTURE_2D,null,0);P.bindFramebuffer(t.READ_FRAMEBUFFER,rv.__webglMultisampledFramebuffer);let X=y.texture.mipmaps;X&&X.length>0?P.bindFramebuffer(t.DRAW_FRAMEBUFFER,rv.__webglFramebuffer[0]):P.bindFramebuffer(t.DRAW_FRAMEBUFFER,rv.__webglFramebuffer);for(let iv=0;iv<D.length;iv++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(B|=t.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(B|=t.STENCIL_BUFFER_BIT)),N){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,rv.__webglColorRenderbuffer[iv]);let pv=e.get(D[iv]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,pv,0)}t.blitFramebuffer(0,0,I,O,0,0,I,O,B,t.NEAREST),o===!0&&(iP.length=0,uP.length=0,iP.push(t.COLOR_ATTACHMENT0+iv),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&(iP.push(tv),uP.push(tv),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,uP)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,iP))}if(P.bindFramebuffer(t.READ_FRAMEBUFFER,null),P.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),N)for(let iv=0;iv<D.length;iv++){P.bindFramebuffer(t.FRAMEBUFFER,rv.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+iv,t.RENDERBUFFER,rv.__webglColorRenderbuffer[iv]);let pv=e.get(D[iv]).__webglTexture;P.bindFramebuffer(t.FRAMEBUFFER,rv.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+iv,t.TEXTURE_2D,pv,0)}P.bindFramebuffer(t.DRAW_FRAMEBUFFER,rv.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&o){let D=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[D])}}}function nP(y){return Math.min(r.maxSamples,y.samples)}function zP(y){let D=e.get(y);return y.samples>0&&v.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function E(y){let D=n.render.frame;b.get(y)!==D&&(b.set(y,D),y.update())}function pP(y,D){let I=y.colorSpace,O=y.format,B=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||I!==Nt&&I!==de&&(Ov.getTransfer(I)===Hv?(O!==HP||B!==RP)&&Sv("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xv("WebGLTextures: Unsupported texture color space:",I)),D}function Zv(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(a.width=y.naturalWidth||y.width,a.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(a.width=y.displayWidth,a.height=y.displayHeight):(a.width=y.width,a.height=y.height),a}this.allocateTextureUnit=H,this.resetTextureUnits=K,this.getTextureUnits=C,this.setTextureUnits=W,this.setTexture2D=ev,this.setTexture2DArray=F,this.setTexture3D=$,this.setTextureCube=Pv,this.rebindTextures=Fv,this.setupRenderTarget=vP,this.updateRenderTargetMipmap=Yv,this.updateMultisampleRenderTarget=UP,this.setupDepthRenderbuffer=Qv,this.setupFrameBufferTexture=cv,this.useMultisampledRTT=zP,this.isReversedDepthBuffer=function(){return P.buffers.depth.getReversed()}}function q6(t,v){function P(e,r=de){let i,n=Ov.getTransfer(r);if(e===RP)return t.UNSIGNED_BYTE;if(e===Ei)return t.UNSIGNED_SHORT_4_4_4_4;if(e===Mi)return t.UNSIGNED_SHORT_5_5_5_1;if(e===D9)return t.UNSIGNED_INT_5_9_9_9_REV;if(e===c9)return t.UNSIGNED_INT_10F_11F_11F_REV;if(e===b9)return t.BYTE;if(e===j9)return t.SHORT;if(e===Ct)return t.UNSIGNED_SHORT;if(e===ki)return t.INT;if(e===te)return t.UNSIGNED_INT;if(e===re)return t.FLOAT;if(e===ie)return t.HALF_FLOAT;if(e===u9)return t.ALPHA;if(e===L9)return t.RGB;if(e===HP)return t.RGBA;if(e===be)return t.DEPTH_COMPONENT;if(e===Be)return t.DEPTH_STENCIL;if(e===l9)return t.RED;if(e===Ci)return t.RED_INTEGER;if(e===Fe)return t.RG;if(e===Ui)return t.RG_INTEGER;if(e===Ii)return t.RGBA_INTEGER;if(e===Dr||e===cr||e===ur||e===Lr)if(n===Hv)if(i=v.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(e===Dr)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===cr)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===ur)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Lr)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=v.get("WEBGL_compressed_texture_s3tc"),i!==null){if(e===Dr)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===cr)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===ur)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Lr)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(e===Qi||e===qi||e===Yi||e===Oi)if(i=v.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(e===Qi)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===qi)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Yi)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Oi)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(e===Gi||e===Wi||e===Ri||e===Ki||e===Bi||e===lr||e===Fi)if(i=v.get("WEBGL_compressed_texture_etc"),i!==null){if(e===Gi||e===Wi)return n===Hv?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(e===Ri)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(e===Ki)return i.COMPRESSED_R11_EAC;if(e===Bi)return i.COMPRESSED_SIGNED_R11_EAC;if(e===lr)return i.COMPRESSED_RG11_EAC;if(e===Fi)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(e===Vi||e===Ni||e===Ji||e===Hi||e===Zi||e===Xi||e===_i||e===$i||e===v7||e===P7||e===e7||e===t7||e===r7||e===i7)if(i=v.get("WEBGL_compressed_texture_astc"),i!==null){if(e===Vi)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Ni)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Ji)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Hi)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Zi)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Xi)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===_i)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===$i)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===v7)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===P7)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===e7)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===t7)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===r7)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===i7)return n===Hv?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(e===n7||e===s7||e===o7)if(i=v.get("EXT_texture_compression_bptc"),i!==null){if(e===n7)return n===Hv?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===s7)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===o7)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(e===a7||e===z7||e===hr||e===T7)if(i=v.get("EXT_texture_compression_rgtc"),i!==null){if(e===a7)return i.COMPRESSED_RED_RGTC1_EXT;if(e===z7)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===hr)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===T7)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return e===Ut?t.UNSIGNED_INT_24_8:t[e]!==void 0?t[e]:null}return{convert:P}}var Y6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O6=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,B9=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(v,P){if(this.texture===null){let e=new nr(v.texture);(v.depthNear!==P.depthNear||v.depthFar!==P.depthFar)&&(this.depthNear=v.depthNear,this.depthFar=v.depthFar),this.texture=e}}getMesh(v){if(this.texture!==null&&this.mesh===null){let P=v.cameras[0].viewport,e=new MP({vertexShader:Y6,fragmentShader:O6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:P.z},depthHeight:{value:P.w}}});this.mesh=new qP(new sr(20,20),e)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},F9=class extends je{constructor(v,P){super();let e=this,r=null,i=1,n=null,s="local-floor",o=1,a=null,b=null,c=null,T=null,z=null,l=null,p=typeof XRWebGLBinding<"u",u=new B9,j={},f=P.getContextAttributes(),x=null,g=null,m=[],w=[],A=new Wv,h=null,d=null,M=new fP;M.viewport=new sP;let U=new fP;U.viewport=new sP;let Y=[M,U],K=new di,C=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let _=m[V];return _===void 0&&(_=new St,m[V]=_),_.getTargetRaySpace()},this.getControllerGrip=function(V){let _=m[V];return _===void 0&&(_=new St,m[V]=_),_.getGripSpace()},this.getHand=function(V){let _=m[V];return _===void 0&&(_=new St,m[V]=_),_.getHandSpace()};function H(V){let _=w.indexOf(V.inputSource);if(_===-1)return;let Lv=m[_];Lv!==void 0&&(Lv.update(V.inputSource,V.frame,a||n),Lv.dispatchEvent({type:V.type,data:V.inputSource}))}function J(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",ev);for(let V=0;V<m.length;V++){let _=w[V];_!==null&&(w[V]=null,m[V].disconnect(_))}C=null,W=null,u.reset();for(let V in j)delete j[V];if(v.setRenderTarget(x),z=null,T=null,c=null,r=null,g=null,Vv.stop(),e.isPresenting=!1,v.setPixelRatio(h),v.setSize(A.width,A.height,!1),d!==null){let V=d.camera;V.fov=d.fov,V.zoom=d.zoom,V.updateProjectionMatrix(),d=null}e.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){i=V,e.isPresenting===!0&&Sv("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){s=V,e.isPresenting===!0&&Sv("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||n},this.setReferenceSpace=function(V){a=V},this.getBaseLayer=function(){return T!==null?T:z},this.getBinding=function(){return c===null&&p&&(c=new XRWebGLBinding(r,P)),c},this.getFrame=function(){return l},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(x=v.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",J),r.addEventListener("inputsourceschange",ev),f.xrCompatible!==!0&&await P.makeXRCompatible(),h=v.getPixelRatio(),v.getSize(A),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lv=null,Ev=null,cv=null;f.depth&&(cv=f.stencil?P.DEPTH24_STENCIL8:P.DEPTH_COMPONENT24,Lv=f.stencil?Be:be,Ev=f.stencil?Ut:te);let Iv={colorFormat:P.RGBA8,depthFormat:cv,scaleFactor:i};c=this.getBinding(),T=c.createProjectionLayer(Iv),r.updateRenderState({layers:[T]}),v.setPixelRatio(1),v.setSize(T.textureWidth,T.textureHeight,!1),g=new QP(T.textureWidth,T.textureHeight,{format:HP,type:RP,depthTexture:new qe(T.textureWidth,T.textureHeight,Ev,void 0,void 0,void 0,void 0,void 0,void 0,Lv),stencilBuffer:f.stencil,colorSpace:v.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:T.ignoreDepthValues===!1,resolveStencilBuffer:T.ignoreDepthValues===!1,storeMultisampledDepthBuffer:T.ignoreDepthValues===!1,storeMultisampledStencilBuffer:T.ignoreDepthValues===!1})}else{let Lv={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:i};z=new XRWebGLLayer(r,P,Lv),r.updateRenderState({baseLayer:z}),v.setPixelRatio(1),v.setSize(z.framebufferWidth,z.framebufferHeight,!1),g=new QP(z.framebufferWidth,z.framebufferHeight,{format:HP,type:RP,colorSpace:v.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:z.ignoreDepthValues===!1,resolveStencilBuffer:z.ignoreDepthValues===!1,storeMultisampledDepthBuffer:z.ignoreDepthValues===!1,storeMultisampledStencilBuffer:z.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(o),a=null,n=await r.requestReferenceSpace(s),Vv.setContext(r),Vv.start(),e.isPresenting=!0,e.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function ev(V){for(let _=0;_<V.removed.length;_++){let Lv=V.removed[_],Ev=w.indexOf(Lv);Ev>=0&&(w[Ev]=null,m[Ev].disconnect(Lv))}for(let _=0;_<V.added.length;_++){let Lv=V.added[_],Ev=w.indexOf(Lv);if(Ev===-1){for(let Iv=0;Iv<m.length;Iv++)if(Iv>=w.length){w.push(Lv),Ev=Iv;break}else if(w[Iv]===null){w[Iv]=Lv,Ev=Iv;break}if(Ev===-1)break}let cv=m[Ev];cv&&cv.connect(Lv)}}let F=new G,$=new G;function Pv(V,_,Lv){F.setFromMatrixPosition(_.matrixWorld),$.setFromMatrixPosition(Lv.matrixWorld);let Ev=F.distanceTo($),cv=_.projectionMatrix.elements,Iv=Lv.projectionMatrix.elements,jP=cv[14]/(cv[10]-1),Qv=cv[14]/(cv[10]+1),Fv=(cv[9]+1)/cv[5],vP=(cv[9]-1)/cv[5],Yv=(cv[8]-1)/cv[0],iP=(Iv[8]+1)/Iv[0],uP=jP*Yv,UP=jP*iP,nP=Ev/(-Yv+iP),zP=nP*-Yv;if(_.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(zP),V.translateZ(nP),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),cv[10]===-1)V.projectionMatrix.copy(_.projectionMatrix),V.projectionMatrixInverse.copy(_.projectionMatrixInverse);else{let E=jP+nP,pP=Qv+nP,Zv=uP-zP,y=UP+(Ev-zP),D=Fv*Qv/pP*E,I=vP*Qv/pP*E;V.projectionMatrix.makePerspective(Zv,y,D,I,E,pP),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function fv(V,_){_===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(_.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let _=V.near,Lv=V.far;u.texture!==null&&(u.depthNear>0&&(_=u.depthNear),u.depthFar>0&&(Lv=u.depthFar)),K.near=U.near=M.near=_,K.far=U.far=M.far=Lv,(C!==K.near||W!==K.far)&&(r.updateRenderState({depthNear:K.near,depthFar:K.far}),C=K.near,W=K.far),K.layers.mask=V.layers.mask|6,M.layers.mask=K.layers.mask&-5,U.layers.mask=K.layers.mask&-3;let Ev=V.parent,cv=K.cameras;fv(K,Ev);for(let Iv=0;Iv<cv.length;Iv++)fv(cv[Iv],Ev);cv.length===2?Pv(K,M,U):K.projectionMatrix.copy(M.projectionMatrix),d===null&&V.isPerspectiveCamera&&(d={camera:V,fov:V.fov,zoom:V.zoom}),wv(V,K,Ev)};function wv(V,_,Lv){Lv===null?V.matrix.copy(_.matrixWorld):(V.matrix.copy(Lv.matrixWorld),V.matrix.invert(),V.matrix.multiply(_.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(_.projectionMatrix),V.projectionMatrixInverse.copy(_.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ri*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(T===null&&z===null))return o},this.setFoveation=function(V){o=V,T!==null&&(T.fixedFoveation=V),z!==null&&z.fixedFoveation!==void 0&&(z.fixedFoveation=V)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(K)},this.getCameraTexture=function(V){return j[V]};let $v=null;function Kv(V,_){if(b=_.getViewerPose(a||n),l=_,b!==null){let Lv=b.views;z!==null&&(v.setRenderTargetFramebuffer(g,z.framebuffer),v.setRenderTarget(g));let Ev=!1;Lv.length!==K.cameras.length&&(K.cameras.length=0,Ev=!0);for(let Qv=0;Qv<Lv.length;Qv++){let Fv=Lv[Qv],vP=null;if(z!==null)vP=z.getViewport(Fv);else{let iP=c.getViewSubImage(T,Fv);vP=iP.viewport,Qv===0&&(v.setRenderTargetTextures(g,iP.colorTexture,iP.depthStencilTexture),v.setRenderTarget(g))}let Yv=Y[Qv];Yv===void 0&&(Yv=new fP,Yv.layers.enable(Qv),Yv.viewport=new sP,Y[Qv]=Yv),Yv.matrix.fromArray(Fv.transform.matrix),Yv.matrix.decompose(Yv.position,Yv.quaternion,Yv.scale),Yv.projectionMatrix.fromArray(Fv.projectionMatrix),Yv.projectionMatrixInverse.copy(Yv.projectionMatrix).invert(),Yv.viewport.set(vP.x,vP.y,vP.width,vP.height),Qv===0&&(K.matrix.copy(Yv.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Ev===!0&&K.cameras.push(Yv)}let cv=r.enabledFeatures;if(cv&&cv.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){c=e.getBinding();let Qv=c.getDepthInformation(Lv[0]);Qv&&Qv.isValid&&Qv.texture&&u.init(Qv,r.renderState)}if(cv&&cv.includes("camera-access")&&p){v.state.unbindTexture(),c=e.getBinding();for(let Qv=0;Qv<Lv.length;Qv++){let Fv=Lv[Qv].camera;if(Fv){let vP=j[Fv];vP||(vP=new nr,j[Fv]=vP);let Yv=c.getCameraImage(Fv);vP.sourceTexture=Yv}}}}for(let Lv=0;Lv<m.length;Lv++){let Ev=w[Lv],cv=m[Lv];Ev!==null&&cv!==void 0&&cv.update(Ev,_,a||n)}$v&&$v(V,_),_.detectedPlanes&&e.dispatchEvent({type:"planesdetected",data:_}),l=null}let Vv=new Os;Vv.setAnimationLoop(Kv),this.setAnimationLoop=function(V){$v=V},this.dispose=function(){}}},G6=new aP,Fs=new kv;Fs.set(-1,0,0,0,1,0,0,0,1);function W6(t,v){function P(u,j){u.matrixAutoUpdate===!0&&u.updateMatrix(),j.value.copy(u.matrix)}function e(u,j){j.color.getRGB(u.fogColor.value,p9(t)),j.isFog?(u.fogNear.value=j.near,u.fogFar.value=j.far):j.isFogExp2&&(u.fogDensity.value=j.density)}function r(u,j,f,x,g){j.isNodeMaterial?j.uniformsNeedUpdate=!1:j.isMeshBasicMaterial?i(u,j):j.isMeshLambertMaterial?(i(u,j),j.envMap&&(u.envMapIntensity.value=j.envMapIntensity)):j.isMeshToonMaterial?(i(u,j),c(u,j)):j.isMeshPhongMaterial?(i(u,j),b(u,j),j.envMap&&(u.envMapIntensity.value=j.envMapIntensity)):j.isMeshStandardMaterial?(i(u,j),T(u,j),j.isMeshPhysicalMaterial&&z(u,j,g)):j.isMeshMatcapMaterial?(i(u,j),l(u,j)):j.isMeshDepthMaterial?i(u,j):j.isMeshDistanceMaterial?(i(u,j),p(u,j)):j.isMeshNormalMaterial?i(u,j):j.isLineBasicMaterial?(n(u,j),j.isLineDashedMaterial&&s(u,j)):j.isPointsMaterial?o(u,j,f,x):j.isSpriteMaterial?a(u,j):j.isShadowMaterial?(u.color.value.copy(j.color),u.opacity.value=j.opacity):j.isShaderMaterial&&(j.uniformsNeedUpdate=!1)}function i(u,j){u.opacity.value=j.opacity,j.color&&u.diffuse.value.copy(j.color),j.emissive&&u.emissive.value.copy(j.emissive).multiplyScalar(j.emissiveIntensity),j.map&&(u.map.value=j.map,P(j.map,u.mapTransform)),j.alphaMap&&(u.alphaMap.value=j.alphaMap,P(j.alphaMap,u.alphaMapTransform)),j.bumpMap&&(u.bumpMap.value=j.bumpMap,P(j.bumpMap,u.bumpMapTransform),u.bumpScale.value=j.bumpScale,j.side===CP&&(u.bumpScale.value*=-1)),j.normalMap&&(u.normalMap.value=j.normalMap,P(j.normalMap,u.normalMapTransform),u.normalScale.value.copy(j.normalScale),j.side===CP&&u.normalScale.value.negate()),j.displacementMap&&(u.displacementMap.value=j.displacementMap,P(j.displacementMap,u.displacementMapTransform),u.displacementScale.value=j.displacementScale,u.displacementBias.value=j.displacementBias),j.emissiveMap&&(u.emissiveMap.value=j.emissiveMap,P(j.emissiveMap,u.emissiveMapTransform)),j.specularMap&&(u.specularMap.value=j.specularMap,P(j.specularMap,u.specularMapTransform)),j.alphaTest>0&&(u.alphaTest.value=j.alphaTest);let f=v.get(j),x=f.envMap,g=f.envMapRotation;x&&(u.envMap.value=x,u.envMapRotation.value.setFromMatrix4(G6.makeRotationFromEuler(g)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Fs),u.reflectivity.value=j.reflectivity,u.ior.value=j.ior,u.refractionRatio.value=j.refractionRatio),j.lightMap&&(u.lightMap.value=j.lightMap,u.lightMapIntensity.value=j.lightMapIntensity,P(j.lightMap,u.lightMapTransform)),j.aoMap&&(u.aoMap.value=j.aoMap,u.aoMapIntensity.value=j.aoMapIntensity,P(j.aoMap,u.aoMapTransform))}function n(u,j){u.diffuse.value.copy(j.color),u.opacity.value=j.opacity,j.map&&(u.map.value=j.map,P(j.map,u.mapTransform))}function s(u,j){u.dashSize.value=j.dashSize,u.totalSize.value=j.dashSize+j.gapSize,u.scale.value=j.scale}function o(u,j,f,x){u.diffuse.value.copy(j.color),u.opacity.value=j.opacity,u.size.value=j.size*f,u.scale.value=x*.5,j.map&&(u.map.value=j.map,P(j.map,u.uvTransform)),j.alphaMap&&(u.alphaMap.value=j.alphaMap,P(j.alphaMap,u.alphaMapTransform)),j.alphaTest>0&&(u.alphaTest.value=j.alphaTest)}function a(u,j){u.diffuse.value.copy(j.color),u.opacity.value=j.opacity,u.rotation.value=j.rotation,j.map&&(u.map.value=j.map,P(j.map,u.mapTransform)),j.alphaMap&&(u.alphaMap.value=j.alphaMap,P(j.alphaMap,u.alphaMapTransform)),j.alphaTest>0&&(u.alphaTest.value=j.alphaTest)}function b(u,j){u.specular.value.copy(j.specular),u.shininess.value=Math.max(j.shininess,1e-4)}function c(u,j){j.gradientMap&&(u.gradientMap.value=j.gradientMap)}function T(u,j){u.metalness.value=j.metalness,j.metalnessMap&&(u.metalnessMap.value=j.metalnessMap,P(j.metalnessMap,u.metalnessMapTransform)),u.roughness.value=j.roughness,j.roughnessMap&&(u.roughnessMap.value=j.roughnessMap,P(j.roughnessMap,u.roughnessMapTransform)),j.envMap&&(u.envMapIntensity.value=j.envMapIntensity)}function z(u,j,f){u.ior.value=j.ior,j.sheen>0&&(u.sheenColor.value.copy(j.sheenColor).multiplyScalar(j.sheen),u.sheenRoughness.value=j.sheenRoughness,j.sheenColorMap&&(u.sheenColorMap.value=j.sheenColorMap,P(j.sheenColorMap,u.sheenColorMapTransform)),j.sheenRoughnessMap&&(u.sheenRoughnessMap.value=j.sheenRoughnessMap,P(j.sheenRoughnessMap,u.sheenRoughnessMapTransform))),j.clearcoat>0&&(u.clearcoat.value=j.clearcoat,u.clearcoatRoughness.value=j.clearcoatRoughness,j.clearcoatMap&&(u.clearcoatMap.value=j.clearcoatMap,P(j.clearcoatMap,u.clearcoatMapTransform)),j.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=j.clearcoatRoughnessMap,P(j.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),j.clearcoatNormalMap&&(u.clearcoatNormalMap.value=j.clearcoatNormalMap,P(j.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(j.clearcoatNormalScale),j.side===CP&&u.clearcoatNormalScale.value.negate())),j.dispersion>0&&(u.dispersion.value=j.dispersion),j.retroreflectivity>0&&(u.retroreflectivity.value=j.retroreflectivity),j.iridescence>0&&(u.iridescence.value=j.iridescence,u.iridescenceIOR.value=j.iridescenceIOR,u.iridescenceThicknessMinimum.value=j.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=j.iridescenceThicknessRange[1],j.iridescenceMap&&(u.iridescenceMap.value=j.iridescenceMap,P(j.iridescenceMap,u.iridescenceMapTransform)),j.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=j.iridescenceThicknessMap,P(j.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),j.transmission>0&&(u.transmission.value=j.transmission,u.transmissionSamplerMap.value=f.texture,u.transmissionSamplerSize.value.set(f.width,f.height),j.transmissionMap&&(u.transmissionMap.value=j.transmissionMap,P(j.transmissionMap,u.transmissionMapTransform)),u.thickness.value=j.thickness,j.thicknessMap&&(u.thicknessMap.value=j.thicknessMap,P(j.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=j.attenuationDistance,u.attenuationColor.value.copy(j.attenuationColor)),j.anisotropy>0&&(u.anisotropyVector.value.set(j.anisotropy*Math.cos(j.anisotropyRotation),j.anisotropy*Math.sin(j.anisotropyRotation)),j.anisotropyMap&&(u.anisotropyMap.value=j.anisotropyMap,P(j.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=j.specularIntensity,u.specularColor.value.copy(j.specularColor),j.specularColorMap&&(u.specularColorMap.value=j.specularColorMap,P(j.specularColorMap,u.specularColorMapTransform)),j.specularIntensityMap&&(u.specularIntensityMap.value=j.specularIntensityMap,P(j.specularIntensityMap,u.specularIntensityMapTransform))}function l(u,j){j.matcap&&(u.matcap.value=j.matcap)}function p(u,j){let f=v.get(j).light;u.referencePosition.value.setFromMatrixPosition(f.matrixWorld),u.nearDistance.value=f.shadow.camera.near,u.farDistance.value=f.shadow.camera.far}return{refreshFogUniforms:e,refreshMaterialUniforms:r}}function R6(t,v,P,e){let r={},i={},n=[],s=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function o(g,m){let w=m.program;e.uniformBlockBinding(g,w)}function a(g,m){let w=r[g.id];w===void 0&&(u(g),w=b(g),r[g.id]=w,g.addEventListener("dispose",f));let A=m.program;e.updateUBOMapping(g,A);let h=v.render.frame;i[g.id]!==h&&(T(g),i[g.id]=h)}function b(g){let m=c();g.__bindingPointIndex=m;let w=t.createBuffer(),A=g.__size,h=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,A,h),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,m,w),w}function c(){for(let g=0;g<s;g++)if(n.indexOf(g)===-1)return n.push(g),g;return xv("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function T(g){let m=r[g.id],w=g.uniforms,A=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,m);for(let h=0,d=w.length;h<d;h++){let M=w[h];if(Array.isArray(M))for(let U=0,Y=M.length;U<Y;U++)z(M[U],h,U,A);else z(M,h,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function z(g,m,w,A){if(p(g,m,w,A)===!0){let h=g.__offset,d=g.value;if(Array.isArray(d)){let M=0;for(let U=0;U<d.length;U++){let Y=d[U],K=j(Y);l(Y,g.__data,M),typeof Y!="number"&&typeof Y!="boolean"&&!Y.isMatrix3&&!ArrayBuffer.isView(Y)&&(M+=K.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(d,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,h,g.__data)}}function l(g,m,w){typeof g=="number"||typeof g=="boolean"?m[0]=g:g.isMatrix3?(m[0]=g.elements[0],m[1]=g.elements[1],m[2]=g.elements[2],m[3]=0,m[4]=g.elements[3],m[5]=g.elements[4],m[6]=g.elements[5],m[7]=0,m[8]=g.elements[6],m[9]=g.elements[7],m[10]=g.elements[8],m[11]=0):ArrayBuffer.isView(g)?m.set(new g.constructor(g.buffer,g.byteOffset,m.length)):g.toArray(m,w)}function p(g,m,w,A){let h=g.value,d=m+"_"+w;if(A[d]===void 0)return typeof h=="number"||typeof h=="boolean"?A[d]=h:ArrayBuffer.isView(h)?A[d]=h.slice():A[d]=h.clone(),!0;{let M=A[d];if(typeof h=="number"||typeof h=="boolean"){if(M!==h)return A[d]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(M.equals(h)===!1)return M.copy(h),!0}}return!1}function u(g){let m=g.uniforms,w=0,A=16;for(let d=0,M=m.length;d<M;d++){let U=Array.isArray(m[d])?m[d]:[m[d]];for(let Y=0,K=U.length;Y<K;Y++){let C=U[Y],W=Array.isArray(C.value)?C.value:[C.value];for(let H=0,J=W.length;H<J;H++){let ev=W[H],F=j(ev),$=w%A,Pv=$%F.boundary,fv=$+Pv;w+=Pv,fv!==0&&A-fv<F.storage&&(w+=A-fv),C.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=w,w+=F.storage}}}let h=w%A;return h>0&&(w+=A-h),g.__size=w,g.__cache={},this}function j(g){let m={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(m.boundary=4,m.storage=4):g.isVector2?(m.boundary=8,m.storage=8):g.isVector3||g.isColor?(m.boundary=16,m.storage=12):g.isVector4?(m.boundary=16,m.storage=16):g.isMatrix3?(m.boundary=48,m.storage=48):g.isMatrix4?(m.boundary=64,m.storage=64):g.isTexture?Sv("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(m.boundary=16,m.storage=g.byteLength):Sv("WebGLRenderer: Unsupported uniform value type.",g),m}function f(g){let m=g.target;m.removeEventListener("dispose",f);let w=n.indexOf(m.__bindingPointIndex);n.splice(w,1),t.deleteBuffer(r[m.id]),delete r[m.id],delete i[m.id]}function x(){for(let g in r)t.deleteBuffer(r[g]);n=[],r={},i={}}return{bind:o,update:a,dispose:x}}var K6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ue=null;function B6(){return ue===null&&(ue=new ai(K6,16,16,Fe,ie),ue.name="DFG_LUT",ue.minFilter=gP,ue.magFilter=gP,ue.wrapS=Te,ue.wrapT=Te,ue.generateMipmaps=!1,ue.needsUpdate=!0),ue}var l7=class{constructor(v={}){let{canvas:P=zs(),context:e=null,depth:r=!0,stencil:i=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:a=!1,powerPreference:b="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:T=!1,outputBufferType:z=RP}=v;this.isWebGLRenderer=!0;let l;if(e!==null){if(typeof WebGLRenderingContext<"u"&&e instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=e.getContextAttributes().alpha}else l=n;let p=z,u=new Set([Ii,Ui,Ci]),j=new Set([RP,te,Ct,Ut,Ei,Mi]),f=new Uint32Array(4),x=new Int32Array(4),g=new G,m=null,w=null,A=[],h=[],d=null;this.domElement=P,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ee,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,U=!1,Y=null,K=null,C=null,W=null;this._outputColorSpace=kP;let H=0,J=0,ev=null,F=-1,$=null,Pv=new sP,fv=new sP,wv=null,$v=new Rv(0),Kv=0,Vv=P.width,V=P.height,_=1,Lv=null,Ev=null,cv=new sP(0,0,Vv,V),Iv=new sP(0,0,Vv,V),jP=!1,Qv=new tr,Fv=!1,vP=!1,Yv=new aP,iP=new G,uP=new sP,UP={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nP=!1;function zP(){return ev===null?_:1}let E=e;function pP(L,S){return P.getContext(L,S)}let Zv,y,D,I,O,B,tv,rv,N,X,iv,pv,av,nv,yv,Av,Mv,k,sv,Z,ov,jv,vv;try{let L={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:b,failIfMajorPerformanceCaveat:c};if("setAttribute"in P&&P.setAttribute("data-engine",`three.js r${"186"}`),P.addEventListener("webglcontextlost",PP,!1),P.addEventListener("webglcontextrestored",Nv,!1),P.addEventListener("webglcontextcreationerror",ZP,!1),E===null){let S="webgl2";if(E=pP(S,L),E===null)throw pP(S)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dv()}catch(L){throw P.removeEventListener("webglcontextlost",PP,!1),P.removeEventListener("webglcontextrestored",Nv,!1),P.removeEventListener("webglcontextcreationerror",ZP,!1),xv("WebGLRenderer: "+L.message),L}function dv(){Zv=new X4(E),Zv.init(),ov=new q6(E,Zv),y=new W4(E,Zv,v,ov),D=new I6(E,Zv),y.reversedDepthBuffer&&T&&D.buffers.depth.setReversed(!0),K=E.createFramebuffer(),C=E.createFramebuffer(),W=E.createFramebuffer(),I=new vz(E),O=new m6,B=new Q6(E,Zv,D,O,y,ov,I),tv=new Z4(M),rv=new ea(E),jv=new O4(E,rv),N=new _4(E,rv,I,jv),X=new ez(E,N,rv,jv,I),k=new Pz(E,y,B),yv=new R4(O),iv=new g6(M,tv,Zv,y,jv,yv),pv=new W6(M,O),av=new y6,nv=new x6(Zv),Mv=new Y4(M,tv,D,X,l,o),Av=new U6(M,X,y),vv=new R6(E,I,y,D),sv=new G4(E,Zv,I),Z=new $4(E,Zv,I),I.programs=iv.programs,M.capabilities=y,M.extensions=Zv,M.properties=O,M.renderLists=av,M.shadowMap=Av,M.state=D,M.info=I}p!==RP&&(d=new rz(p,P.width,P.height,s,r,i));let gv=new F9(M,E);this.xr=gv,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let L=Zv.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Zv.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return _},this.setPixelRatio=function(L){L!==void 0&&(_=L,this.setSize(Vv,V,!1))},this.getSize=function(L){return L.set(Vv,V)},this.setSize=function(L,S,R=!0){if(gv.isPresenting){Sv("WebGLRenderer: Can't change size while VR device is presenting.");return}Vv=L,V=S,P.width=Math.floor(L*_),P.height=Math.floor(S*_),R===!0&&(P.style.width=L+"px",P.style.height=S+"px"),d!==null&&d.setSize(P.width,P.height),this.setViewport(0,0,L,S)},this.getDrawingBufferSize=function(L){return L.set(Vv*_,V*_).floor()},this.setDrawingBufferSize=function(L,S,R){Vv=L,V=S,_=R,P.width=Math.floor(L*R),P.height=Math.floor(S*R),this.setViewport(0,0,L,S)},this.setEffects=function(L){if(p===RP){xv("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let S=0;S<L.length;S++)if(L[S].isOutputPass===!0){Sv("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}d.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Pv)},this.getViewport=function(L){return L.copy(cv)},this.setViewport=function(L,S,R,Q){L.isVector4?cv.set(L.x,L.y,L.z,L.w):cv.set(L,S,R,Q),D.viewport(Pv.copy(cv).multiplyScalar(_).round())},this.getScissor=function(L){return L.copy(Iv)},this.setScissor=function(L,S,R,Q){L.isVector4?Iv.set(L.x,L.y,L.z,L.w):Iv.set(L,S,R,Q),D.scissor(fv.copy(Iv).multiplyScalar(_).round())},this.getScissorTest=function(){return jP},this.setScissorTest=function(L){D.setScissorTest(jP=L)},this.setOpaqueSort=function(L){Lv=L},this.setTransparentSort=function(L){Ev=L},this.getClearColor=function(L){return L.copy(Mv.getClearColor())},this.setClearColor=function(){Mv.setClearColor(...arguments)},this.getClearAlpha=function(){return Mv.getClearAlpha()},this.setClearAlpha=function(){Mv.setClearAlpha(...arguments)},this.clear=function(L=!0,S=!0,R=!0){let Q=0;if(L){let q=!1;if(ev!==null){let bv=ev.texture.format;q=u.has(bv)}if(q){let bv=ev.texture.type,uv=j.has(bv),Tv=Mv.getClearColor(),lv=Mv.getClearAlpha(),mv=Tv.r,Cv=Tv.g,qv=Tv.b;uv?(f[0]=mv,f[1]=Cv,f[2]=qv,f[3]=lv,E.clearBufferuiv(E.COLOR,0,f)):(x[0]=mv,x[1]=Cv,x[2]=qv,x[3]=lv,E.clearBufferiv(E.COLOR,0,x))}else Q|=E.COLOR_BUFFER_BIT}S&&(Q|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),R&&(Q|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&E.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),Y=L},this.dispose=function(){P.removeEventListener("webglcontextlost",PP,!1),P.removeEventListener("webglcontextrestored",Nv,!1),P.removeEventListener("webglcontextcreationerror",ZP,!1),Mv.dispose(),av.dispose(),nv.dispose(),O.dispose(),tv.dispose(),X.dispose(),jv.dispose(),vv.dispose(),iv.dispose(),gv.dispose(),gv.removeEventListener("sessionstart",Pn),gv.removeEventListener("sessionend",en),He.stop()};function PP(L){L.preventDefault(),m9("WebGLRenderer: Context Lost."),U=!0}function Nv(){m9("WebGLRenderer: Context Restored."),U=!1;let L=I.autoReset,S=Av.enabled,R=Av.autoUpdate,Q=Av.needsUpdate,q=Av.type;dv(),I.autoReset=L,Av.enabled=S,Av.autoUpdate=R,Av.needsUpdate=Q,Av.type=q}function ZP(L){xv("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function oe(L){let S=L.target;S.removeEventListener("dispose",oe),bo(S)}function bo(L){jo(L),O.remove(L)}function jo(L){let S=O.get(L).programs;S!==void 0&&(S.forEach(function(R){iv.releaseProgram(R)}),L.isShaderMaterial&&iv.releaseShaderCache(L))}this.renderBufferDirect=function(L,S,R,Q,q,bv){S===null&&(S=UP);let uv=q.isMesh&&q.matrixWorld.determinantAffine()<0,Tv=uo(L,S,R,Q,q);D.setMaterial(Q,uv);let lv=R.index,mv=1;if(Q.wireframe===!0){if(lv=N.getWireframeAttribute(R),lv===void 0)return;mv=2}let Cv=R.drawRange,qv=R.attributes.position,hv=Cv.start*mv,Jv=(Cv.start+Cv.count)*mv;bv!==null&&(hv=Math.max(hv,bv.start*mv),Jv=Math.min(Jv,(bv.start+bv.count)*mv)),lv!==null?(hv=Math.max(hv,0),Jv=Math.min(Jv,lv.count)):qv!=null&&(hv=Math.max(hv,0),Jv=Math.min(Jv,qv.count));let TP=Jv-hv;if(TP<0||TP===1/0)return;jv.setup(q,Q,Tv,R,lv);let tP,_v=sv;if(lv!==null&&(tP=rv.get(lv),_v=Z,_v.setIndex(tP)),q.isMesh)Q.wireframe===!0?(D.setLineWidth(Q.wireframeLinewidth*zP()),_v.setMode(E.LINES)):_v.setMode(E.TRIANGLES);else if(q.isLine){let yP=Q.linewidth;yP===void 0&&(yP=1),D.setLineWidth(yP*zP()),q.isLineSegments?_v.setMode(E.LINES):q.isLineLoop?_v.setMode(E.LINE_LOOP):_v.setMode(E.LINE_STRIP)}else q.isPoints?_v.setMode(E.POINTS):q.isSprite&&_v.setMode(E.TRIANGLES);if(q.isBatchedMesh)if(Zv.get("WEBGL_multi_draw"))_v.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let yP=q._multiDrawStarts,Dv=q._multiDrawCounts,xP=q._multiDrawCount,Bv=lv?rv.get(lv).bytesPerElement:1,KP=O.get(Q).currentProgram.getUniforms();for(let ae=0;ae<xP;ae++)KP.setValue(E,"_gl_DrawID",ae),_v.render(yP[ae]/Bv,Dv[ae])}else if(q.isInstancedMesh)_v.renderInstances(hv,TP,q.count);else if(R.isInstancedBufferGeometry){let yP=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,Dv=Math.min(R.instanceCount,yP);_v.renderInstances(hv,TP,Dv)}else _v.render(hv,TP)};function vn(L,S,R,Q){Y!==null&&L.isNodeMaterial&&Y.setObject(Q,L),Fv===!0&&yv.setState(L,R,!1),L.transparent===!0&&L.side===JP&&L.forceSinglePass===!1?(L.side=CP,L.needsUpdate=!0,fr(L,S,Q),L.side=We,L.needsUpdate=!0,fr(L,S,Q),L.side=JP):fr(L,S,Q)}this.compile=function(L,S,R=null){R===null&&(R=L),Y!==null&&Y.renderStart(L,S,R),w=nv.get(R),w.init(S),h.push(w),R.traverseVisible(function(q){q.isLight&&q.layers.test(S.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),L!==R&&L.traverseVisible(function(q){q.isLight&&q.layers.test(S.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),Y!==null&&Y.updateLights(w.state.lightsArray),vP=this.localClippingEnabled,Fv=yv.init(this.clippingPlanes,vP),Fv===!0&&yv.setGlobalState(this.clippingPlanes,S),Y!==null&&Av.render(w.state.shadowsArray,R,S);let Q=new Set;return L.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bv=q.material;if(bv)if(Array.isArray(bv))for(let uv=0;uv<bv.length;uv++){let Tv=bv[uv];vn(Tv,R,S,q),Q.add(Tv)}else vn(bv,R,S,q),Q.add(bv)}),w=h.pop(),Y!==null&&Y.renderEnd(),Q},this.compileAsync=function(L,S,R=null){let Q=this.compile(L,S,R);return new Promise(q=>{function bv(){if(Q.forEach(function(uv){let lv=O.get(uv).currentProgram;(lv===void 0||lv.isReady())&&Q.delete(uv)}),Q.size===0){q(L);return}setTimeout(bv,10)}Zv.get("KHR_parallel_shader_compile")!==null?bv():setTimeout(bv,10)})};let m7=null;function Do(L){m7&&m7(L)}function Pn(){He.stop()}function en(){He.start()}let He=new Os;He.setAnimationLoop(Do),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(L){m7=L,gv.setAnimationLoop(L),L===null?He.stop():He.start()},gv.addEventListener("sessionstart",Pn),gv.addEventListener("sessionend",en),this.render=function(L,S){if(S!==void 0&&S.isCamera!==!0){xv("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;Y!==null&&Y.renderStart(L,S);let R=gv.enabled===!0&&gv.isPresenting===!0,Q=d!==null&&(ev===null||R)&&d.begin(M,ev);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),S.parent===null&&S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),gv.enabled===!0&&gv.isPresenting===!0&&(d===null||d.isCompositing()===!1)&&(gv.cameraAutoUpdate===!0&&gv.updateCamera(S),S=gv.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,S,ev),w=nv.get(L,h.length),w.init(S),w.state.textureUnits=B.getTextureUnits(),h.push(w),Yv.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),Qv.setFromProjectionMatrix(Yv,Pe,S.reversedDepth),vP=this.localClippingEnabled,Fv=yv.init(this.clippingPlanes,vP),m=av.get(L,A.length),m.init(),A.push(m),gv.enabled===!0&&gv.isPresenting===!0){let uv=M.xr.getDepthSensingMesh();uv!==null&&p7(uv,S,-1/0,M.sortObjects)}p7(L,S,0,M.sortObjects),m.finish(),Y!==null&&Y.updateLights(w.state.lightsArray),M.sortObjects===!0&&m.sort(Lv,Ev),nP=gv.enabled===!1||gv.isPresenting===!1||gv.hasDepthSensing()===!1,nP&&Mv.addToRenderList(m,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Fv===!0&&yv.beginShadows();let q=w.state.shadowsArray;if(Av.render(q,L,S),Fv===!0&&yv.endShadows(),(Q&&d.hasRenderPass())===!1){let uv=m.opaque,Tv=m.transmissive;if(w.setupLights(),S.isArrayCamera){let lv=S.cameras;if(Tv.length>0)for(let mv=0,Cv=lv.length;mv<Cv;mv++){let qv=lv[mv];rn(uv,Tv,L,qv)}nP&&Mv.render(L);for(let mv=0,Cv=lv.length;mv<Cv;mv++){let qv=lv[mv];tn(m,L,qv,qv.viewport)}}else Tv.length>0&&rn(uv,Tv,L,S),nP&&Mv.render(L),tn(m,L,S)}ev!==null&&J===0&&(B.updateMultisampleRenderTarget(ev),B.updateRenderTargetMipmap(ev)),Q&&d.end(M),L.isScene===!0&&L.onAfterRender(M,L,S),jv.resetDefaultState(),F=-1,$=null,h.pop(),h.length>0?(w=h[h.length-1],B.setTextureUnits(w.state.textureUnits),Fv===!0&&yv.setGlobalState(M.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?m=A[A.length-1]:m=null,Y!==null&&Y.renderEnd()};function p7(L,S,R,Q){if(L.visible===!1)return;if(L.layers.test(S.layers)){if(L.isGroup)R=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(S);else if(L.isLightProbeGrid)w.pushLightProbeGrid(L);else if(L.isLight)w.pushLight(L),L.castShadow&&w.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(Qv)){Q&&uP.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Yv);let uv=X.update(L),Tv=L.material;Tv.visible&&m.push(L,uv,Tv,R,uP.z,null,S)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(Qv))){let uv=X.update(L),Tv=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),uP.copy(L.boundingSphere.center)):(uv.boundingSphere===null&&uv.computeBoundingSphere(),uP.copy(uv.boundingSphere.center)),uP.applyMatrix4(L.matrixWorld).applyMatrix4(Yv)),Array.isArray(Tv)){let lv=uv.groups;for(let mv=0,Cv=lv.length;mv<Cv;mv++){let qv=lv[mv],hv=Tv[qv.materialIndex];hv&&hv.visible&&m.push(L,uv,hv,R,uP.z,qv,S)}}else Tv.visible&&m.push(L,uv,Tv,R,uP.z,null,S)}}let bv=L.children;for(let uv=0,Tv=bv.length;uv<Tv;uv++)p7(bv[uv],S,R,Q)}function tn(L,S,R,Q){let{opaque:q,transmissive:bv,transparent:uv}=L;w.setupLightsView(R),Fv===!0&&yv.setGlobalState(M.clippingPlanes,R),Q&&D.viewport(Pv.copy(Q)),q.length>0&&dr(q,S,R),bv.length>0&&dr(bv,S,R),uv.length>0&&dr(uv,S,R),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function rn(L,S,R,Q){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let hv=Zv.has("EXT_color_buffer_half_float")||Zv.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new QP(1,1,{generateMipmaps:!0,type:hv?ie:RP,minFilter:Ke,samples:Math.max(4,y.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ov.workingColorSpace})}let bv=w.state.transmissionRenderTarget[Q.id],uv=Q.viewport||Pv;bv.setSize(uv.z*M.transmissionResolutionScale,uv.w*M.transmissionResolutionScale);let Tv=M.getRenderTarget(),lv=M.getActiveCubeFace(),mv=M.getActiveMipmapLevel();M.setRenderTarget(bv),M.getClearColor($v),Kv=M.getClearAlpha(),Kv<1&&M.setClearColor(16777215,.5),M.clear(),nP&&Mv.render(R);let Cv=M.toneMapping;M.toneMapping=ee;let qv=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),Fv===!0&&yv.setGlobalState(M.clippingPlanes,Q),dr(L,R,Q),B.updateMultisampleRenderTarget(bv),B.updateRenderTargetMipmap(bv),Zv.has("WEBGL_multisampled_render_to_texture")===!1){let hv=!1;for(let Jv=0,TP=S.length;Jv<TP;Jv++){let tP=S[Jv],{object:_v,geometry:yP,material:Dv,group:xP}=tP;if(Dv.side===JP&&_v.layers.test(Q.layers)){let Bv=Dv.side;Dv.side=CP,Dv.needsUpdate=!0,nn(_v,R,Q,yP,Dv,xP),Dv.side=Bv,Dv.needsUpdate=!0,hv=!0}}hv===!0&&(B.updateMultisampleRenderTarget(bv),B.updateRenderTargetMipmap(bv))}M.setRenderTarget(Tv,lv,mv),M.setClearColor($v,Kv),qv!==void 0&&(Q.viewport=qv),M.toneMapping=Cv}function dr(L,S,R){let Q=S.isScene===!0?S.overrideMaterial:null;for(let q=0,bv=L.length;q<bv;q++){let uv=L[q],{object:Tv,geometry:lv,group:mv}=uv,Cv=uv.material;Cv.allowOverride===!0&&Q!==null&&(Cv=Q),Tv.layers.test(R.layers)&&nn(Tv,S,R,lv,Cv,mv)}}function nn(L,S,R,Q,q,bv){Y!==null&&q.isNodeMaterial&&Y.setObject(L,q),L.onBeforeRender(M,S,R,Q,q,bv),L.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),q.onBeforeRender(M,S,R,Q,L,bv),q.transparent===!0&&q.side===JP&&q.forceSinglePass===!1?(q.side=CP,q.needsUpdate=!0,M.renderBufferDirect(R,S,Q,q,L,bv),q.side=We,q.needsUpdate=!0,M.renderBufferDirect(R,S,Q,q,L,bv),q.side=JP):M.renderBufferDirect(R,S,Q,q,L,bv),L.onAfterRender(M,S,R,Q,q,bv)}function fr(L,S,R){S.isScene!==!0&&(S=UP);let Q=O.get(L),q=w.state.lights,bv=w.state.shadowsArray,uv=q.state.version,Tv=iv.getParameters(L,q.state,bv,S,R,w.state.lightProbeGridArray),lv=iv.getProgramCacheKey(Tv),mv=Q.programs;Q.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?S.environment:null,Q.fog=S.fog;let Cv=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Q.envMap=tv.get(L.envMap||Q.environment,Cv),Q.envMapRotation=Q.environment!==null&&L.envMap===null?S.environmentRotation:L.envMapRotation,mv===void 0&&(L.addEventListener("dispose",oe),mv=new Map,Q.programs=mv);let qv=mv.get(lv);if(qv!==void 0){if(Q.currentProgram===qv&&Q.lightsStateVersion===uv)return on(L,Tv),qv}else Tv.uniforms=iv.getUniforms(L),Y!==null&&L.isNodeMaterial&&Y.build(L,R,Tv),L.onBeforeCompile(Tv,M),qv=iv.acquireProgram(Tv,lv),mv.set(lv,qv),Q.uniforms=Tv.uniforms;let hv=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(hv.clippingPlanes=yv.uniform),on(L,Tv),Q.needsLights=lo(L),Q.lightsStateVersion=uv,Q.needsLights&&(hv.ambientLightColor.value=q.state.ambient,hv.lightProbe.value=q.state.probe,hv.sunLights.value=q.state.sun,hv.sunLightShadows.value=q.state.sunShadow,hv.directionalLights.value=q.state.directional,hv.directionalLightShadows.value=q.state.directionalShadow,hv.spotLights.value=q.state.spot,hv.spotLightShadows.value=q.state.spotShadow,hv.rectAreaLights.value=q.state.rectArea,hv.ltc_1.value=q.state.rectAreaLTC1,hv.ltc_2.value=q.state.rectAreaLTC2,hv.pointLights.value=q.state.point,hv.pointLightShadows.value=q.state.pointShadow,hv.hemisphereLights.value=q.state.hemi,hv.sunShadowMatrix.value=q.state.sunShadowMatrix,hv.sunShadowCascade.value=q.state.sunShadowCascade,hv.directionalShadowMatrix.value=q.state.directionalShadowMatrix,hv.spotLightMatrix.value=q.state.spotLightMatrix,hv.spotLightMap.value=q.state.spotLightMap,hv.pointShadowMatrix.value=q.state.pointShadowMatrix),Q.lightProbeGrid=w.state.lightProbeGridArray.length>0,Q.currentProgram=qv,Q.uniformsList=null,qv}function sn(L){if(L.uniformsList===null){let S=L.currentProgram.getUniforms();L.uniformsList=qt.seqWithValue(S.seq,L.uniforms)}return L.uniformsList}function on(L,S){let R=O.get(L);R.outputColorSpace=S.outputColorSpace,R.batching=S.batching,R.batchingColor=S.batchingColor,R.instancing=S.instancing,R.instancingColor=S.instancingColor,R.instancingMorph=S.instancingMorph,R.skinning=S.skinning,R.morphTargets=S.morphTargets,R.morphNormals=S.morphNormals,R.morphColors=S.morphColors,R.morphTargetsCount=S.morphTargetsCount,R.numClippingPlanes=S.numClippingPlanes,R.numIntersection=S.numClipIntersection,R.vertexAlphas=S.vertexAlphas,R.vertexTangents=S.vertexTangents,R.toneMapping=S.toneMapping}function co(L,S){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;g.setFromMatrixPosition(S.matrixWorld);for(let R=0,Q=L.length;R<Q;R++){let q=L[R];if(q.texture!==null&&q.boundingBox.containsPoint(g))return q}return null}function uo(L,S,R,Q,q){S.isScene!==!0&&(S=UP),B.resetTextureUnits();let bv=S.fog,uv=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?S.environment:null,Tv=ev===null?M.outputColorSpace:ev.isXRRenderTarget===!0?ev.texture.colorSpace:Ov.workingColorSpace,lv=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,mv=tv.get(Q.envMap||uv,lv),Cv=Q.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,qv=!!R.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),hv=!!R.morphAttributes.position,Jv=!!R.morphAttributes.normal,TP=!!R.morphAttributes.color,tP=ee;Q.toneMapped&&(ev===null||ev.isXRRenderTarget===!0)&&(tP=M.toneMapping);let _v=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,yP=_v!==void 0?_v.length:0,Dv=O.get(Q),xP=w.state.lights;if(Fv===!0&&(vP===!0||L!==$)){let eP=L===$&&Q.id===F;yv.setState(Q,L,eP)}let Bv=!1;Q.version===Dv.__version?(Dv.needsLights&&Dv.lightsStateVersion!==xP.state.version||Dv.outputColorSpace!==Tv||q.isBatchedMesh&&Dv.batching===!1||!q.isBatchedMesh&&Dv.batching===!0||q.isBatchedMesh&&Dv.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Dv.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Dv.instancing===!1||!q.isInstancedMesh&&Dv.instancing===!0||q.isSkinnedMesh&&Dv.skinning===!1||!q.isSkinnedMesh&&Dv.skinning===!0||q.isInstancedMesh&&Dv.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Dv.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Dv.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Dv.instancingMorph===!1&&q.morphTexture!==null||Dv.envMap!==mv||Q.fog===!0&&Dv.fog!==bv||Dv.numClippingPlanes!==void 0&&(Dv.numClippingPlanes!==yv.numPlanes||Dv.numIntersection!==yv.numIntersection)||Dv.vertexAlphas!==Cv||Dv.vertexTangents!==qv||Dv.morphTargets!==hv||Dv.morphNormals!==Jv||Dv.morphColors!==TP||Dv.toneMapping!==tP||Dv.morphTargetsCount!==yP||!!Dv.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Bv=!0):(Bv=!0,Dv.__version=Q.version);let KP=Dv.currentProgram;Bv===!0&&(KP=fr(Q,S,q),Y&&Q.isNodeMaterial&&Y.onUpdateProgram(Q,KP,Dv));let ae=!1,fe=!1,at=!1,Xv=KP.getUniforms(),oP=Dv.uniforms;if(D.useProgram(KP.program)&&(ae=!0,fe=!0,at=!0),Q.id!==F&&(F=Q.id,fe=!0),Dv.needsLights){let eP=co(w.state.lightProbeGridArray,q);Dv.lightProbeGrid!==eP&&(Dv.lightProbeGrid=eP,fe=!0)}if(ae||$!==L){D.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Xv.setValue(E,"projectionMatrix",L.projectionMatrix),Xv.setValue(E,"viewMatrix",L.matrixWorldInverse);let Se=Xv.map.cameraPosition;Se!==void 0&&Se.setValue(E,iP.setFromMatrixPosition(L.matrixWorld)),y.logarithmicDepthBuffer&&Xv.setValue(E,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Xv.setValue(E,"isOrthographic",L.isOrthographicCamera===!0),$!==L&&($=L,fe=!0,at=!0)}if(Dv.needsLights&&(xP.state.sunShadowMap.length>0&&Xv.setValue(E,"sunShadowMap",xP.state.sunShadowMap,B),xP.state.directionalShadowMap.length>0&&Xv.setValue(E,"directionalShadowMap",xP.state.directionalShadowMap,B),xP.state.spotShadowMap.length>0&&Xv.setValue(E,"spotShadowMap",xP.state.spotShadowMap,B),xP.state.pointShadowMap.length>0&&Xv.setValue(E,"pointShadowMap",xP.state.pointShadowMap,B)),q.isSkinnedMesh){Xv.setOptional(E,q,"bindMatrix"),Xv.setOptional(E,q,"bindMatrixInverse");let eP=q.skeleton;eP&&(eP.boneTexture===null&&eP.computeBoneTexture(),Xv.setValue(E,"boneTexture",eP.boneTexture,B))}q.isBatchedMesh&&(Xv.setOptional(E,q,"batchingTexture"),Xv.setValue(E,"batchingTexture",q._matricesTexture,B),Xv.setOptional(E,q,"batchingIdTexture"),Xv.setValue(E,"batchingIdTexture",q._indirectTexture,B),Xv.setOptional(E,q,"batchingColorTexture"),q._colorsTexture!==null&&Xv.setValue(E,"batchingColorTexture",q._colorsTexture,B));let Ae=R.morphAttributes;if((Ae.position!==void 0||Ae.normal!==void 0||Ae.color!==void 0)&&k.update(q,R,KP),(fe||Dv.receiveShadow!==q.receiveShadow)&&(Dv.receiveShadow=q.receiveShadow,Xv.setValue(E,"receiveShadow",q.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&S.environment!==null&&(oP.envMapIntensity.value=S.environmentIntensity),oP.dfgLUT!==void 0&&(oP.dfgLUT.value=B6()),fe){if(Xv.setValue(E,"toneMappingExposure",M.toneMappingExposure),Dv.needsLights&&Lo(oP,at),bv&&Q.fog===!0&&pv.refreshFogUniforms(oP,bv),pv.refreshMaterialUniforms(oP,Q,_,V,w.state.transmissionRenderTarget[L.id]),Dv.needsLights&&Dv.lightProbeGrid){let eP=Dv.lightProbeGrid;oP.probesSH.value=eP.texture,oP.probesMin.value.copy(eP.boundingBox.min),oP.probesMax.value.copy(eP.boundingBox.max),oP.probesResolution.value.copy(eP.resolution)}qt.upload(E,sn(Dv),oP,B)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(qt.upload(E,sn(Dv),oP,B),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Xv.setValue(E,"center",q.center),Xv.setValue(E,"modelViewMatrix",q.modelViewMatrix),Xv.setValue(E,"normalMatrix",q.normalMatrix),Xv.setValue(E,"modelMatrix",q.matrixWorld),Q.uniformsGroups!==void 0){let eP=Q.uniformsGroups;for(let Se=0,zt=eP.length;Se<zt;Se++){let zn=eP[Se];vv.update(zn,KP),vv.bind(zn,KP)}}return KP}function Lo(L,S){L.ambientLightColor.needsUpdate=S,L.lightProbe.needsUpdate=S,L.sunLights.needsUpdate=S,L.sunLightShadows.needsUpdate=S,L.directionalLights.needsUpdate=S,L.directionalLightShadows.needsUpdate=S,L.pointLights.needsUpdate=S,L.pointLightShadows.needsUpdate=S,L.spotLights.needsUpdate=S,L.spotLightShadows.needsUpdate=S,L.rectAreaLights.needsUpdate=S,L.hemisphereLights.needsUpdate=S}function lo(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ev},this.setRenderTargetTextures=function(L,S,R){let Q=O.get(L);Q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),O.get(L.texture).__webglTexture=S,O.get(L.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:R,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,S){let R=O.get(L);R.__webglFramebuffer=S,R.__useDefaultFramebuffer=S===void 0},this.setRenderTarget=function(L,S=0,R=0){ev=L,H=S,J=R;let Q=null,q=!1,bv=!1;if(L){let Tv=O.get(L);if(Tv.__useDefaultFramebuffer!==void 0){D.bindFramebuffer(E.FRAMEBUFFER,Tv.__webglFramebuffer),Pv.copy(L.viewport),fv.copy(L.scissor),wv=L.scissorTest,D.viewport(Pv),D.scissor(fv),D.setScissorTest(wv),F=-1;return}else if(Tv.__webglFramebuffer===void 0)B.setupRenderTarget(L);else if(Tv.__hasExternalTextures)B.rebindTextures(L,O.get(L.texture).__webglTexture,O.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Cv=L.depthTexture;if(Tv.__boundDepthTexture!==Cv){if(Cv!==null&&O.has(Cv)&&(L.width!==Cv.image.width||L.height!==Cv.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(L)}}let lv=L.texture;(lv.isData3DTexture||lv.isDataArrayTexture||lv.isCompressedArrayTexture)&&(bv=!0);let mv=O.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(mv[S])?Q=mv[S][R]:Q=mv[S],q=!0):L.samples>0&&B.useMultisampledRTT(L)===!1?Q=O.get(L).__webglMultisampledFramebuffer:Array.isArray(mv)?Q=mv[R]:Q=mv,Pv.copy(L.viewport),fv.copy(L.scissor),wv=L.scissorTest}else Pv.copy(cv).multiplyScalar(_).floor(),fv.copy(Iv).multiplyScalar(_).floor(),wv=jP;if(R!==0&&(Q=K),D.bindFramebuffer(E.FRAMEBUFFER,Q)&&D.drawBuffers(L,Q),D.viewport(Pv),D.scissor(fv),D.setScissorTest(wv),q){let Tv=O.get(L.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+S,Tv.__webglTexture,R)}else if(bv){let Tv=S;for(let lv=0;lv<L.textures.length;lv++){let mv=O.get(L.textures[lv]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+lv,mv.__webglTexture,R,Tv)}}else if(L!==null&&R!==0){let Tv=O.get(L.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Tv.__webglTexture,R)}F=-1};function an(L){let S=O.get(L);return(S.__readFormat!==L.format||S.__readType!==L.type)&&(S.__readFormat=L.format,S.__readType=L.type,S.__formatReadable=y.textureFormatReadable(L.format),S.__typeReadable=y.textureTypeReadable(L.type)),S}this.readRenderTargetPixels=function(L,S,R,Q,q,bv,uv,Tv=0){if(!(L&&L.isWebGLRenderTarget)){xv("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lv=O.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&uv!==void 0&&(lv=lv[uv]),lv){D.bindFramebuffer(E.FRAMEBUFFER,lv);try{let mv=L.textures[Tv],Cv=mv.format,qv=mv.type;L.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Tv);let hv=an(mv);if(hv.__formatReadable===!1){xv("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(hv.__typeReadable===!1){xv("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}S>=0&&S<=L.width-Q&&R>=0&&R<=L.height-q&&E.readPixels(S,R,Q,q,ov.convert(Cv),ov.convert(qv),bv)}finally{let mv=ev!==null?O.get(ev).__webglFramebuffer:null;D.bindFramebuffer(E.FRAMEBUFFER,mv)}}},this.readRenderTargetPixelsAsync=async function(L,S,R,Q,q,bv,uv,Tv=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lv=O.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&uv!==void 0&&(lv=lv[uv]),lv)if(S>=0&&S<=L.width-Q&&R>=0&&R<=L.height-q){D.bindFramebuffer(E.FRAMEBUFFER,lv);let mv=L.textures[Tv],Cv=mv.format,qv=mv.type;L.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Tv);let hv=an(mv);if(hv.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(hv.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jv=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Jv),E.bufferData(E.PIXEL_PACK_BUFFER,bv.byteLength,E.STREAM_READ),E.readPixels(S,R,Q,q,ov.convert(Cv),ov.convert(qv),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null);let TP=ev!==null?O.get(ev).__webglFramebuffer:null;D.bindFramebuffer(E.FRAMEBUFFER,TP);let tP=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await bs(E,tP,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Jv),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,bv),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Jv),E.deleteSync(tP),bv}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,S=null,R=0){let Q=Math.pow(2,-R),q=Math.floor(L.image.width*Q),bv=Math.floor(L.image.height*Q),uv=S!==null?S.x:0,Tv=S!==null?S.y:0;B.setTexture2D(L,0),E.copyTexSubImage2D(E.TEXTURE_2D,R,0,0,uv,Tv,q,bv),D.unbindTexture()},this.copyTextureToTexture=function(L,S,R=null,Q=null,q=0,bv=0){let uv,Tv,lv,mv,Cv,qv,hv,Jv,TP,tP=L.isCompressedTexture?L.mipmaps[bv]:L.image;if(R!==null)uv=R.max.x-R.min.x,Tv=R.max.y-R.min.y,lv=R.isBox3?R.max.z-R.min.z:1,mv=R.min.x,Cv=R.min.y,qv=R.isBox3?R.min.z:0;else{let oP=Math.pow(2,-q);uv=Math.floor(tP.width*oP),Tv=Math.floor(tP.height*oP),L.isDataArrayTexture?lv=tP.depth:L.isData3DTexture?lv=Math.floor(tP.depth*oP):lv=1,mv=0,Cv=0,qv=0}Q!==null?(hv=Q.x,Jv=Q.y,TP=Q.z):(hv=0,Jv=0,TP=0);let _v=ov.convert(S.format),yP=ov.convert(S.type),Dv;S.isData3DTexture?(B.setTexture3D(S,0),Dv=E.TEXTURE_3D):S.isDataArrayTexture||S.isCompressedArrayTexture?(B.setTexture2DArray(S,0),Dv=E.TEXTURE_2D_ARRAY):(B.setTexture2D(S,0),Dv=E.TEXTURE_2D),D.activeTexture(E.TEXTURE0),D.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,S.flipY),D.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),D.pixelStorei(E.UNPACK_ALIGNMENT,S.unpackAlignment);let xP=D.getParameter(E.UNPACK_ROW_LENGTH),Bv=D.getParameter(E.UNPACK_IMAGE_HEIGHT),KP=D.getParameter(E.UNPACK_SKIP_PIXELS),ae=D.getParameter(E.UNPACK_SKIP_ROWS),fe=D.getParameter(E.UNPACK_SKIP_IMAGES);D.pixelStorei(E.UNPACK_ROW_LENGTH,tP.width),D.pixelStorei(E.UNPACK_IMAGE_HEIGHT,tP.height),D.pixelStorei(E.UNPACK_SKIP_PIXELS,mv),D.pixelStorei(E.UNPACK_SKIP_ROWS,Cv),D.pixelStorei(E.UNPACK_SKIP_IMAGES,qv);let at=L.isDataArrayTexture||L.isData3DTexture,Xv=S.isDataArrayTexture||S.isData3DTexture;if(L.isDepthTexture){let oP=O.get(L),Ae=O.get(S),eP=O.get(oP.__renderTarget),Se=O.get(Ae.__renderTarget);D.bindFramebuffer(E.READ_FRAMEBUFFER,eP.__webglFramebuffer),D.bindFramebuffer(E.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let zt=0;zt<lv;zt++)at&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,O.get(L).__webglTexture,q,qv+zt),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,O.get(S).__webglTexture,bv,TP+zt)),E.blitFramebuffer(mv,Cv,uv,Tv,hv,Jv,uv,Tv,E.DEPTH_BUFFER_BIT,E.NEAREST);D.bindFramebuffer(E.READ_FRAMEBUFFER,null),D.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(q!==0||L.isRenderTargetTexture||O.has(L)){let oP=O.get(L),Ae=O.get(S);D.bindFramebuffer(E.READ_FRAMEBUFFER,C),D.bindFramebuffer(E.DRAW_FRAMEBUFFER,W);for(let eP=0;eP<lv;eP++)at?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,oP.__webglTexture,q,qv+eP):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,oP.__webglTexture,q),Xv?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ae.__webglTexture,bv,TP+eP):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ae.__webglTexture,bv),q!==0?E.blitFramebuffer(mv,Cv,uv,Tv,hv,Jv,uv,Tv,E.COLOR_BUFFER_BIT,E.NEAREST):Xv?E.copyTexSubImage3D(Dv,bv,hv,Jv,TP+eP,mv,Cv,uv,Tv):E.copyTexSubImage2D(Dv,bv,hv,Jv,mv,Cv,uv,Tv);D.bindFramebuffer(E.READ_FRAMEBUFFER,null),D.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Xv?L.isDataTexture||L.isData3DTexture?E.texSubImage3D(Dv,bv,hv,Jv,TP,uv,Tv,lv,_v,yP,tP.data):S.isCompressedArrayTexture?E.compressedTexSubImage3D(Dv,bv,hv,Jv,TP,uv,Tv,lv,_v,tP.data):E.texSubImage3D(Dv,bv,hv,Jv,TP,uv,Tv,lv,_v,yP,tP):L.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,bv,hv,Jv,uv,Tv,_v,yP,tP.data):L.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,bv,hv,Jv,tP.width,tP.height,_v,tP.data):E.texSubImage2D(E.TEXTURE_2D,bv,hv,Jv,uv,Tv,_v,yP,tP);D.pixelStorei(E.UNPACK_ROW_LENGTH,xP),D.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Bv),D.pixelStorei(E.UNPACK_SKIP_PIXELS,KP),D.pixelStorei(E.UNPACK_SKIP_ROWS,ae),D.pixelStorei(E.UNPACK_SKIP_IMAGES,fe),bv===0&&S.generateMipmaps&&E.generateMipmap(Dv),D.unbindTexture()},this.initRenderTarget=function(L){O.get(L).__webglFramebuffer===void 0&&B.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?B.setTextureCube(L,0):L.isData3DTexture?B.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?B.setTexture2DArray(L,0):B.setTexture2D(L,0),D.unbindTexture()},this.resetState=function(){H=0,J=0,ev=null,D.reset(),jv.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(v){this._outputColorSpace=v;let P=this.getContext();P.drawingBufferColorSpace=Ov._getDrawingBufferColorSpace(v),P.unpackColorSpace=Ov._getUnpackColorSpace()}};var Ns=`
float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
// \u4E00\u7EC4\u659C\u5411\u7684\u77ED\u7B14\u89E6\uFF1A\u6CBF\u7B14\u89E6\u65B9\u5411\u62C9\u957F\u7684\u566A\u58F0\u3002ang \u662F\u7B14\u89E6\u89D2\u5EA6\uFF0Clen\u3001wid \u662F\u7B14\u89E6\u957F\u77ED\u7C97\u7EC6\u7684\u9891\u7387
float streak(vec3 p, float ang, float len, float wid, float seed){
  float c = cos(ang), s = sin(ang);
  vec2 q = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);
  float a = vnoise(vec3(q.x * len, q.y * wid, p.z * wid + seed));
  float b = vnoise(vec3(q.x * len * 2.1, q.y * wid * 1.9, p.z * wid * 1.9 + seed + 7.0));
  return a * 0.65 + b * 0.35;
}
vec2 hash2(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
// \u7EB8\u9762\u51F8\u8D77\uFF1A\u6BCF\u4E2A\u683C\u5B50\u91CC\u4E00\u6839\u77ED\u6A2A\u7EBF\uFF08\u4F4D\u7F6E\u3001\u957F\u77ED\u3001\u9AD8\u4F4E\u968F\u673A\uFF09\u3002\u8721\u7B14\u4ECE\u4E0A\u9762\u64E6\u8FC7\uFF0C\u51F8\u8D77\u6700\u9AD8\u7684\u5730\u65B9\u5148\u9732\u767D\u3002
// \u539F\u753B\u7684\u9732\u767D\u5C31\u662F\u8FD9\u79CD\u5927\u5C0F\u5747\u5300\u3001\u95F4\u8DDD\u89C4\u5F8B\u7684\u77ED\u6A2A\u7EBF\uFF0C\u5E73\u6ED1\u566A\u58F0\u505A\u4E0D\u51FA\u6765\u3002
float dashes(vec2 p, float ang, vec2 cell, vec2 len, float seed){
  float c = cos(ang), s = sin(ang);
  vec2 q = vec2(c * p.x + s * p.y, -s * p.x + c * p.y) / cell;
  vec2 i = floor(q); float best = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = i + vec2(x, y), r = hash2(g + seed * 17.0), r2 = hash2(g * 1.7 + seed * 5.0 + 3.0);
    vec2 o = g + 0.5 + (r - 0.5) * vec2(0.9, 0.7);
    vec2 d = (q - o) * cell;                                   // \u56DE\u5230\u8EAB\u4F53\u5750\u6807
    float tilt = (r2.y - 0.5) * 0.35;                          // \u6BCF\u6839\u7EBF\u89D2\u5EA6\u7565\u6709\u4E0D\u540C
    d = vec2(cos(tilt) * d.x + sin(tilt) * d.y, -sin(tilt) * d.x + cos(tilt) * d.y);
    vec2 L = len * (0.6 + 0.8 * r2.x);
    float e = length(d / L);
    best = max(best, (0.5 + 0.5 * r.x) * (1.0 - e * e));
  }
  return best;
}
// \u7EB8\u7EB9\uFF1A0 \u5230 1\uFF0C\u8D8A\u9AD8\u8D8A\u5BB9\u6613\u9732\u767D
float tooth(vec3 p, float seed){
  vec2 q = p.xy + vec2(p.z * 0.8, p.z * 0.35);   // \u7269\u4F53\u5750\u6807\u3001\u5C4F\u5E55\u5750\u6807\u4F20\u8FDB\u6765\u65F6 z \u90FD\u662F 0
  // \u8FB9\u7F18\u6BDB\u7CD9\uFF1A\u5750\u6807\u5148\u626D\u4E00\u4E0B\uFF1B\u6210\u7C07\uFF1A\u4F4E\u9891\u566A\u58F0\u8BA9\u6709\u7684\u5730\u65B9\u6A2A\u7EBF\u8FDE\u6210\u4E32\u3001\u6709\u7684\u5730\u65B9\u7A00
  q += (vec2(vnoise(vec3(q * 70.0, seed)), vnoise(vec3(q * 70.0 + 7.0, seed))) - 0.5) * 0.020;
  float clump = 0.78 + 0.44 * vnoise(vec3(q * vec2(9.0, 16.0), seed + 2.0));
  float a = dashes(q, 0.12, vec2(0.065, 0.034), vec2(0.037, 0.012), seed) * clump;   // \u4E3B\u7EB8\u7EB9\uFF1A\u8FD1\u4E4E\u6C34\u5E73\u3001\u7565\u5411\u53F3\u4E0A\u7684\u77ED\u6A2A\u7EBF
  float b = dashes(q + 0.37, 0.30, vec2(0.034, 0.02), vec2(0.013, 0.0055), seed + 9.0) * clump;   // \u66F4\u788E\u7684\u5C0F\u70B9
  float g = vnoise(p * 260.0 + seed * 3.1);
  return clamp(max(a, b * 0.72) + (g - 0.5) * 0.06, 0.0, 1.0);
}
// \u989C\u6599\u672C\u8EAB\u7684\u9897\u7C92\uFF1A\u7EC6\u5BC6\u7684\u6DF1\u6D45\u6591\u70B9
float pigment(vec3 p, float seed){ return vnoise(p * 140.0 + seed) * 0.6 + vnoise(p * 330.0 + seed * 2.0) * 0.4; }
// \u4E0B\u7B14\u529B\u5EA6 pr\uFF080 \u5230 1\uFF09\u5BF9\u5E94\u7684\u8986\u76D6\uFF1A\u7EB8\u7EB9\u4F4E\u4E8E\u529B\u5EA6\u5C31\u4E0A\u8272\uFF0C\u8FB9\u7F18\u7559\u4E00\u70B9\u6297\u952F\u9F7F
float cover(float t, float pr){ return 1.0 - smoothstep(pr - 0.035, pr + 0.035, t); }
`,Js=`
attribute float sdf;
varying vec3 vObj; varying vec3 vN; varying float vSdf; varying vec3 vView; varying vec2 vScr; varying float vFront; varying vec3 vON;
uniform float uFrontOnly;
void main(){
  vObj = position; vON = normal; vSdf = sdf; vFront = position.z >= 0.0 ? 1.0 : 0.0;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vView = normalize(cameraPosition - w.xyz);
  gl_Position = projectionMatrix * viewMatrix * w;
  vScr = gl_Position.xy / gl_Position.w;
}`,Hs=`
precision highp float;
${Ns}
varying vec3 vObj; varying vec3 vN; varying float vSdf; varying vec3 vView; varying vec2 vScr; varying float vFront; varying vec3 vON;
uniform sampler2D uFace, uFaceOld; uniform float uMix, uDebug, uPx; uniform float uL; uniform float uVol; uniform float uPaper; uniform float uSeed; uniform vec3 uLight; uniform float uAspect;
uniform vec3 cPaper, cYellow, cShade, cCore, cLight;
void main(){
  if (vSdf > 0.0) discard;
  vec3 N = normalize(vN), V = normalize(vView);
  // \u7EB8\u7EB9\u653E\u5728\u54EA\uFF1A\u8DDF\u7740\u8EAB\u4F53\uFF08\u7269\u4F53\u5750\u6807\uFF09\u6216\u56FA\u5B9A\u5728\u7EB8\u4E0A\uFF08\u5C4F\u5E55\u5750\u6807\uFF09
  // \u4E09\u5E73\u9762\u6295\u5F71\uFF1A\u6BCF\u4E2A\u70B9\u6309\u81EA\u5DF1\u6700\u671D\u5411\u7684\u65B9\u5411\uFF08\u6B63\u9762\u3001\u5DE6\u53F3\u3001\u4E0A\u4E0B\uFF09\u8D34\u7EB8\u7EB9\uFF0C\u4EA4\u754C\u5904\u7528\u566A\u58F0\u6253\u6563\u3002
  // \u8721\u7B14\u9897\u7C92\u975E\u9ED1\u5373\u767D\uFF0C\u53EA\u53D6\u4E00\u4E2A\u5E73\u9762\u4E0D\u7528\u6DF7\u5408\uFF0C\u8BA1\u7B97\u91CF\u548C\u5355\u5E73\u9762\u4E00\u6837\u3002\uFF08\u6CBF\u6CD5\u7EBF\u644A\u5F00\u7684\u505A\u6CD5\u5728\u8EAB\u4F53\u52A0\u539A\u540E\u4F1A\u6298\u53E0\u6210\u4E00\u5708\u5708\u5F27\u7EBF\uFF09
  vec3 an = abs(normalize(vON));
  float jit = (vnoise(vObj * 45.0) - 0.5) * 0.18;
  vec3 pObj = an.z + jit > max(an.x, an.y) ? vec3(vObj.xy, 0.0)
            : an.x > an.y ? vec3(vObj.z * sign(vON.x) + 3.1, vObj.y, 0.0)
            : vec3(vObj.x, vObj.z * sign(vON.y) + 5.3, 0.0);
  vec3 pScr = vec3(vScr.x * uAspect, vScr.y, 0.0) * 1.55;   // \u5C4F\u5E55\u5750\u6807\u6362\u6210\u548C\u8EAB\u4F53\u4E00\u6837\u7684\u5355\u4F4D
  vec3 P = mix(pObj, pScr, uPaper);
  float t1 = tooth(P, uSeed);   // \u540E\u9762\u51E0\u5C42\u7684\u7EB8\u7EB9\u53EA\u5728\u7528\u5F97\u5230\u7684\u533A\u57DF\u91CC\u7B97\uFF08\u6BCF\u5957\u7EB8\u7EB9\u8981\u67E5 18 \u4E2A\u683C\u5B50\uFF0C\u5168\u5C4F 2 \u500D\u65F6\u662F\u4E3B\u8981\u5F00\u9500\uFF09

  // \u660E\u6697\u5206\u5757\uFF1A\u671D\u5149\u7A0B\u5EA6\u52A0\u4E00\u70B9\u4F4E\u9891\u8D77\u4F0F\uFF08\u624B\u753B\u7684\u5206\u754C\u4E0D\u662F\u89C4\u6574\u7684\u7B49\u9AD8\u7EBF\uFF09\uFF0C\u518D\u5207\u6210\u4E09\u5757
  float d = dot(N, normalize(uLight));
  d += (vnoise(vObj * 3.2 + 5.0) - 0.5) * 0.14;
  // \u4FA7\u58C1\u538B\u6697\uFF1A\u6309\u7269\u4F53\u81EA\u8EAB\u7684\u6CD5\u7EBF\u7B97\uFF0C\u80CC\u5149\u7684\u4FA7\u58C1\u5E26\u4E00\u5C42\u6392\u7EBF\u3001\u671D\u5149\u7684\u4FA7\u58C1\u591A\u9732\u767D\uFF0C\u6392\u7EBF\u56FA\u5B9A\u5728\u5F62\u4F53\u4E0A\uFF0C\u8F6C\u52A8\u65F6\u4E0D\u5728\u8868\u9762\u4E0A\u6ED1
  float side = 1.0 - clamp(normalize(vON).z, 0.0, 1.0);
  float dRaw = dot(N, normalize(uLight));
  d -= (0.62 * side * side + 0.12 * side) * (1.0 - smoothstep(0.5, 0.75, dRaw));   // \u671D\u5149\u7684\u4FA7\u58C1\u4E0D\u538B\u6697\uFF0C\u7559\u7ED9\u4EAE\u9762\u9732\u767D
  d += 0.18 * side * smoothstep(0.5, 0.75, dRaw);                                  // \u671D\u5149\u7684\u4FA7\u58C1\u518D\u4EAE\u4E00\u6863
  // \u6BCF\u4E00\u5757\u662F\u300C\u6392\u7EBF\u6709\u591A\u5BC6\u300D\uFF0C\u5206\u754C\u5904\u6392\u7EBF\u9010\u6E10\u53D8\u7A00\uFF1A\u9760\u7B14\u89E6\u758F\u5BC6\u8FC7\u6E21\uFF0C\u4E0D\u662F\u989C\u8272\u6E10\u53D8
  float lit = smoothstep(0.74, 0.86, d);           // \u4EAE\u9762
  float shade = 1.0 - smoothstep(0.16, 0.36, d);   // \u6697\u9762
  float core = 1.0 - smoothstep(-0.14, 0.04, d);   // \u8F6C\u6298\u5904\u6700\u6DF1\u7684\u4E00\u5757
  // \u539F\u753B\u7684\u9732\u767D\uFF1A\u8D8A\u5F80\u53F3\u4E0A\u8D8A\u591A\u3002\u4F53\u79EF\u5173\u6389\u65F6\u7528\u5B83\uFF0C\u7B49\u4E8E\u539F\u753B
  float flatLit = smoothstep(-0.1, 0.9, vObj.x * 0.55 + vObj.y * 0.7);
  float prBase = uVol > 0.5 ? mix(mix(0.80, 0.86, shade), 0.76, lit) : mix(0.86, 0.64, flatLit);

  // \u5C0F\u5C3A\u5BF8\uFF1A\u9897\u7C92\u4F1A\u95EA\u6210\u566A\u70B9\uFF08\u5DE5\u4F5C\u53F0\u5934\u50CF 48 \u50CF\u7D20\u65F6\u8E29\u8FC7\uFF09\uFF0C\u6309\u5C4F\u5E55\u5927\u5C0F\u52A0\u5927\u529B\u5EA6\u3001\u5C11\u9732\u767D\u3002uPx \u662F\u8EAB\u4F53\u534A\u5BBD\u5360\u591A\u5C11\u5C4F\u5E55\u50CF\u7D20
  float small = 1.0 - smoothstep(30.0, 110.0, uPx);
  prBase = mix(prBase, 0.97, small * 0.85);

  vec3 col = cPaper;
  col = mix(col, cYellow * (0.78 + 0.42 * pigment(P, uSeed) + 0.05 * vnoise(P * 9.0)), cover(t1, prBase));
  if (uVol > 0.5) {
    if (lit > 0.001) {
      // \u4EAE\u9762\u591A\u9732\u767D\uFF1A\u518D\u52A0\u4E00\u5C42\u66F4\u7EC6\u7684\u5C0F\u767D\u70B9\uFF0C\u767D\u70B9\u53D8\u591A\u4F46\u6BCF\u7C92\u4E0D\u53D8\u5927\uFF08\u53EA\u51CF\u529B\u5EA6\u7684\u8BDD\u767D\u70B9\u4F1A\u8FDE\u6210\u7247\uFF09
      float dots = dashes(P.xy + 0.53, 0.25, vec2(0.026, 0.016), vec2(0.009, 0.0042), uSeed + 31.0);
      col = mix(col, cPaper, lit * smoothstep(0.0, 0.06, dots - 0.5));
      // \u53D7\u5149\u5904\u53E0\u4E00\u5C42\u6D45\u9EC4\u8721\u7B14\uFF0C\u7B14\u89E6\u65B9\u5411\u548C\u5E95\u8272\u4E00\u6837\uFF08\u753B\u8721\u7B14\u753B\u63D0\u4EAE\u7684\u5E38\u7528\u529E\u6CD5\uFF0C\u4E0D\u662F\u9AD8\u5149\uFF09
      float hl = dashes(P.xy + 0.11, 0.12, vec2(0.05, 0.014), vec2(0.04, 0.0065), uSeed + 52.0);
      float c0 = smoothstep(0.0, 0.08, hl - (1.0 - 0.8 * lit));
      if (c0 > 0.0) col = mix(col, cLight * (0.96 + 0.08 * pigment(P, uSeed + 12.0)), c0 * cover(tooth(P.yxz * vec3(1.0, -1.0, 1.0) + 3.7, uSeed + 11.0), 0.9));
    }
    vec2 q = P.xy + (vec2(vnoise(P * 60.0), vnoise(P * 60.0 + 7.0)) - 0.5) * 0.005;
    if (shade > 0.001) {
      // \u7B2C\u4E8C\u5C42\uFF1A\u6A59\u8272\u659C\u6392\u7EBF\uFF0C\u89D2\u5EA6\u548C\u5E95\u8272\u7684\u7EB8\u7EB9\u9519\u5F00\uFF1B\u7EB8\u9762\u6700\u9AD8\u7684\u51F8\u8D77\u7167\u6837\u9732\u767D
      float h1 = dashes(q, 0.95, vec2(0.07, 0.017), vec2(0.055, 0.0075), uSeed + 40.0);
      float c1 = smoothstep(0.0, 0.08, h1 - (1.0 - 0.85 * shade));
      if (c1 > 0.0) col = mix(col, cShade * (0.92 + 0.16 * pigment(P, uSeed + 4.0)), c1 * cover(tooth(P.yxz * vec3(1.0, -1.0, 1.0) + 3.7, uSeed + 11.0), 0.86));
    }
    if (core > 0.001) {
      // \u7B2C\u4E09\u5C42\uFF1A\u8F6C\u6298\u5904\u6362\u4E2A\u89D2\u5EA6\u518D\u6392\u4E00\u904D\uFF0C\u5F62\u6210\u4EA4\u53C9\u6392\u7EBF
      float h2 = dashes(q + 0.21, -0.55, vec2(0.06, 0.016), vec2(0.045, 0.007), uSeed + 70.0);
      float c2 = smoothstep(0.0, 0.08, h2 - (1.0 - 0.8 * core));
      if (c2 > 0.0) col = mix(col, cCore * (0.92 + 0.16 * pigment(P, uSeed + 8.0)), c2 * 0.9 * cover(tooth(P * 1.3 + 9.1, uSeed + 23.0), 0.84));
    }
  }

  // \u4E94\u5B98\uFF1A\u8D34\u5728\u8EAB\u4F53\u6B63\u9762\uFF0C\u6CBF\u89C6\u7EBF\u65B9\u5411\u6295\u5F71\uFF0C\u8F6C\u8EAB\u65F6\u8DDF\u7740\u8868\u9762\u4E00\u8D77\u8F6C\u3001\u4E00\u8D77\u53D8\u7A84
  if (vFront > 0.5 && vON.z > 0.15) {   // \u53EA\u753B\u5728\u671D\u524D\u7684\u9762\u4E0A\uFF0C\u8F6C\u5230\u80CC\u9762\u65F6\u4FA7\u58C1\u4E0D\u6F0F\u816E\u7EA2
    vec2 uv = vec2((vObj.x + uL) / (2.0 * uL), (uL - vObj.y) / (2.0 * uL));
    vec4 f = texture2D(uFace, uv), fo = texture2D(uFaceOld, uv);
    if (f.a + fo.a * (1.0 - uMix) > 0.02) {
    // alpha \u5F53\u4F5C\u4E0B\u7B14\u529B\u5EA6\uFF1A\u773C\u767D\u3001\u9F3B\u5B50\u3001\u773C\u73E0\u529B\u5EA6\u9AD8\uFF0C\u816E\u7EA2\u529B\u5EA6\u4F4E\uFF08\u539F\u753B\u662F 45% \u900F\u660E\uFF09
    // \u4E94\u5B98\u4E5F\u662F\u8721\u7B14\u6D82\u7684\uFF1A\u529B\u5EA6\u6BD4\u8EAB\u4F53\u9AD8\u4E00\u70B9\uFF0C\u773C\u767D\u91CC\u7167\u6837\u900F\u51FA\u51E0\u70B9\u5E95\u4E0B\u7684\u9EC4
    float tf = tooth(P * 1.1 + 2.0, uSeed + 61.0);
    // \u6362\u8868\u60C5\uFF1A\u65E7\u4E94\u5B98\u7684\u529B\u5EA6\u964D\u5230 0\u3001\u65B0\u4E94\u5B98\u4ECE 0 \u5347\u4E0A\u6765\uFF0C\u4E00\u7C92\u4E00\u7C92\u64E6\u6389\u3001\u4E00\u7C92\u4E00\u7C92\u753B\u4E0A\uFF0C\u4E0D\u505A\u900F\u660E\u5EA6\u6DE1\u5165\u6DE1\u51FA
    float co = cover(tf, fo.a * 0.9 * (1.0 - uMix)) * smoothstep(0.05, 0.25, fo.a) * smoothstep(0.0, 0.06, fo.a * (1.0 - uMix));
    col = mix(col, fo.rgb * (0.93 + 0.12 * pigment(P * 1.2, uSeed + 30.0)), co);
    float c = cover(tf, f.a * 0.9 * uMix) * smoothstep(0.05, 0.25, f.a) * smoothstep(0.0, 0.06, f.a * uMix);   // \u900F\u660E\u5904\u4E0D\u4E0A\u8272
    vec3 fc = f.rgb * (0.93 + 0.12 * pigment(P * 1.2, uSeed + 30.0));
    col = mix(col, fc, c);
    // \u4E94\u5B98\u5728\u6697\u9762\u65F6\uFF0C\u6392\u7EBF\u7167\u6837\u4ECE\u4E0A\u9762\u626B\u8FC7\u53BB\uFF0C\u53EA\u662F\u8F7B\u4E00\u4E9B\uFF1A\u4E94\u5B98\u548C\u8EAB\u4F53\u5728\u540C\u4E00\u5F20\u7EB8\u4E0A\u3001\u540C\u4E00\u5C42\u5149\u91CC
    if (uVol > 0.5 && shade > 0.001) {
      float hf = dashes(P.xy, 0.95, vec2(0.07, 0.017), vec2(0.055, 0.0075), uSeed + 40.0);
      col = mix(col, col * cShade / cYellow, max(c, co) * shade * smoothstep(0.0, 0.08, hf - 0.45) * 0.45);
    }
    }
  }

  // \u8F6E\u5ED3\u5904\u7684\u8721\u7B14\u6BDB\u8FB9\uFF1A\u4FA7\u9762\u8D8A\u659C\uFF0C\u7EB8\u7EB9\u8D8A\u5BB9\u6613\u628A\u8FB9\u5403\u6389
  float rim = 1.0 - abs(dot(N, V));
  float edgeIn = -vSdf;                       // \u6B63\u9762\u770B\u79BB\u8F6E\u5ED3\u7684\u8DDD\u79BB
  if (small < 0.5 && edgeIn < 0.012 && t1 > 0.55 + edgeIn * 30.0) discard;
  gl_FragColor = vec4(col, 1.0);
  // \u8C03\u8BD5\uFF1A1 \u8F93\u51FA\u671D\u5411\u955C\u5934\u7684\u7A0B\u5EA6\uFF08\u91CF\u7B2C\u4E8C\u5173\u7684\u6B63\u9762\u3001\u4FA7\u9762\uFF09\uFF0C2 \u8F93\u51FA\u660E\u6697\u5206\u5757
  if (uDebug > 0.5 && uDebug < 1.5) gl_FragColor = vec4(vec3(abs(dot(N, V))), 1.0);
  if (uDebug > 1.5 && uDebug < 2.5) gl_FragColor = vec4(lit, shade, core, 1.0);
  if (uDebug > 2.5) { vec3 on = normalize(vON); gl_FragColor = vec4(on.x * 0.5 + 0.5, on.y * 0.5 + 0.5, on.z, 1.0); }   // 3\uFF1A\u7269\u4F53\u81EA\u8EAB\u7684\u6CD5\u7EBF\uFF0C\u5206\u6B63\u9762\u3001\u4FA7\u9762\u3001\u9876\u5E95\u9762
  if (uDebug < 0.5) {
  #include <colorspace_fragment>
  }
}`,RD=`
precision highp float;
${Ns}
varying vec2 vUv; uniform float uSeed; uniform float uK; uniform vec3 cGround;
void main(){
  vec2 q = (vUv - 0.5) * 2.0; float r = length(q);
  float pr = (1.0 - smoothstep(0.55, 1.0, r)) * 0.8 * uK;
  float t = tooth(vec3(vUv * vec2(2.6, 0.6), 0.0), uSeed + 90.0);
  float c = (1.0 - smoothstep(pr - 0.04, pr + 0.04, t)) * smoothstep(0.0, 0.12, pr);   // \u692D\u5706\u5916\u4E0D\u4E0A\u8272
  if (c < 0.01) discard;
  gl_FragColor = vec4(cGround, c);
  #include <colorspace_fragment>
}`;var Ot={cx:529,cy:474,s:421},hP={white:"#FFFDF6",ink:"#211A17",brown:"#3A2620",nose:"#E5322D",cheek:"#F58B8B"},Xs=[["default","\u9ED8\u8BA4"],["happy","\u5F00\u5FC3"],["wink","\u7728\u773C"],["surprise","\u60CA\u559C"],["sleepy","\u56F0\u4E86"],["cheer","\u52A0\u6CB9"],["sad","\u59D4\u5C48"],["doubt","\u7591\u60D1"]],F6={L:[405,527,83,99],R:[672,517,86,99]},V6={L:[430,541,32,37],R:[652,541,34,39]};function Je(t,v,P,e,r,i=0,n=0){t.beginPath();for(let s=0;s<=48;s++){let o=s/48*Math.PI*2,a=1+.025*Math.sin(o*3+i)+.015*Math.sin(o*5+i*2.3),b=Math.cos(o)*e*a,c=Math.sin(o)*r*a,T=v+b*Math.cos(n)-c*Math.sin(n),z=P+b*Math.sin(n)+c*Math.cos(n);s?t.lineTo(T,z):t.moveTo(T,z)}t.closePath()}function nt(t,v,P){t.globalAlpha=P,t.fillStyle=v,t.fill(),t.globalAlpha=1}function mP(t,v,P,e=hP.brown,r=1){t.globalAlpha=r,t.strokeStyle=e,t.lineWidth=P,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(...v[0]);for(let i=1;i<v.length;i+=2)t.quadraticCurveTo(...v[i],...v[i+1]);t.stroke(),t.globalAlpha=1}function ne(t,v,{open:P=1,look:e=[0,0],scale:r=1,pupil:i=1,seed:n=0}){let[s,o,a,b]=F6[v],[c,T,z,l]=V6[v];t.save(),t.translate(s,o),t.scale(r,r*P),t.translate(-s,-o),Je(t,s,o,a,b,n+(v==="L"?1:4)),nt(t,hP.white,.97),t.save(),Je(t,s,o,a*.98,b*.98,n),t.clip();let p=c+e[0]*.9,u=T+e[1]*.9;Je(t,p,u,z*i,l*i,n+2),nt(t,hP.ink,1),Je(t,p-10*i,u-13*i,8*i,8.5*i,n+3),nt(t,hP.white,1),t.restore(),t.restore()}var V9=(t,v,P,e)=>[[t-P,v+e*.4],[t,v-e],[t+P,v+e*.4]],Zs=(t,v,P,e)=>[[t-P,v-e*.3],[t,v+e],[t+P,v-e*.3]];function Ve(t,v=.55){Je(t,330,610,72,45,7,-.08),nt(t,hP.cheek,v),Je(t,755,608,68,45,9,.1),nt(t,hP.cheek,v)}function Ne(t,v=1){Je(t,537,575,31*v,30*v,11),nt(t,hP.nose,1)}function _s(t,v,P){let e=P.look||[0,0],r=P.blink??1,i={look:e,open:r};switch(v){case"none":break;case"default":Ve(t),ne(t,"L",i),ne(t,"R",i),Ne(t),mP(t,[[497,630],[540,672],[583,626]],13);break;case"happy":Ve(t,.65),mP(t,V9(415,530,46,34),15,hP.ink),mP(t,V9(662,522,46,34),15,hP.ink),Ne(t),mP(t,[[488,622],[540,690],[592,618]],14);break;case"wink":Ve(t),ne(t,"L",i),mP(t,V9(662,524,48,32),15,hP.ink),Ne(t),mP(t,[[500,630],[545,668],[585,624]],13);break;case"surprise":Ve(t,.5),ne(t,"L",{...i,scale:1.1,pupil:.72}),ne(t,"R",{...i,scale:1.1,pupil:.72}),Ne(t),Je(t,540,655,13,17,13),nt(t,hP.ink,1);break;case"sleepy":Ve(t,.6),mP(t,Zs(410,535,46,22),14,hP.ink),mP(t,Zs(668,528,46,22),14,hP.ink),Ne(t),mP(t,[[520,640],[540,652],[560,640]],11);break;case"cheer":Ve(t),ne(t,"L",{...i,scale:.92}),ne(t,"R",{...i,scale:.92}),Ne(t),mP(t,[[350,412],[400,420],[452,446]],14,hP.ink),mP(t,[[620,440],[670,412],[722,404]],14,hP.ink),mP(t,[[510,628],[540,650],[570,626]],13);break;case"sad":Ve(t,.45),ne(t,"L",{...i,look:[e[0],e[1]+10],pupil:1.15}),ne(t,"R",{...i,look:[e[0],e[1]+10],pupil:1.15}),Ne(t),mP(t,[[350,430],[400,410],[450,404]],13,hP.ink),mP(t,[[624,400],[676,404],[724,424]],13,hP.ink),mP(t,[[505,660],[540,630],[575,660]],13);break;case"doubt":Ve(t,.45),ne(t,"L",{...i,scale:.82,look:[e[0]+14,e[1]-16]}),ne(t,"R",{...i,scale:.82,look:[e[0]+14,e[1]-16]}),Ne(t,.85),mP(t,[[620,412],[672,392],[722,404]],13,hP.ink),mP(t,[[515,645],[540,642],[565,646]],13);break}}var se=512,st=1.16,N6=.62,wr=t=>new Rv(t);async function $s(t,v=N6,P=2){let e=new Float32Array(await(await fetch(t)).arrayBuffer()),r=new Float32Array(se*se),i=new Float32Array(se*se);for(let p=0;p<se*se;p++)r[p]=Math.max(0,e[p*2]),i[p]=e[p*2+1];let n=v*.8,s=Math.floor((se-1)/P)+1,o=2*st/(se-1),a=[],b=[],c=[],T=[],z=(p,u,j)=>p[Math.min(se-1,Math.max(0,j))*se+Math.min(se-1,Math.max(0,u))];for(let p of[1,-1]){let u=p>0?v:n,j=a.length/3;for(let f=0;f<s;f++)for(let x=0;x<s;x++){let g=x*P,m=f*P,w=-st+g*o,A=st-m*o,h=z(r,g,m);a.push(w,A,p*u*h),c.push(z(i,g,m));let d,M,U;if(h>.02){let K=(z(r,g+1,m)-z(r,g-1,m))/(2*o),C=-(z(r,g,m+1)-z(r,g,m-1))/(2*o);d=-p*u*K,M=-p*u*C,U=p}else d=z(i,g+1,m)-z(i,g-1,m),M=-(z(i,g,m+1)-z(i,g,m-1)),U=0;let Y=Math.hypot(d,M,U)||1;b.push(d/Y,M/Y,U/Y)}for(let f=0;f<s-1;f++)for(let x=0;x<s-1;x++){let g=j+f*s+x,m=[g,g+1,g+s,g+s+1];m.every(w=>c[w]>.02)||(p>0?T.push(m[0],m[2],m[1],m[1],m[2],m[3]):T.push(m[0],m[1],m[2],m[1],m[3],m[2]))}}let l=new NP;return l.setAttribute("position",new AP(a,3)),l.setAttribute("normal",new AP(b,3)),l.setAttribute("sdf",new AP(c,1)),l.setIndex(T),l}function vo(t=1024){let v=()=>{let n=document.createElement("canvas");n.width=n.height=t;let s=new ir(n);return s.flipY=!1,s.colorSpace=kP,s.anisotropy=4,{c:n,g:n.getContext("2d"),tex:s}},P=v(),e=v(),r=t/(2*st*Ot.s),i="";return{tex:P.tex,oldTex:e.tex,paint(n,s){let o=n+Math.round(s.look[0]*4)+","+Math.round(s.look[1]*4)+","+Math.round(s.blink*50);if(o===i)return;i=o;let a=P.g;a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,t,t),a.setTransform(r,0,0,r,-(Ot.cx-st*Ot.s)*r,-(Ot.cy-st*Ot.s)*r),_s(a,n,s),P.tex.needsUpdate=!0},keep(){e.g.clearRect(0,0,t,t),e.g.drawImage(P.c,0,0),e.tex.needsUpdate=!0},reset(){i=""}}}function Po(t,v={}){return{uFace:{value:t.tex},uFaceOld:{value:t.oldTex},uMix:{value:1},uDebug:{value:v.debug||0},uL:{value:st},uVol:{value:v.vol??0},uPaper:{value:0},uSeed:{value:0},uPx:{value:1e3},uLight:{value:new G(.5,.58,.64)},uAspect:{value:1},cPaper:{value:wr("#FBF9F2")},cYellow:{value:wr("#FAB846")},cShade:{value:wr("#E0822C")},cCore:{value:wr("#C76A22")},cLight:{value:wr("#FFDE96")}}}var eo=(t,v=0)=>[23*(.78*Math.sin((t+v)*2*Math.PI/6.3)+.22*Math.sin((t+v)*2*Math.PI/2.9+1)),10*Math.sin((t+v)*2*Math.PI/4.7+.6)];var to={idle:"default","idle-b":"default",head:"default",walk:"default",cheer:"happy",celebrate:"happy",proud:"wink",surprised:"surprise",sleep:"sleepy"},_9=1.3,no=1.2,N9=Math.PI/180,J6=$s("assets/data/mascot-heightmap.bin"),YP,J9,H9,Z9,Gt,X9=new Set,ot={x:0,y:0,on:!1};addEventListener("pointermove",t=>{ot.x=t.clientX,ot.y=t.clientY,ot.on=!0},{passive:!0});document.documentElement.addEventListener("pointerleave",()=>{ot.on=!1});var $9=matchMedia("(prefers-reduced-motion: reduce)"),so=document.createElement("style");so.textContent=".zz25d { position: absolute; left: -15%; top: -15%; width: 130%; height: 130%; pointer-events: none; display: block; }";document.head.appendChild(so);async function H6(){let t=await J6;YP=new l7({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),YP.setPixelRatio(1),YP.setSize(512,512,!1),YP.setClearColor(0,0),J9=new $t,H9=new fP(2*Math.atan(no*_9/17)/N9,1,1,60),H9.position.set(0,0,17),Z9=new qP(t),Gt=new ye,Gt.add(Z9),J9.add(Gt),requestAnimationFrame(oo)}var Z6=null;function ensureZZ(){return Z6||(Z6=H6());}function X6(t,v){let P=v-t.poseAt,e={y:0,sx:1,sy:1,rz:0,look:null};if(t.still||$9.matches)return e;switch(e.y=Math.sin((v+t.phase)*2*Math.PI/3.1)*.035,t.pose){case"cheer":case"celebrate":{let r=t.pose==="celebrate"?.62:.55,i=Math.floor(P/r),n=P%r/r;if(t.pose==="celebrate"||i<2){e.y=Math.sin(n*Math.PI)*(t.pose==="celebrate"?.16:.09);let s=n<.12?(.12-n)*.9:0;e.sy=1-s,e.sx=1+s*.6}break}case"surprised":{let r=Math.min(1,P/.18);e.sy=1+.06*r,e.sx=1-.035*r,e.y+=.04*r;break}case"sleep":{let r=Math.sin(v*2*Math.PI/3.4);e.y=-.02,e.sy=1+.018*r,e.sx=1-.01*r,e.rz=.09,e.look=[6,-9];break}case"walk":{e.rz=Math.sin(P*2*Math.PI/.5)*.09,e.y=Math.abs(Math.sin(P*2*Math.PI/.5))*.04;break}case"proud":e.look=[0,9];break}return e}function oo(t){requestAnimationFrame(oo);let v=t/1e3,P=Math.min(devicePixelRatio,2),e=[...X9].filter(z=>{if(!z.canvas.isConnected||!z.visible||document.hidden)return!1;let pg=z.canvas.closest&&z.canvas.closest("section.pg");if(pg&&document.documentElement.classList.contains("deck")&&!pg.classList.contains("on"))return!1;return!0});if(!e.length)return;for(let z of e)z.skip=z.css<40&&(z.tick=(z.tick||0)+1)%2===1;let r=e.filter(z=>!z.skip);if(!r.length)return;let i=0,n=0,s=0,o=Math.max(512,...r.map(z=>z.px));for(let z of r)i+z.px>o&&(i=0,n+=s,s=0),z.ax=i,z.ay=n,i+=z.px,s=Math.max(s,z.px);let a=n+s,b=YP.getSize(new Wv);(b.x<o||b.y<a)&&YP.setSize(Math.max(b.x,o),Math.max(b.y,a),!1);let c=YP.getSize(new Wv).y;YP.setScissorTest(!0);for(let z of r){let l=z.canvas.parentElement.getBoundingClientRect(),p=0,u=0,j=X6(z,v);if(z.drag&&(z.drag.on||Math.abs(z.drag.v)>.4||Math.abs(z.drag.yaw)>1))p=0,u=0;else if(!z.still&&!$9.matches){if(ot.on){let m=Math.max(innerWidth,innerHeight)*.35,w=l.left+l.width/2,A=l.top+l.height/2;p=Math.max(-1,Math.min(1,(ot.x-w)/m))*28,u=Math.max(-1,Math.min(1,-(ot.y-A)/m))*14}else[p,u]=eo(v,z.phase);j.look&&([p,u]=j.look)}if(z.yaw+=(p-z.yaw)*.08,z.pitch+=(u-z.pitch)*.08,z.drag&&!z.drag.on){let m=z.drag;if(m.yaw+=m.v,m.v*=.95,Math.abs(m.v)<2){let w=Math.round(m.yaw/360)*360;m.yaw+=(w-m.yaw)*.1,Math.abs(w-m.yaw)<.05&&(m.yaw=m.v=0)}}let f=1;if(!z.still&&z.expr!=="sleepy"&&v>z.blinkAt){let m=(v-z.blinkAt)/.16;m>=1?z.blinkAt=v+2.4+Math.random()*2.8:f=Math.max(.08,Math.abs(Math.cos(m*Math.PI)))}z.face.paint(z.expr,{look:[z.yaw*.6,-z.pitch*.8],blink:f});let x=v-z.swapAt;z.U.uMix.value=Math.min(1,1-Math.pow(1-Math.min(1,x/.28),3)),z.U.uPx.value=z.px/(2*no*_9),Z9.material=z.mat;let g=z.drag&&x<1.2?.04*Math.exp(-x/.16)*Math.cos(x*21):0;Gt.rotation.set(-z.pitch*N9,(z.yaw+(z.drag?z.drag.yaw:0))*N9,j.rz),Gt.position.y=j.y,Gt.scale.set(j.sx*(1+g*.5),j.sy*(1-g),j.sx*(1+g*.5)),YP.setViewport(z.ax,c-z.ay-z.px,z.px,z.px),YP.setScissor(z.ax,c-z.ay-z.px,z.px,z.px),YP.clear(),YP.render(J9,H9)}YP.setScissorTest(!1);let T=YP.domElement;for(let z of r)z.canvas.width!==z.px&&(z.canvas.width=z.canvas.height=z.px),z.ctx.clearRect(0,0,z.px,z.px),z.ctx.drawImage(T,z.ax,z.ay,z.px,z.px,0,0,z.px,z.px)}var ro=new IntersectionObserver(t=>t.forEach(v=>{let P=v.target.__zz;P&&(P.visible=v.isIntersecting)})),io=new ResizeObserver(t=>t.forEach(v=>{let P=v.target.__zz;P&&ao(P)}));function ao(t){let v=t.canvas.parentElement;t.css=v.clientWidth||1,t.px=Math.min(1280,Math.round(t.css*_9*Math.min(devicePixelRatio,2)))}function zo(t,v={}){ensureZZ();t.classList.add("zz25d");let P=vo(v.face||512),e={canvas:t,ctx:t.getContext("2d"),face:P,U:Po(P,{vol:v.vol!=null?v.vol:0}),visible:!0,pose:v.pose||"idle",still:!!v.still,expr:v.expr||to[v.pose]||"default",yaw:0,pitch:0,swapAt:-9,poseAt:performance.now()/1e3,blinkAt:1+Math.random()*3,phase:Math.random()*10};e.mat=new MP({uniforms:e.U,vertexShader:Js,fragmentShader:Hs,side:JP});let r=t.parentElement;r.__zz=e,ao(e),ro.observe(r),io.observe(r),X9.add(e);let i=null;if(v.spin){e.drag={on:!1,yaw:0,v:0};let n=Xs.map(([z])=>z),s=0,o=0,a=null,b=z=>{z.stopPropagation(),a=z.pointerId,r.setPointerCapture(a),e.drag.on=!0,e.drag.v=0,s=z.clientX,o=0,r.classList.add("is-drag")},c=z=>{if(z.pointerId!==a)return;let l=(z.clientX-s)*.6;s=z.clientX,o+=Math.abs(l),e.drag.yaw+=l,e.drag.v=$9.matches?0:l},T=z=>{z.pointerId===a&&(a=null,e.drag.on=!1,r.classList.remove("is-drag"),o<3&&z.type==="pointerup"&&(e.face.keep(),e.expr=n[(n.indexOf(e.expr)+1)%n.length],e.swapAt=performance.now()/1e3))};r.addEventListener("pointerdown",b),r.addEventListener("pointermove",c),r.addEventListener("pointerup",T),r.addEventListener("pointercancel",T),i=()=>{r.removeEventListener("pointerdown",b),r.removeEventListener("pointermove",c),r.removeEventListener("pointerup",T),r.removeEventListener("pointercancel",T)}}return{setVol(val){e.U.uVol.value=val?1:0},setExpr(name){if(name&&name!==e.expr){e.face.keep(),e.expr=name,e.swapAt=performance.now()/1e3}},nextExpr(){let n=Xs.map(([z])=>z);e.face.keep(),e.expr=n[(n.indexOf(e.expr)+1)%n.length],e.swapAt=performance.now()/1e3;return e.expr},getExpr(){return e.expr},update(n){let s=performance.now()/1e3;if(n.still!=null&&(e.still=!!n.still),n.pose&&n.pose!==e.pose){e.pose=n.pose,e.poseAt=s;let o=to[n.pose]||"default";o!==e.expr&&(e.face.keep(),e.expr=o,e.swapAt=s)}},dispose(){i&&i(),X9.delete(e),ro.unobserve(r),io.unobserve(r),e.mat.dispose(),e.U.uFace.value.dispose(),e.U.uFaceOld.value.dispose()}}}window.ZZ3D={mount:zo,get ready(){return ensureZZ();}};})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
;
// Apple 模板的画图助手：只管几何（一台简单的手机：细黑框 + 屏幕），颜色和界面内容在别处。
// 用法：
//   const s = ApplePhone(cv, { frame: '#p01-frame', screen: '#p01-screen', x, y, k });   // 返回屏幕边界里的 svg（按 393 × 852 pt 排）
//   ApplePhone.chat(s);                     // 在屏幕里画正在聊的天、状态栏的时间和信号（设计稿零件，见 assets/island/island.js）
// 屏幕按真实比例（393 × 852 pt，圆角 55）乘 k 放大；外面一圈 7pt × k 的黑框，圆角同心。框和屏幕都可以被父元素裁掉。
(function () {
  if (window.ApplePhone) return;
  function ApplePhone(cv, o) {
    const k = o.k, B = (o.bezel ?? 7) * k, W = 393 * k, H = 852 * k, R = 55 * k;
    const frame = cv.querySelector(o.frame), host = cv.querySelector(o.screen);
    Object.assign(frame.style, { position: 'absolute', left: o.x - B + 'px', top: o.y - B + 'px', width: W + 2 * B + 'px', height: H + 2 * B + 'px', borderRadius: R + B + 'px', background: '#0b0b0c' });
    Object.assign(host.style, { position: 'absolute', left: o.x + 'px', top: o.y + 'px', width: W + 'px', height: H + 'px' });
    const svg = Kit.design(host).querySelector('svg');
    svg.setAttribute('viewBox', '0 0 393 852');
    return svg;
  }
  // 屏幕内容：聊天主屏 + 状态栏的时间和信号电池（中线对到胶囊中线 y = 29）
  ApplePhone.chat = function (s) {
    Island.chat(s, 0, 0, 393, 852, { r: 55 });
    Island.el('text', { class: 'isl-clock', x: 50, y: 29 + .352 * 17, 'font-size': 17, 'text-anchor': 'middle' }, s).textContent = '9:41';
    Island.sysIcons(s, 306, 29 - 6 * .9, .9, 'isl-sys');
  };
  window.ApplePhone = ApplePhone;
})();

// ══ 软件呈现的零件（2026-10-31）：用在什么内容、什么时候不用，写在 apple.css 同名一节的开头。演示页在 风格库/组件演示/apple-软件呈现/。
// 坐标都按 1920 × 1080 的画布算（页面被翻页缩放也一样）。在 Kit.page 写入场动画之前调用：动画的起始状态会让量到的位置偏掉；实在要先动画，就自己传 uiRect。
//
//   AppleCrop(box, { focus: [x, y, w, h], fit: 'width', at: [ax, ay] })
//     box 是 .apple-crop 格子，里面放一个 .apple-crop-src（截图 <img> 或代码画的界面），focus 是要看的那块在源界面里的坐标。
//     fit：'width' 让这块宽度撑满格子（默认）；'height'；'contain'；或者直接给数字当放大倍数。at：这块左上角落在格子里的位置，默认居中。
//   ApplePullout(cv, { ui: '#p05-ui', region: [x, y, w, h], to: [x, y], scale: 1.8, mark: true, radius: 20 })
//     把界面里的一块抽出来，放大 scale 倍放到 to；region 按源界面自己的坐标。mark 在原处画一圈蓝框。返回抽出来的那块。
//   AppleConstruct(cv, { target: '#p07-toggle', pad: 120, r: 半径 })
//     在组件下面画构造线：转角的圆、穿过圆心的线、中线。target 也可以是 [x, y, w, h]。
(function () {
  if (window.AppleCrop) return;
  const $ = (cv, s) => (typeof s === 'string' ? cv.querySelector(s) : s);
  const scaleOf = (cv) => { const r = cv.getBoundingClientRect(); return r.width / cv.offsetWidth || 1; };
  function rectIn(cv, el) {   // el 在画布坐标里的位置和大小
    const k = scaleOf(cv), c = cv.getBoundingClientRect(), r = el.getBoundingClientRect();
    return [(r.left - c.left) / k, (r.top - c.top) / k, r.width / k, r.height / k];
  }
  function natural(el) {
    if (el.tagName === 'IMG') return [el.naturalWidth, el.naturalHeight];
    if (el.tagName === 'svg' && el.viewBox && el.viewBox.baseVal && el.viewBox.baseVal.width) return [el.viewBox.baseVal.width, el.viewBox.baseVal.height];
    return [el.offsetWidth, el.offsetHeight];
  }

  const later = (el, fn) => { if (el.tagName === 'IMG' && !(el.complete && el.naturalWidth)) { el.addEventListener('load', fn, { once: true }); return true; } };

  function AppleCrop(box, o) {
    const src = box.querySelector('.apple-crop-src');
    if (later(src, () => AppleCrop(box, o))) return;
    const [fx, fy, fw, fh] = o.focus, bw = box.offsetWidth, bh = box.offsetHeight;
    const s = typeof o.fit === 'number' ? o.fit : o.fit === 'height' ? bh / fh : o.fit === 'contain' ? Math.min(bw / fw, bh / fh) : bw / fw;
    const [ax, ay] = o.at || [(bw - fw * s) / 2, (bh - fh * s) / 2];
    const [nw, nh] = natural(src);
    Object.assign(src.style, { width: nw + 'px', height: nh + 'px', transform: `translate(${ax - fx * s}px, ${ay - fy * s}px) scale(${s})` });
    return s;
  }

  function ApplePullout(cv, o) {
    const ui = $(cv, o.ui);
    if (later(ui, () => ApplePullout(cv, o))) return;
    const [ux, uy, uw] = o.uiRect || rectIn(cv, ui), k = uw / natural(ui)[0];
    const [rx, ry, rw, rh] = o.region, s = k * (o.scale || 1.8), r = o.radius ?? 20;
    if (o.mark !== false) {
      const m = document.createElement('div'); m.className = 'apple-origin';
      Object.assign(m.style, { left: ux + rx * k + 'px', top: uy + ry * k + 'px', width: rw * k + 'px', height: rh * k + 'px', borderRadius: r / (o.scale || 1.8) + 'px' });
      cv.appendChild(m);
    }
    const box = document.createElement('div'); box.className = 'apple-pulled';
    Object.assign(box.style, { left: o.to[0] + 'px', top: o.to[1] + 'px', width: rw * s + 'px', height: rh * s + 'px', borderRadius: r + 'px' });
    const copy = ui.cloneNode(true);
    copy.removeAttribute('id'); copy.classList.remove('apple-lift');
    const [nw, nh] = natural(ui);
    Object.assign(copy.style, { position: 'absolute', left: 0, top: 0, margin: 0, width: nw + 'px', height: nh + 'px', boxShadow: 'none', transformOrigin: '0 0',
      transform: `translate(${-rx * s}px, ${-ry * s}px) scale(${s})` });
    box.appendChild(copy); cv.appendChild(box);
    return box;
  }

  function AppleConstruct(cv, o) {
    const t = Array.isArray(o.target) ? o.target : rectIn(cv, $(cv, o.target));
    const [x, y, w, h] = t, pad = o.pad ?? 120;
    const el = Array.isArray(o.target) ? null : $(cv, o.target);
    const br = el ? getComputedStyle(el).borderTopLeftRadius : '', css = br.endsWith('%') ? parseFloat(br) / 100 * Math.min(w, h) : parseFloat(br) || 0;
    const r = Math.min(o.r ?? (css || h / 2), w / 2, h / 2);
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'apple-construct');
    const W = w + pad * 2, H = h + pad * 2;
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    Object.assign(svg.style, { left: x - pad + 'px', top: y - pad + 'px' });
    const add = (tag, a) => { const n = document.createElementNS(ns, tag); for (const kk in a) n.setAttribute(kk, a[kk]); svg.appendChild(n); };
    const L = pad, T = pad, R = pad + w, B = pad + h;
    const cs = w - 2 * r < 1 ? [[L + w / 2, T + h / 2]] : [[L + r, T + r], [R - r, T + r], [L + r, B - r], [R - r, B - r]].filter((p, i, a) => a.findIndex((q) => q[0] === p[0] && q[1] === p[1]) === i);
    cs.forEach(([cx, cy]) => { add('circle', { cx, cy, r }); add('line', { x1: cx, y1: 0, x2: cx, y2: H }); });
    if (cs.length === 1) add('circle', { cx: cs[0][0], cy: cs[0][1], r: r + pad * .45 });
    add('line', { x1: 0, y1: T + h / 2, x2: W, y2: T + h / 2 });
    if (h > 2 * r + 1) { add('line', { x1: 0, y1: T + r, x2: W, y2: T + r }); add('line', { x1: 0, y1: B - r, x2: W, y2: B - r }); }
    add('rect', { x: L, y: T, width: w, height: h, rx: r });
    cv.insertBefore(svg, cv.firstChild);
    return svg;
  }

  Object.assign(window, { AppleCrop, ApplePullout, AppleConstruct });
})();
;
// styles/darkgrid.js：暗场结构的画图助手。只管几何（算点、生成 SVG 元素），
// 颜色、线宽、透明度全部交给 darkgrid.css 里的类名，换强调色、底色时不用改这里。
// 画出来的都是 SVG 矢量：PDF 里是矢量，Figma 抓取拿到的也是可编辑的形状。
//
// 页面里怎么用（页面文件装进来时脚本同步执行，Kit.page 注册入场动画之前图就画好了）：
//   const A = DG.axo({ ox: 1100, oy: 300, s: .6 });            轴测视角。整套页面用同一个角度（DG.VIEW），
//                                                              光从左上来，板的侧面在右下，阴影往右下落。
//   const face = DG.plate(svg, A, { w: 390, h: 844, z: 0, t: 8, r: 44, cls: '' });
//                                                              一块有厚度的板（层、卡片、屏幕）。返回板面坐标系的 <g>，
//                                                              往里画的东西按 0..w、0..h 的平面坐标写，自动贴在板面上。
//   DG.box(svg, A, { x, y, z, w, d, h })                        一个立方块（日历格、柱子、台阶）。
//   DG.boxes(svg, A, [{…}, {…}])                                一组立方块，自动按从远到近排序再画，遮挡关系才对。
//   DG.leader(svg, [x1, y1], [x2, y2], { shape: 'curve' | 'elbow', dot: true })
//                                                              引线：起点一个圆点，终点对齐到标签列的竖线上。
//   DG.fan(svg, [x, y], [[x2, y2], …], { reverse: false })      扇形连线：一点汇入多点（reverse 为多点汇入一点）。
//   DG.units(svg, { x, y, cols, rows, w, h, gx, gy, on, r })    计数点阵：一格一个单位，前 on 个点亮（例如 73%）。
//   const V = DG.persp(stage, { ox, oy, rx: 55, rz: -30, d: 2600, s: .9, t: 16 })
//                                                              真透视（近大远小）。大屏、整页界面放进空间里用它，不用 DG.axo：
//                                                              平行投影没有近大远小，板子一大、倾得一陡就会看成反透视（后面反而变宽）。
//                                                              stage 是 left:0 top:0、按界面原尺寸写宽高的块，界面和要贴在板面上的框都放进去，
//                                                              按 0..w、0..h 的平面坐标写，跟着同一个变换走。V.pt(x, y, z) 把板面坐标换成页面坐标，
//                                                              V.quad() 是板面四个角，V.enter(a, b) 是线段 a→b 进到板面的那一点（引线换色用）。
//   DG.el(tag, attrs, parent)                                   建任意 SVG 元素。带 rx 的 rect 自动加 data-squircle（丝滑圆角）。
(function () {
  if (window.DG) return;
  const NS = 'http://www.w3.org/2000/svg';
  const R = Math.PI / 180;

  function el(tag, attrs = {}, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    // 圆角矩形一律走丝滑圆角：smooth-corners.js 会把带 data-squircle 的 rect 换成同位置的平滑路径
    if (tag === 'rect' && parseFloat(attrs.rx ?? attrs.ry) > 0 && !e.hasAttribute('data-squircle')) e.setAttribute('data-squircle', '');
    if (parent) parent.appendChild(e);
    return e;
  }
  const f = (n) => +n.toFixed(2);

  // 轴测视角：先绕竖轴转 rz，再向后倒 rx，正交投影（没有透视，所以全是仿射变换，SVG 和 PDF 都是矢量）。
  // 默认角度取自销售页的等距日历和分层图（rotateX 58° rotateZ -38°）。
  const VIEW = { rz: -38, rx: 58 };
  function axo(o = {}) {
    const rz = (o.rz ?? VIEW.rz) * R, rx = (o.rx ?? VIEW.rx) * R, k = o.s ?? 1, ox = o.ox ?? 0, oy = o.oy ?? 0;
    const c = Math.cos(rz), s = Math.sin(rz), cx = Math.cos(rx), sx = Math.sin(rx);
    // 平面坐标 (x, y) 在高度 z 上 → 屏幕坐标
    const P = (x, y, z = 0) => [f(ox + k * (x * c - y * s)), f(oy + k * ((x * s + y * c) * cx - z * sx))];
    // 高度 z 的水平面 → SVG matrix，往里画平面图形就躺在这个面上
    const M = (z = 0, x = 0, y = 0) => {
      const [e, g] = P(x, y, z);
      return `matrix(${f(k * c)} ${f(k * s * cx)} ${f(-k * s)} ${f(k * c * cx)} ${e} ${g})`;
    };
    // 某个方向的法线在屏幕上朝下（朝观众）时，这一面看得见
    const faces = (nx, ny) => (nx * s + ny * c) * cx > 0.001;
    return { P, M, faces, k, rz: o.rz ?? VIEW.rz, rx: o.rx ?? VIEW.rx, lift: k * sx };
  }

  // 圆角矩形外轮廓采样成点（每个角 10 段）
  function outline(x, y, w, h, r) {
    r = Math.min(r || 0, w / 2, h / 2);
    if (!r) return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    const pts = [];
    const corner = (cx, cy, a0) => { for (let i = 0; i <= 10; i++) { const a = (a0 + i * 9) * R; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
    corner(x + w - r, y + r, -90); corner(x + w - r, y + h - r, 0); corner(x + r, y + h - r, 90); corner(x + r, y + r, 180);
    return pts;
  }
  // 凸包（Andrew 单调链）：板的侧面 = 上下两个面的点合起来的外轮廓
  function hull(pts) {
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of p.reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }
  const poly = (pts) => pts.map((q) => q.join(',')).join(' ');

  // 一块有厚度的板。cls 加在整组上（例如 'is-accent' 让板变成强调色实色板）。
  function plate(svg, A, o) {
    const { x = 0, y = 0, w, h, z = 0, t = 6, r = 0, cls = '' } = o;
    const g = el('g', { class: `darkgrid-plate ${cls}`.trim() }, svg);
    const ring = outline(x, y, w, h, r);
    if (t > 0) {
      // 侧面 = 上下两个面合起来的外轮廓，挖掉顶面（evenodd），所以暗玻璃板的面还是透的
      const top = ring.map(([px, py]) => A.P(px, py, z)), bot = ring.map(([px, py]) => A.P(px, py, z - t));
      const loop = (pts) => 'M' + pts.map((q) => q.join(' ')).join('L') + 'Z';
      el('path', { class: 'darkgrid-plate-edge', d: loop(hull(top.concat(bot))) + loop(top) }, g);
    }
    const face = el('g', { transform: A.M(z, x, y) }, g);
    el('rect', { class: 'darkgrid-plate-face', x: 0, y: 0, width: w, height: h, rx: r }, face);
    const content = el('g', { class: 'darkgrid-plate-ink' }, face);
    content.plateGroup = g;
    return content;
  }

  // 立方块：三个看得见的面分别上类名 top / side-a / side-b，光从左上来
  function box(svg, A, o) {
    const { x, y, z = 0, w, d, h, cls = '' } = o;
    const g = el('g', { class: `darkgrid-box ${cls}`.trim() }, svg);
    const P = A.P;
    const sides = [
      { n: [0, 1], q: [[x, y + d], [x + w, y + d]] }, { n: [1, 0], q: [[x + w, y], [x + w, y + d]] },
      { n: [0, -1], q: [[x + w, y], [x, y]] }, { n: [-1, 0], q: [[x, y + d], [x, y]] }];
    let i = 0;
    for (const sd of sides) {
      if (!A.faces(...sd.n)) continue;
      const [a, b] = sd.q;
      el('polygon', { class: i++ ? 'side-b' : 'side-a', points: poly([P(a[0], a[1], z), P(b[0], b[1], z), P(b[0], b[1], z + h), P(a[0], a[1], z + h)]) }, g);
    }
    el('polygon', { class: 'top', points: poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)]) }, g);
    return g;
  }

  // 一组立方块：按离相机从远到近排序后再画（同一位置从下往上），遮挡关系才对。list 里每项和 box() 的参数一样
  function boxes(svg, A, list) {
    const rz = A.rz * R, depth = (b) => (b.x + b.w / 2) * Math.sin(rz) + (b.y + b.d / 2) * Math.cos(rz);
    return list.slice().sort((a, b) => depth(a) - depth(b) || (a.z || 0) - (b.z || 0)).map((b) => box(svg, A, b));
  }

  // 引线：起点圆点 → 终点。curve 是 S 形曲线，elbow 是带小圆角的折线（先横走，再竖，再横到标签）。
  function leader(svg, a, b, o = {}) {
    const { shape = 'curve', dot = true, cls = '', bend } = o;
    const [x1, y1] = a, [x2, y2] = b;
    let d;
    if (shape === 'elbow') {
      const xm = bend ?? (x1 + x2) / 2, rr = Math.min(12, Math.abs(y2 - y1) / 2, Math.abs(xm - x1), Math.abs(x2 - xm));
      const sy = Math.sign(y2 - y1) || 1, sx = Math.sign(x2 - x1) || 1;
      d = Math.abs(y2 - y1) < 1 ? `M${x1} ${y1} H${x2}` :
        `M${x1} ${y1} H${f(xm - sx * rr)} Q${xm} ${y1} ${xm} ${f(y1 + sy * rr)} V${f(y2 - sy * rr)} Q${xm} ${y2} ${f(xm + sx * rr)} ${y2} H${x2}`;
    } else if (shape === 'line') {
      d = `M${x1} ${y1} L${x2} ${y2}`;
    } else {
      const dx = (x2 - x1) * (bend ?? 0.5);
      d = `M${x1} ${y1} C${f(x1 + dx)} ${y1} ${f(x2 - dx)} ${y2} ${x2} ${y2}`;
    }
    const g = el('g', { class: `darkgrid-leader ${cls}`.trim() }, svg);
    el('path', { d }, g);
    if (dot) el('circle', { class: 'darkgrid-leader-dot', cx: x1, cy: y1, r: 4 }, g);
    return g;
  }

  // 扇形连线：从一点散开到多点（或 reverse：多点汇入一点）。线从起点水平出发，到终点水平进入。
  function fan(svg, from, tos, o = {}) {
    const g = el('g', { class: `darkgrid-fan ${o.cls || ''}`.trim() }, svg);
    for (const to of tos) {
      const [a, b] = o.reverse ? [to, from] : [from, to];
      const dx = (b[0] - a[0]) * (o.bend ?? 0.55);
      el('path', { d: `M${a[0]} ${a[1]} C${f(a[0] + dx)} ${a[1]} ${f(b[0] - dx)} ${b[1]} ${b[0]} ${b[1]}` }, g);
    }
    return g;
  }

  // 计数点阵：cols × rows 个单位，前 on 个点亮。r 是圆角（w/2 = 胶囊，0 = 方格）。
  function units(svg, o) {
    const { x = 0, y = 0, cols, rows, w, h, gx = 4, gy = 4, on = 0, r = 0, cls = '', order = 'row' } = o;
    const g = el('g', { class: `darkgrid-units ${cls}`.trim() }, svg);
    for (let i = 0; i < cols * rows; i++) {
      const col = order === 'col' ? Math.floor(i / rows) : i % cols, row = order === 'col' ? i % rows : Math.floor(i / cols);
      el('rect', { class: i < on ? 'on' : 'off', x: f(x + col * (w + gx)), y: f(y + row * (h + gy)), width: w, height: h, rx: r }, g);
    }
    return g;
  }

  // 每个 SVG 一份共用 defs：#dg-hatch 斜线纹（.darkgrid-span.is-held 用）、#dg-hatch-accent、#dg-glow 光晕渐变。
  // 颜色写在 darkgrid.css 的类名上，所以跟着强调色、底色走。
  function defs(svg) {
    if (svg.querySelector('#dg-hatch')) return svg;
    const d = el('defs', {}, svg);
    for (const [id, cls] of [['dg-hatch', ''], ['dg-hatch-accent', ' is-accent']]) {
      const p = el('pattern', { id, width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, d);
      el('line', { class: 'darkgrid-hatch-line' + cls, x1: 0, y1: 0, x2: 0, y2: 7 }, p);
    }
    const rg = el('radialGradient', { id: 'dg-glow' }, d);
    el('stop', { class: 'darkgrid-glow-a', offset: '0' }, rg);
    el('stop', { class: 'darkgrid-glow-b', offset: '.5' }, rg);
    el('stop', { class: 'darkgrid-glow-c', offset: '1' }, rg);
    return svg;
  }


  // 真透视：交给浏览器做。变换写在 stage 自己身上（perspective() 放在 transform 里，不靠父元素），
  // 透视中心默认是画面中心；板面坐标 → 页面坐标用写给浏览器的同一串变换建矩阵（DOMMatrix），不另写一遍投影公式，
  // 所以贴在板面上的框、引线落点、准星和界面永远对得上。厚度是板面背后两道真的侧墙（右边、近边），也在同一个 3D 空间里。
  function persp(stage, o = {}) {
    const { ox = 0, oy = 0, rx = 55, rz = -30, d = 2600, s = 1, t = 0, c = [960, 540] } = o;
    const w = o.w ?? stage.offsetWidth, h = o.h ?? stage.offsetHeight;
    Object.assign(stage.style, { position: 'absolute', left: '0px', top: '0px', transformOrigin: '0 0', transformStyle: 'preserve-3d',
      transform: `translate(${c[0]}px, ${c[1]}px) perspective(${d}px) translate(${ox - c[0]}px, ${oy - c[1]}px) rotateX(${rx}deg) rotateZ(${rz}deg) scale(${s})` });
    if (t > 0 && !stage.querySelector(':scope > .darkgrid-persp-edge')) {
      const wall = (css) => { const e = document.createElement('i'); e.className = 'darkgrid-persp-edge'; e.setAttribute('aria-hidden', 'true'); Object.assign(e.style, css); stage.prepend(e); };
      wall({ left: '0px', top: h + 'px', width: w + 'px', height: t + 'px', transformOrigin: '0 0', transform: 'rotateX(-90deg)' });   // 近边
      wall({ left: w + 'px', top: '0px', width: t + 'px', height: h + 'px', transformOrigin: '0 0', transform: 'rotateY(90deg)' });    // 右边
    }
    // 直接用写给浏览器的那串变换建矩阵：页面还没显示（翻页时被隐藏）也能算，结果和浏览器画出来的一致
    const M = new DOMMatrix(stage.style.transform);
    const pt = (x, y, z = 0) => { const q = M.transformPoint(new DOMPoint(x, y, z, 1)); return [f(q.x / q.w), f(q.y / q.w)]; };
    const quad = () => [pt(0, 0), pt(w, 0), pt(w, h), pt(0, h)];
    // 透视下板边投到屏幕上仍是直线，所以在屏幕上和四条边求交就够了，不用反算回板面
    const enter = (a, b) => {
      const Q = quad(); let best = 1;
      for (let i = 0; i < 4; i++) {
        const p = Q[i], q = Q[(i + 1) % 4], r = [b[0] - a[0], b[1] - a[1]], e = [q[0] - p[0], q[1] - p[1]];
        const den = r[0] * e[1] - r[1] * e[0]; if (Math.abs(den) < 1e-9) continue;
        const u = ((p[0] - a[0]) * e[1] - (p[1] - a[1]) * e[0]) / den, v = ((p[0] - a[0]) * r[1] - (p[1] - a[1]) * r[0]) / den;
        if (u >= 0 && u <= 1 && v >= 0 && v <= 1) best = Math.min(best, u);
      }
      return [f(a[0] + (b[0] - a[0]) * best), f(a[1] + (b[1] - a[1]) * best)];
    };
    return { pt, quad, enter, w, h };
  }

  window.DG = { VIEW, axo, persp, plate, box, boxes, leader, fan, units, defs, el, outline, hull, poly };
})();
;
// 技术图解的轴测爆炸图（风格模板 2.0，2026-10-22）。原则卡在 technical.md：主图是平行投影的空间视角。
// 一台相机，和风格库 04 页（src/technical/gen.py）同一台：x 轴向右下 16°，y 轴向左下 38° 并缩短到 0.62。
// 平行投影在同一高度上是仿射的，所以板面上的设计稿边界用一个 matrix() 就能准确贴上去，仍然是矢量。
//
// 用法：const A = TA({ OX, OY, s });        OX, OY：板面原点 (0, 0, 0) 在页面上的位置；s：录屏单位放大几倍
//   A.P(x, y, z)                           板面坐标（px）→ 页面坐标
//   A.outline(w, h, r, x0, y0)             Apple 连续曲率圆角矩形沿边取点（r 可以是 [左上, 右上, 右下, 左下]）
//   A.sheet(g, Q, z, t, cls)               一块薄板：侧面 → 底边 → 右侧竖边 → 顶面（cls 是顶面的类，默认 technical-leaf）
//   A.ghost(g, Q, z)                       虚线空位：别家的、被拿走的位置
//   A.layer(parent)                        在 parent 里加一张整页大小的 svg，返回里面的 <g>（叠放顺序 = DOM 顺序）
//   A.ui(parent, z, x0, y0, w, h, draw)    设计稿边界：放在板面 (x0, y0) 处、w × h（录屏单位），draw(svg) 往里画
//   A.line(g, [x, y, z], [x, y, z], cls)   两点连线（投影虚线、对位线）
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, parent) => Island.el(tag, attrs, parent);
  window.TA = function ({ OX, OY, s = 1 }) {
    const AX = 16 * Math.PI / 180, AY = 38 * Math.PI / 180, KY = .62;
    const ca = Math.cos(AX), sa = Math.sin(AX), cb = -KY * Math.cos(AY), sb = KY * Math.sin(AY);
    const P = (x, y, z = 0) => [OX + x * ca + y * cb, OY + x * sa + y * sb - z];
    const pt = (q) => q.map((v) => v.toFixed(1)).join(' ');
    function outline(w, h, r, x0 = 0, y0 = 0, n = 160) {
      const tmp = document.createElementNS(NS, 'svg');
      document.body.appendChild(tmp);
      const p = el('path', { d: Island.shape(w, h, r, x0, y0) }, tmp), len = p.getTotalLength(), q = [];
      for (let i = 0; i < n; i++) { const a = p.getPointAtLength(len * i / n); q.push([a.x, a.y]); }
      tmp.remove();
      return q;
    }
    function sheet(g, Q, z, t = 4, cls = 'technical-leaf') {
      const at = (a, zz) => P(a[0], a[1], zz);
      for (let i = 0; i < Q.length; i++) {
        const a = Q[i], b = Q[(i + 1) % Q.length];
        el('polygon', { class: 'technical-leaf-side', points: [at(a, z), at(b, z), at(b, z - t), at(a, z - t)].map(pt).join(' ') }, g);
      }
      el('polygon', { class: 'technical-leaf-edge', points: Q.map((a) => pt(at(a, z - t))).join(' ') }, g);
      return el('polygon', { class: cls, points: Q.map((a) => pt(at(a, z))).join(' ') }, g);
    }
    const ghost = (g, Q, z) => el('polygon', { class: 'technical-ghost', points: Q.map((a) => pt(P(a[0], a[1], z))).join(' ') }, g);
    function layer(parent) {
      const v = document.createElementNS(NS, 'svg');
      v.setAttribute('class', 'technical-axo'); v.setAttribute('viewBox', '0 0 1920 1080'); v.setAttribute('fill', 'none'); v.setAttribute('aria-hidden', 'true');
      parent.appendChild(v);
      return el('g', {}, v);
    }
    function ui(parent, z, x0, y0, w, h, draw) {
      const host = document.createElement('pf-design');
      host.className = 'technical-axo-ui'; host.setAttribute('css', 'assets/island/island.css');
      host.innerHTML = `<svg viewBox="${x0} ${y0} ${w} ${h}"></svg>`;
      const o = P(x0 * s, y0 * s, z);
      Object.assign(host.style, { width: w * s + 'px', height: h * s + 'px', transform: `matrix(${ca}, ${sa}, ${cb}, ${sb}, ${o[0]}, ${o[1]})` });
      parent.appendChild(host);
      draw(Kit.design(host).querySelector('svg'));
      return host;
    }
    const line = (g, a, b, cls) => { const p = P(...a), q = P(...b); return el('line', { class: cls, x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, g); };
    return { P, outline, sheet, ghost, layer, ui, line, s };
  };
})();

// 正视图（冲 2026-10-22：每页用什么视图看这一页的内容，爆炸图不是每页都用）。并排比较几个状态、把真实界面当试件看时用正视图。
// TF.phoneTop(g, { x, y, s, H })：手机顶部一截的正视图。x, y：外框左上角；s：录屏单位放大倍数；H：露出的屏幕高度（录屏单位）。
//   画外框（黑边 10、屏幕圆角 46、外框圆角 56，同心）、屏幕边和底部的断裂线；返回屏幕左上角 SX, SY 和断开处 cutY，设计稿边界按它摆。
(function () {
  let n = 0;
  window.TF = {
    phoneTop(g, { x, y, s, H, BZ = 10, R = 46 }) {
      const el = (t, a, p) => Island.el(t, a, p), W = (358 + BZ * 2) * s, SX = x + BZ * s, SY = y + BZ * s, cutY = SY + H * s, id = 'tf-clip-' + (++n);
      const c = el('clipPath', { id }, el('defs', {}, g.ownerSVGElement || g));
      el('rect', { x: x - 30, y: y - 30, width: W + 60, height: cutY - y + 30, 'data-keep-rect': 1 }, c);
      const body = el('g', { 'clip-path': `url(#${id})` }, g);
      el('path', { class: 'technical-fv-phone', d: Island.shape(W, (H + BZ) * s + 400, [(R + BZ) * s, (R + BZ) * s, 0, 0], x, y) }, body);
      el('path', { class: 'technical-fv-glass', d: Island.shape(358 * s, H * s + 400, [R * s, R * s, 0, 0], SX, SY) }, body);
      const a = x - 10, b = x + W + 10, m = x + W * .62;
      el('path', { class: 'technical-fv-cut', d: `M${a} ${cutY}H${m - 10}L${m - 3} ${cutY - 10}L${m + 3} ${cutY + 10}L${m + 10} ${cutY}H${b}` }, g);
      return { SX, SY, W, cutY };
    },
  };
})();
