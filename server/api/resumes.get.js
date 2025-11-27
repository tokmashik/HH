export default defineEventHandler(async (event) => {
    const token = getRequestHeaders(event)?.authorization;
    if (!token) {
        throw createError({
            statusCode: 401,
            message: 'Вы не авторизованы',
          })
    }
    const  replaceData = await $fetch('http://dolzheie.beget.tech/api/resumes/', {
      headers: {
        Authorization: token,
      },
    })
    return replaceData;
  })