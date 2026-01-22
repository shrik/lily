import { DataService } from '../services/dataService.js';

export class DataController {
  constructor() {
    this.dataService = new DataService();
  }

  getAllData = async (req, res, next) => {
    try {
      const { userId } = req.params;
      const data = await this.dataService.getAllData(userId);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getDataById = async (req, res, next) => {
    try {
      const { userId, dataId } = req.params;
      const data = await this.dataService.getDataById(userId, dataId);
      if (!data) {
        return res.status(404).json({ success: false, message: 'Data not found' });
      }
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  createData = async (req, res, next) => {
    try {
      const { userId } = req.params;
      const dataPayload = req.body;
      const newData = await this.dataService.createData(userId, dataPayload);
      res.status(201).json({ success: true, data: newData });
    } catch (error) {
      next(error);
    }
  };

  updateData = async (req, res, next) => {
    try {
      const { userId, dataId } = req.params;
      const dataPayload = req.body;
      const updatedData = await this.dataService.updateData(userId, dataId, dataPayload);
      if (!updatedData) {
        return res.status(404).json({ success: false, message: 'Data not found' });
      }
      res.json({ success: true, data: updatedData });
    } catch (error) {
      next(error);
    }
  };

  deleteData = async (req, res, next) => {
    try {
      const { userId, dataId } = req.params;
      const deleted = await this.dataService.deleteData(userId, dataId);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Data not found' });
      }
      res.json({ success: true, message: 'Data deleted successfully' });
    } catch (error) {
      next(error);
    }
  };
}
