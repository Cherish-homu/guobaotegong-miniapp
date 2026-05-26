const api = require('../../utils/api')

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

  async handleFinish() {
    const id = this.data.id
    const app = getApp()
    if (!id) return

    try {
      const user = await api.finishTask(id)
      app.globalData.user = user
      wx.setStorageSync('gb_user', user)

      const tasks = await api.getTasks()
      app.globalData.tasks = tasks
      wx.setStorageSync('gb_tasks', tasks)

      wx.showToast({ title: '任务完成 +积分', icon: 'success' })
      this.onShow()
    } catch (e) {
      wx.showToast({ title: '提交失败，请重试', icon: 'none' })
    }
  }
})
