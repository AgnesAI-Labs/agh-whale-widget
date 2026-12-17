// AGH community plugin: 「小鲸鱼记账挂件」知识与契约。
//
// 源包是一个网页界面右下角的常驻挂件：它向旧宿主的网页服务注册了约三十条
// 本地 HTTP 接口（气泡设置、图库、音频片段、记账、厂商模板等），把一段脚本
// 注入首页 HTML，并读取宿主的凭据服务、会话事件与账号余额服务。这些都属于
// 宿主进程自身的网页/凭据/会话面：AGH 的社区插件面（tools、skills、hooks、
// projections、services、slots、resources、eventLog、providers、profileRuntime、
// self）没有「注册网页路由」「改写首页 HTML」「读写宿主凭据」这些入口，因此
// 本包不声明它们，也不伪造等价的本地文件或环境变量通道。
//
// 可以完整保留的是挂件的知识面：余额观测与消费累计口径、逐轮 token 换算、
// 工作日峰谷时段、泡泡模块类型与加权随机出泡、厂商余额/额度模板的接口形态
// 与字段路径、以及各类提示/音效事件的行为约定。这些写成一份随包技能，代理
// 依据调用方提供的读数、会话事件与接口返回照做即可，不需要宿主新增能力。

import { readFileSync } from 'node:fs'

const SKILL_PATH = new URL('./SKILL.md', import.meta.url)

const SKILL_DESCRIPTION =
  '小鲸鱼记账挂件的观测与配置契约：DeepSeek 余额（下降计消费、上升记余额调整）、今日已用累计、按真实 token 用量换算的每轮消耗、工作日峰谷时段、自定义泡泡模块（文本/随机语句/图片/随机图片/余额类/今日已用/峰谷/对话名）与加权随机、以及多厂商余额/额度/订阅模板的接口形态与字段路径。'

/** 宿主入口：只注册一份说明挂件行为契约的技能，不注册工具、不发起请求。 */
export const main = {
  inject: ['skills'],
  apply(ctx) {
    if (!ctx.skills || typeof ctx.skills.register !== 'function') return
    ctx.skills.register({
      name: 'whale-widget',
      description: SKILL_DESCRIPTION,
      body: readFileSync(SKILL_PATH, 'utf8'),
    })
  },
}
