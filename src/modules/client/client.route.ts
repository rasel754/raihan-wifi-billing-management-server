import { Router } from 'express';
import { ClientController } from './client.controller';
import { validateRequest } from '../../middlewares/validate.middleware';
import { ClientValidation } from './client.validation';
import { auth } from '../../middlewares/auth.middleware';
import { checkRole } from '../../middlewares/role.middleware';
import { ENUMS } from '../../constants';

const router = Router();

// Search route
router.get(
    '/search',
    auth(),
    checkRole(ENUMS.USER_ROLE.ADMIN, ENUMS.USER_ROLE.EMPLOYEE),
    ClientController.searchClient
);

// Billing Routes
router.post(
    '/:id/billing',
    auth(),
    checkRole(ENUMS.USER_ROLE.ADMIN, ENUMS.USER_ROLE.EMPLOYEE),
    validateRequest(ClientValidation.addBillingMonthZodSchema),
    ClientController.addBillingMonth
);

router.patch(
    '/:id/billing/:month',
    auth(),
    checkRole(ENUMS.USER_ROLE.ADMIN, ENUMS.USER_ROLE.EMPLOYEE),
    validateRequest(ClientValidation.updateBillingStatusZodSchema),
    ClientController.updateBillingStatus
);

// Admin Routes
router.post(
    '/',
    auth(),
    checkRole(ENUMS.USER_ROLE.ADMIN),
    validateRequest(ClientValidation.createClientZodSchema),
    ClientController.createClient
);

router.get('/', auth(), checkRole(ENUMS.USER_ROLE.ADMIN, ENUMS.USER_ROLE.EMPLOYEE), ClientController.getAllClients);

router.patch(
    '/:id',
    auth(),
    checkRole(ENUMS.USER_ROLE.ADMIN),
    validateRequest(ClientValidation.updateClientZodSchema),
    ClientController.updateClient
);

router.delete('/:id', auth(), checkRole(ENUMS.USER_ROLE.ADMIN), ClientController.deleteClient);

export const ClientRoutes = router;
