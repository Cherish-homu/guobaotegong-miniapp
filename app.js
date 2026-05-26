const { defaultUser, defaultTasks, defaultReports } = require('./utils/mock')

App({
  globalData: {
    user: null,
    tasks: [],
    reports: []
  },

  onLaunch() {
    const user = wx.getStorageSync('gb_user') || defaultUser
    const tasks = wx.getStorageSync('gb_tasks') || defaultTasks
    const reports = wx.getStorageSync('gb_reports') || defaultReports

    this.globalData.user = user
    this.globalData.tasks = tasks
    this.globalData.reports = reports

    wx.setStorageSync('gb_user', user)
    wx.setStorageSync('gb_tasks', tasks)
    wx.setStorageSync('gb_reports', reports)
  }
})
