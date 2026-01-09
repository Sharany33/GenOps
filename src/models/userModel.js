import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "name is required"],
        unique: true,
    },
    email: {
        type: String,
        required: [true, "email is required"],
        unique: true,
    },
    password: {
        type: String,
        required: [true, "password is required"],
        unique: true
    },
    isVerified: {
        type: Boolen,
        default: false
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
    forgetPasswordToken: String,
    forgetExpiryTime: Date,
    verifyToken: String,
    verifyTokenExpiry: Date,
})

const User = mongoose.users.model || mongoose.model('User', userSchema);

export default User;







