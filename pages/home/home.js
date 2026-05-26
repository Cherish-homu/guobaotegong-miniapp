Page({
  data: {
    tasks: [],
    doingCount: 0,
    doneCount: 0
  },

  onShow() {
    this.refreshData()
  },

  refreshData() {
    const app = getApp()
    const tasks = app.globalData.tasks || []
    const doingCount = tasks.filter(t => t.status !== 'done').length
    const doneCount = tasks.length - doingCount
    this.setData({ tasks, doingCount, doneCount })
  },

  goDetail(e) {
    const id = Number(e.currentTarget.dataset.id)
    wx.navigateTo({ url: `/pages/task-detail/task-detail?id=${id}` })
  },

  handleFinish(e) {
    const id = Number(e.currentTarget.dataset.id)
    const app = getApp()
    const oldTasks = app.globalData.tasks || []
    const oldTarget = oldTasks.find(t => t.id === id)
    if (!oldTarget || oldTarget.status === 'done') return

    const tasks = oldTasks.map(task => task.id === id ? { ...task, status: 'done' } : task)
    const user = app.globalData.user
    user.score += oldTarget.score
    user.finishedCount += 1

    app.globalData.tasks = tasks
    app.globalData.user = user

    wx.setStorageSync('gb_tasks', tasks)
    wx.setStorageSync('gb_user', user)

    wx.showToast({ title: '任务完成 +积分', icon: 'success' })
    this.refreshData()
  }
})
