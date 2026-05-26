const { defaultUser, defaultTasks, defaultReports } = require('../../utils/mock')
const api = require('../../utils/api')

Page({
  data: {
    user: {}
  },

  onShow() {
    const app = getApp()
    this.setData({ user: app.globalData.user || {} })
  },

  async resetData() {
    const app = getApp()

    const user = JSON.parse(JSON.stringify(defaultUser))
    const tasks = JSON.parse(JSON.stringify(defaultTasks))
    const reports = JSON.parse(JSON.stringify(defaultReports))

    app.globalData.user = user
    app.globalData.tasks = tasks
    app.globalData.reports = reports

    wx.setStorageSync('gb_user', user)
    wx.setStorageSync('gb_tasks', tasks)
    wx.setStorageSync('gb_reports', reports)

    try {
      const serverUser = await api.login(user.nickName)
      app.globalData.user = serverUser
      wx.setStorageSync('gb_user', serverUser)
      this.setData({ user: serverUser })
    } catch (e) {
      this.setData({ user })
    }

    wx.showToast({ title: '已重置', icon: 'success' })
  }
})
