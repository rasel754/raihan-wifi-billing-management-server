import { User } from '../user/user.model';
import { createToken } from '../../config/jwt';

const loginUser = async (payload: { phone: string; password: string }) => {
    const user = await User.findOne({ phone: payload.phone });

    if (!user) {
        throw new Error('User does not exist');
    }

    if (user.password !== payload.password) {
        throw new Error('Invalid password');
    }

    const token = createToken({
        id: user._id,
        phone: user.phone,
        role: user.role,
    });

    return {
        token,
        role: user.role,
    };
};

export const AuthService = {
    loginUser,
};
