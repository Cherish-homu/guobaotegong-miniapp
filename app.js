const { defaultUser, defaultTasks, defaultReports } = require('./utils/mock')
const api = require('./utils/api')

App({
  globalData: {
    user: null,
    tasks: [],
    reports: []
  },

  async onLaunch() {
    const user = wx.getStorageSync('gb_user') || defaultUser
    const tasks = wx.getStorageSync('gb_tasks') || defaultTasks
    const reports = wx.getStorageSync('gb_reports') || defaultReports

    this.globalData.user = user
    this.globalData.tasks = tasks
    this.globalData.reports = reports

    try {
      const serverUser = await api.login(user.nickName)
      this.globalData.user = serverUser
      wx.setStorageSync('gb_user', serverUser)
    } catch (e) {
      console.warn('login fallback(local):', e)
    }
  }
})
