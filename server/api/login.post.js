export default defineEventHandler(async (event) => {
    const formData = new FormData();
    const body = await readBody(event)
    formData.append('login', body.login);
    formData.append('password', body.password);
    const  replaceData = await $fetch('http://dolzheie.beget.tech/api/auth/', {
      method: 'POST',
      body: formData,
    })
    if (replaceData.success) {
      return replaceData;
    }
    throw createError({
      statusCode: 401,
      message: replaceData.error,
    })
  })