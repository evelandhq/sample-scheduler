import { defineSchedule } from 'eve/schedules';
import eve from '../channels/eve';

export default defineSchedule({
  // 每小时的 00 分和 30 分触发
  cron: '0,30 * * * *',
  async run({ receive, waitUntil, appAuth }) {
    // 使用 waitUntil 延长后台 Cron 任务的生命周期，并把要执行的工作分发给渠道 (Channel)
    waitUntil(
      receive(eve, {
        message:
          '为开发者生成一条简短、温馨且带有一点幽默感的休息与喝水提醒，并附带一条关于编程或 AI 的有趣冷知识。',
        target: { channelId: 'general' },
        auth: appAuth,
      }),
    );
  },
});
