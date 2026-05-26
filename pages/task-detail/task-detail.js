Page({
  data: {
    id: null,
    task: null
  },

  onLoad(options) {
    this.setData({ id: Number(options.id) || null })
  },

  onShow() {
    const app = getApp()
    const task = (app.globalData.tasks || []).find(t => t.id === this.data.id)
    this.setData({ task: task || null })
  },

  handleFinish() {
    const id = this.data.id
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
    this.onShow()
  }
})
