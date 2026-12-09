const { tasks } = require('./tasks');
const { weeklyReport, personalReport } = require('./report');

// node src/app.js [ngày] [tên]: không có tên thì in báo cáo chung của nhóm.
const [date, name] = process.argv.slice(2);
// Ngày nhập theo kiểu Việt Nam: ngày/tháng/năm.
const [d, m, y] = date ? date.split('/') : [];
const now = date ? new Date(`${y}-${m}-${d}T17:00:00`) : new Date();
console.log(name ? personalReport(tasks, now, name) : weeklyReport(tasks, now));
