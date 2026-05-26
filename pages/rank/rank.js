Page({
  data: {
    rankList: []
  },

  onShow() {
    const app = getApp()
    const me = app.globalData.user

    const demo = [
      { id: 101, name: '王同学', className: '大数据2401', score: 168 },
      { id: 102, name: '李同学', className: '大数据2403', score: 142 },
      { id: 103, name: me.nickName || '我', className: me.className || '大数据2402', score: me.score || 0 },
      { id: 104, name: '张同学', className: '大数据2404', score: 96 }
    ]

    demo.sort((a, b) => b.score - a.score)
    this.setData({ rankList: demo })
  }
})
