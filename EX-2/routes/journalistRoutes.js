import express from 'express';
import {
    getAllJournalists,
    getJournalistByID,
    createJournalist,
    updateJournalist,
    deleteJournalist
} from '../controllers/journalistController.js';

const router = express.Router();

router.get('/', getAllJournalists);
router.get('/:id', getJournalistByID);
router.post('/', createJournalist);
router.put('/:id', updateJournalist);
router.delete('/:id', deleteJournalist);

export default router;