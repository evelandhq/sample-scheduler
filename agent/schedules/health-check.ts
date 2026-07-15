import { defineSchedule } from 'eve/schedules';

export default defineSchedule({
  // 每5分钟执行一次
  cron: '5 * * * *',
  markdown:
    '检查一下系统的运行状态和内存使用情况，生成一份简短的每日健康巡检简报，并以项目清单的形式给出建议。',
});
