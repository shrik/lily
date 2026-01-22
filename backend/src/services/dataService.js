import { DataRepository } from '../repositories/dataRepository.js';

export class DataService {
  constructor() {
    this.dataRepository = new DataRepository();
  }

  async getAllData(userId) {
    return await this.dataRepository.findAllByUserId(userId);
  }

  async getDataById(userId, dataId) {
    return await this.dataRepository.findById(userId, dataId);
  }

  async createData(userId, dataPayload) {
    // Add validation here if needed
    const data = {
      ...dataPayload,
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return await this.dataRepository.create(data);
  }

  async updateData(userId, dataId, dataPayload) {
    const existingData = await this.dataRepository.findById(userId, dataId);
    if (!existingData) {
      return null;
    }
    
    const updatedData = {
      ...existingData,
      ...dataPayload,
      updatedAt: new Date().toISOString()
    };
    return await this.dataRepository.update(dataId, updatedData);
  }

  async deleteData(userId, dataId) {
    const existingData = await this.dataRepository.findById(userId, dataId);
    if (!existingData) {
      return false;
    }
    return await this.dataRepository.delete(dataId);
  }
}
