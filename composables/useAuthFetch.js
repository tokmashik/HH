// export default async (request, options) => {
//     const token = localStorage.getItem('token');
//     const headers = {
//         ...options?.headers || {},
//         Authorization: token,
//       };
    
//     if (!token) navigateTo('/login', { external: true})
//     const res = await useFetch(request, { ...options, headers, watch: false, retry: 0 });
//     if (!res.data.value.success && res.data.value.error === 'Неверный токен') {
//         localStorage.removeItem('token');
//         navigateTo('/login', { external: true})
//     }
//     return res;
// }

export default async (request, options) => {
    return await useFetch(request, { ...options });
  };
  