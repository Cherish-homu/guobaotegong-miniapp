const api = require('../../utils/api')

Page({
  data: {
    types: ['病虫害', '生长监测', '灌溉施肥', '天气灾害'],
    typeIndex: 0,
    content: '',
    reports: [],
    images: []
  },

  onShow() {
    const app = getApp()
    this.setData({ reports: app.globalData.reports || [] })
  },

  onTypeChange(e) {
    this.setData({ typeIndex: Number(e.detail.value) })
  },

  onInput(e) {
    this.setData({ content: e.detail.value })
  },

  chooseImages() {
    wx.chooseMedia({
      count: 3,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: res => {
        const files = (res.tempFiles || []).map(item => item.tempFilePath)
        const merged = [...this.data.images, ...files].slice(0, 3)
        this.setData({ images: merged })
      }
    })
  },

  clearImages() {
    this.setData({ images: [] })
  },

  previewImage(e) {
    const current = e.currentTarget.dataset.src
    wx.previewImage({ current, urls: this.data.images })
  },

  removeImage(e) {
    const idx = Number(e.currentTarget.dataset.idx)
    const arr = [...this.data.images]
    arr.splice(idx, 1)
    this.setData({ images: arr })
    wx.showToast({ title: '已移除图片', icon: 'none' })
  },

  async submitReport() {
    const content = (this.data.content || '').trim()
    if (!content) {
      wx.showToast({ title: '请先填写内容', icon: 'none' })
      return
    }

    const app = getApp()
    const payload = {
      type: this.data.types[this.data.typeIndex],
      content,
      images: this.data.images
    }

    try {
      const report = await api.addReport(payload)
      const reports = [report, ...(app.globalData.reports || [])]
      app.globalData.reports = reports
      wx.setStorageSync('gb_reports', reports)

      this.setData({ reports, content: '', images: [] })
      wx.showToast({ title: '上报成功', icon: 'success' })
    } catch (e) {
      wx.showToast({ title: '后端未连接，改为本地保存', icon: 'none' })
      const now = new Date()
      const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      const localItem = { id: Date.now(), type: payload.type, content: payload.content, date, images: payload.images }
      const reports = [localItem, ...(app.globalData.reports || [])]
      app.globalData.reports = reports
      wx.setStorageSync('gb_reports', reports)
      this.setData({ reports, content: '', images: [] })
    }
  }
})
