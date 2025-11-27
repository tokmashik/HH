// export default defineNuxtRouteMiddleware((to, from) => {
//     if (process.server) return
//     const token = localStorage.getItem('token')
//     if (!token && to.fullPath !== '/login') {
//         return navigateTo('/login', { external: true})
//     }
//     if (to.fullPath === '/login' && token) {
//         return navigateTo('/', { external: true})
//     }
//   })
  
export default defineNuxtRouteMiddleware(() => {})