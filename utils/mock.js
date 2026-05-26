const defaultUser = {
  nickName: '井同学',
  college: '计算机学院',
  className: '大数据2402班',
  score: 80,
  finishedCount: 0
}

const defaultTasks = [
  {
    id: 1,
    title: '果园病虫巡查',
    level: '简单',
    score: 10,
    status: 'doing',
    deadline: '2026-05-27',
    desc: '在模拟果园地图中标注至少 2 处疑似病虫害点位，并给出初步处理建议。'
  },
  {
    id: 2,
    title: '农残检测问答',
    level: '中等',
    score: 20,
    status: 'doing',
    deadline: '2026-05-28',
    desc: '完成农残安全知识答题，正确率达到 80% 以上可完成任务。'
  },
  {
    id: 3,
    title: '智慧施肥策略挑战',
    level: '困难',
    score: 30,
    status: 'doing',
    deadline: '2026-05-29',
    desc: '基于土壤湿度与作物生长阶段，制定一份 3 日施肥施水策略。'
  }
]

const defaultReports = [
  {
    id: 1,
    content: '示例：发现果树叶片有轻微斑点，已上传照片并标注位置。',
    type: '病虫害',
    date: '2026-05-25 19:20',
    images: []
  }
]

module.exports = {
  defaultUser,
  defaultTasks,
  defaultReports
}
