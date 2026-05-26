const api = require('../../utils/api')

Page({
  data: {
    tasks: [],
    doingCount: 0,
    doneCount: 0
  },

  onShow() {
    this.refreshData()
  },

  async refreshData() {
    const app = getApp()
    try {
      const tasks = await api.getTasks()
      app.globalData.tasks = tasks
      wx.setStorageSync('gb_tasks', tasks)
      const doingCount = tasks.filter(t => t.status !== 'done').length
      const doneCount = tasks.length - doingCount
      this.setData({ tasks, doingCount, doneCount })
    } catch (e) {
      const tasks = app.globalData.tasks || []
      const doingCount = tasks.filter(t => t.status !== 'done').length
      const doneCount = tasks.length - doingCount
      this.setData({ tasks, doingCount, doneCount })
      wx.showToast({ title: '后端未连接，已用本地数据', icon: 'none' })
    }
  },

  goDetail(e) {
    const id = Number(e.currentTarget.dataset.id)
    wx.navigateTo({ url: `/pages/task-detail/task-detail?id=${id}` })
  },

  async handleFinish(e) {
    const id = Number(e.currentTarget.dataset.id)
    const app = getApp()

    try {
      const user = await api.finishTask(id)
      app.globalData.user = user
      wx.setStorageSync('gb_user', user)
      await this.refreshData()
      wx.showToast({ title: '任务完成 +积分', icon: 'success' })
    } catch (err) {
      wx.showToast({ title: '提交失败，请重试', icon: 'none' })
    }
  }
})
