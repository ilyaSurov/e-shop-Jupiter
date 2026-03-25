import axios from 'axios'
import { useAuthStore } from '../stores/auth'

export const userApi = axios.create({ baseURL: 'http://26.84.166.84:3001' })
export const catalogApi = axios.create({ baseURL: 'http://26.84.166.84:3002' })
export const orderApi = axios.create({ baseURL: 'http://26.84.166.84:3003' })

const instances = [userApi, catalogApi, orderApi]

instances.forEach((instance) => {
  instance.interceptors.request.use((config) => {
    const auth = useAuthStore()
    if (auth.accessToken) {
      config.headers['Authorization'] = `Bearer ${auth.accessToken}`
    }
    return config
  })

  instance.interceptors.response.use(
    (res) => res,
    (err) => {
      if (err.response?.status === 401) {
        const auth = useAuthStore()
        auth.logout()
        window.location.href = '/login'
      }
      return Promise.reject(err)
    },
  )
})
