import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../../data');

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

export class DataRepository {
  constructor() {
    ensureDataDir();
  }

  async _getUserDataPath(userId) {
    await ensureDataDir();
    return path.join(DATA_DIR, `${userId}.json`);
  }

  async findAllByUserId(userId) {
    try {
      const filePath = await this._getUserDataPath(userId);
      const data = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  async findById(userId, dataId) {
    const allData = await this.findAllByUserId(userId);
    return allData.find(item => item.id === dataId) || null;
  }

  async create(dataItem) {
    const allData = await this.findAllByUserId(dataItem.userId);
    const newItem = {
      id: dataItem.id || `data_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...dataItem
    };
    allData.push(newItem);
    await this._saveUserData(dataItem.userId, allData);
    return newItem;
  }

  async update(dataId, updatedData) {
    const allData = await this.findAllByUserId(updatedData.userId);
    const index = allData.findIndex(item => item.id === dataId);
    if (index === -1) {
      return null;
    }
    allData[index] = updatedData;
    await this._saveUserData(updatedData.userId, allData);
    return updatedData;
  }

  async delete(dataId) {
    // We need userId to find the file, so we'll need to search all files
    // For now, this is a simplified version - in production, you'd want better indexing
    const files = await fs.readdir(DATA_DIR);
    for (const file of files) {
      if (file.endsWith('.json')) {
        const filePath = path.join(DATA_DIR, file);
        const allData = JSON.parse(await fs.readFile(filePath, 'utf-8'));
        const index = allData.findIndex(item => item.id === dataId);
        if (index !== -1) {
          allData.splice(index, 1);
          const userId = file.replace('.json', '');
          await this._saveUserData(userId, allData);
          return true;
        }
      }
    }
    return false;
  }

  async _saveUserData(userId, data) {
    const filePath = await this._getUserDataPath(userId);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  }
}
