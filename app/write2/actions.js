'use server'

export async function handleSubmit(formData) {
    console.log(formData.get('title')) // form 정보. title(input 입력값)
}