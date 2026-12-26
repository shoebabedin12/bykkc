import * as Yup from 'yup';

export const signup = Yup.object({
    fullName: Yup.string().min(3, "Name must be at least 3 characters").required("Please enter your full name"),
    email: Yup.string().email("Invalid email address").required("Please enter your Email"),
    password: Yup.string().min(8, "Password must be at least 8 characters").required("Please enter your Password"),
    paymentID: Yup.string().required("Please enter your Payment ID"),
    image: Yup.string().required("Please upload your image")
})


export const login = Yup.object({
    email: Yup.string().email("Invalid email address").required("Please enter your Email"),
    password: Yup.string().min(8, "Password must be at least 8 characters").required("Please enter your Password")
})


export const emailVerify = Yup.object({
    randomOtp: Yup.string().required("Please enter your OTP Number")
})

export const memberSchema = (passwordRequired) => {
    const password = Yup.string().min(8, "Password must be at least 8 characters")
    return Yup.object({
        fullName: Yup.string().trim().min(3, "Name must be at least 3 characters").required("Please enter the full name"),
        email: Yup.string().trim().email("Invalid email address").required("Please enter the email"),
        password: passwordRequired ? password.required("Please enter a password") : password,
        belt: Yup.string().max(30, "Belt must be 30 characters or less")
    })
}


export const forgotPassword = Yup.object({
    email: Yup.string().trim().email("Invalid email address").required("Please enter your Email")
})


export const resetPassword = Yup.object({
    code: Yup.string().trim().required("Please enter the code"),
    password: Yup.string().min(8, "Password must be at least 8 characters").required("Please enter a new password")
})


export const profileSchema = Yup.object({
    fullName: Yup.string().trim().min(3, "Name must be at least 3 characters").required("Please enter your full name")
})


export const changePasswordSchema = Yup.object({
    currentPassword: Yup.string().required("Please enter your current password"),
    newPassword: Yup.string().min(8, "Password must be at least 8 characters").required("Please enter a new password")
})
