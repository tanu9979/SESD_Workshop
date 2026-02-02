import { Router } from 'express';
import { StudentController } from '../controllers/StudentController';
import { auth, adminOnly } from '../auth';
import { validateStudent, validateUpdateStudent } from '../validation';

const router = Router();
const controller = new StudentController();

router.get('/', auth, controller.getAll);
router.get('/:id', auth, controller.getById);
router.post('/', auth, adminOnly, validateStudent, controller.create);
router.put('/:id', auth, adminOnly, validateUpdateStudent, controller.update);
router.delete('/:id', auth, adminOnly, controller.delete);

export default router;