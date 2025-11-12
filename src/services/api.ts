import type { Configuration, Part, PartStatus } from '../types';

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

const API_BASE_URL = 'https://ssuowapy4e.execute-api.us-east-1.amazonaws.com/prod';
const API_HEADERS = {
  'x-api-key': 'fKfu8RVOjB4PPs2k09ppV6fHwmQJNdUZ4fKa02cN',
  'Content-Type': 'application/json'
}

export const api = {
  /**
   * Fetch a single configuration by UUID
   */
  async getConfig(uuid: string): Promise<Configuration> {
    const response = await fetch(`${API_BASE_URL}/api/configs/${uuid}`, { headers: API_HEADERS });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch configuration: ${response.statusText}`);
    }
    
    return response.json();
  },

  /**
   * Fetch child configurations for a given parent UUID
   * If parentUuid is not provided, returns root configurations
   */
  async getConfigChildren(parentUuid?: string): Promise<Configuration[]> {
    const url = parentUuid
      ? `${API_BASE_URL}/api/configs/children?parentUuid=${parentUuid}`
      : `${API_BASE_URL}/api/configs/children`;
    
    const response = await fetch(url, { headers: API_HEADERS });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch configurations: ${response.statusText}`);
    }
    
    return response.json();
  },

  /**
   * Fetch part details by UUID
   */
  async getPart(uuid: string): Promise<Part> {
    const response = await fetch(`${API_BASE_URL}/api/parts/${uuid}`, { headers: API_HEADERS });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch part: ${response.statusText}`);
    }
    
    return response.json();
  },

  /**
   * Fetch allowable statuses for a part
   */
  async getPartStatus(uuid: string): Promise<PartStatus> {
    const response = await fetch(`${API_BASE_URL}/api/parts/${uuid}/allowable-statuses`, { headers: API_HEADERS });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch status for part`);
    }
    
    return response.json();
  },

  /**
   * Fetch allowable statuses for a part
   */
  async updatePartStatus(uuid: string, status: string): Promise<PartStatus> {
    const response = await fetch(`${API_BASE_URL}/api/parts/${uuid}`, { 
      method: 'PUT',
      headers: API_HEADERS,
      body: JSON.stringify({
        "status": status,
      })
    });
    
    console.log (response)
    
    if (!response.ok) {
      throw new Error(`Failed to fetch status for part`);
    }
    
    return response.json();
  }
};

