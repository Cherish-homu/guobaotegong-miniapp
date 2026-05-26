const { defaultUser, defaultTasks, defaultReports } = require('../../utils/mock')

Page({
  data: {
    user: {}
  },

  onShow() {
    const app = getApp()
    this.setData({ user: app.globalData.user || {} })
  },

  resetData() {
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

    this.setData({ user })
    wx.showToast({ title: '已重置', icon: 'success' })
  }
})
