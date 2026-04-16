import { Router } from 'express';
import { DashboardController } from './dashboard.controller';
import { auth } from '../../middlewares/auth.middleware';
import { checkRole } from '../../middlewares/role.middleware';
import { ENUMS } from '../../constants';

const router = Router();

router.get('/', auth(), checkRole(ENUMS.USER_ROLE.ADMIN), DashboardController.getDashboardStats);

export const DashboardRoutes = router;
