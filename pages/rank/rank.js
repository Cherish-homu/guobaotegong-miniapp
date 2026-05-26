const api = require('../../utils/api')

Page({
  data: {
    rankList: []
  },

  async onShow() {
    const app = getApp()
    try {
      const rankList = await api.getRank()
      this.setData({ rankList })
    } catch (e) {
      const me = app.globalData.user || {}
      const fallback = [
        { id: 101, name: '王同学', className: '大数据2401', score: 168 },
        { id: 102, name: '李同学', className: '大数据2403', score: 142 },
        { id: 103, name: me.nickName || '我', className: me.className || '大数据2402', score: me.score || 0 },
        { id: 104, name: '张同学', className: '大数据2404', score: 96 }
      ]
      fallback.sort((a, b) => b.score - a.score)
      this.setData({ rankList: fallback })
      wx.showToast({ title: '后端未连接，已用本地排行', icon: 'none' })
    }
  }
})
