import { Router } from 'express';
import { UserController } from './user.controller';
import { validateRequest } from '../../middlewares/validate.middleware';
import { UserValidation } from './user.validation';
import { auth } from '../../middlewares/auth.middleware';
import { checkRole } from '../../middlewares/role.middleware';
import { ENUMS } from '../../constants';

const router = Router();

router.post(
    '/',
    auth(),
    checkRole(ENUMS.USER_ROLE.ADMIN),
    validateRequest(UserValidation.createUserZodSchema),
    UserController.createUser
);

router.get('/', auth(), checkRole(ENUMS.USER_ROLE.ADMIN), UserController.getAllUsers);

router.patch(
    '/:id',
    validateRequest(UserValidation.updateUserZodSchema),
    UserController.updateUser
);

router.delete('/:id', UserController.deleteUser);

export const UserRoutes = router;
