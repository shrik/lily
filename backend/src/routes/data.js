import express from 'express';
import { DataController } from '../controllers/dataController.js';

export const router = express.Router();
const dataController = new DataController();

// Get all data for a user
router.get('/:userId', dataController.getAllData);

// Get specific data item
router.get('/:userId/:dataId', dataController.getDataById);

// Create new data item
router.post('/:userId', dataController.createData);

// Update data item
router.put('/:userId/:dataId', dataController.updateData);

// Delete data item
router.delete('/:userId/:dataId', dataController.deleteData);
