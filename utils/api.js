const BASE_URL = 'http://127.0.0.1:8080'

function request(url, method = 'GET', data = null) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${BASE_URL}${url}`,
      method,
      data,
      timeout: 10000,
      header: {
        'Content-Type': 'application/json'
      },
      success(res) {
        const body = res.data
        if (res.statusCode >= 200 && res.statusCode < 300 && body && body.code === 0) {
          resolve(body.data)
        } else {
          reject(new Error((body && body.message) || `HTTP ${res.statusCode}`))
        }
      },
      fail(err) {
        reject(err)
      }
    })
  })
}

function login(nickName) {
  return request('/login', 'POST', { nickName })
}

function getTasks() {
  return request('/tasks', 'GET')
}

function finishTask(id) {
  return request(`/tasks/${id}/finish`, 'POST')
}

function addReport(payload) {
  return request('/reports', 'POST', payload)
}

function getRank() {
  return request('/rank', 'GET')
}

module.exports = {
  BASE_URL,
  login,
  getTasks,
  finishTask,
  addReport,
  getRank
}
