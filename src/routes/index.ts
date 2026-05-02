import { Router } from 'express';
import { BaseRoutes } from '../core/routes/base/BaseRoutes';

const router = Router();
const baseRoutes = new BaseRoutes();
router.use('/', baseRoutes.routes);

export default router;