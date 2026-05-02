import { Router } from 'express';
import * as notificationController from '../controllers/notificationController.js';

const router = Router();

router.get('/notifications', notificationController.getAllNotifications);
router.get('/priority', notificationController.getPriorityNotifications);
router.patch('/notifications/:id/read', notificationController.markNotificationRead);
router.delete('/notifications/read', notificationController.resetReadState);

export default router;
