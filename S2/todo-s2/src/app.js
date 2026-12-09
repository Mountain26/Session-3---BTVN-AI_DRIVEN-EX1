const { tasks } = require('./tasks');
const { weeklyReport, personalReport, todayReport } = require('./report');

// node src/app.js [ngày] [tên|--hom-nay]: không có tên thì in báo cáo chung của nhóm.
const args = process.argv.slice(2);
const isToday = args.includes('--hom-nay');
const [date, name] = args.filter(a => a !== '--hom-nay');
const now = date ? new Date(date + 'T17:00:00') : new Date();
const output = isToday
  ? todayReport(tasks, now)
  : name
    ? personalReport(tasks, now, name)
    : weeklyReport(tasks, now);
console.log(output);
