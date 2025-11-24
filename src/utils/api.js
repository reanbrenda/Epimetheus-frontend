/**
 * API utility functions for Project Epimetheus
 * 
 * These functions will connect to the backend API when it's available.
 * For now, they're stubbed out to show the expected interface.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

/**
 * Get the current user ID from localStorage
 */
export const getUserId = () => {
  return localStorage.getItem('epimetheus_userId');
};

/**
 * Get all channels for the current user
 */
export const getChannels = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/channels?userId=${userId}`);
    if (!response.ok) throw new Error('Failed to fetch channels');
    return await response.json();
  } catch (error) {
    console.error('Error fetching channels:', error);
    // Return empty array on error - will fall back to localStorage
    return [];
  }
};

/**
 * Create a new channel
 */
export const createChannel = async (userId, channelData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/channels`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        ...channelData,
      }),
    });
    if (!response.ok) throw new Error('Failed to create channel');
    return await response.json();
  } catch (error) {
    console.error('Error creating channel:', error);
    throw error;
  }
};

/**
 * Update a channel
 */
export const updateChannel = async (userId, channelId, updates) => {
  try {
    const response = await fetch(`${API_BASE_URL}/channels/${channelId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        ...updates,
      }),
    });
    if (!response.ok) throw new Error('Failed to update channel');
    return await response.json();
  } catch (error) {
    console.error('Error updating channel:', error);
    throw error;
  }
};

/**
 * Delete a channel
 */
export const deleteChannel = async (userId, channelId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/channels/${channelId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId }),
    });
    if (!response.ok) throw new Error('Failed to delete channel');
    return true;
  } catch (error) {
    console.error('Error deleting channel:', error);
    throw error;
  }
};

/**
 * Force update a document (manual trigger)
 */
export const forceUpdate = async (userId, channelId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/channels/${channelId}/force-update`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId }),
    });
    if (!response.ok) throw new Error('Failed to force update');
    return await response.json();
  } catch (error) {
    console.error('Error forcing update:', error);
    throw error;
  }
};

/**
 * Get version history for a channel
 */
export const getVersionHistory = async (userId, channelId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/channels/${channelId}/versions?userId=${userId}`);
    if (!response.ok) throw new Error('Failed to fetch version history');
    return await response.json();
  } catch (error) {
    console.error('Error fetching version history:', error);
    throw error;
  }
};

/**
 * Revert to a previous version
 */
export const revertVersion = async (userId, channelId, version) => {
  try {
    const response = await fetch(`${API_BASE_URL}/channels/${channelId}/revert`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        version,
      }),
    });
    if (!response.ok) throw new Error('Failed to revert version');
    return await response.json();
  } catch (error) {
    console.error('Error reverting version:', error);
    throw error;
  }
};

/**
 * Get channel statistics
 */
export const getChannelStats = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/stats?userId=${userId}`);
    if (!response.ok) throw new Error('Failed to fetch stats');
    return await response.json();
  } catch (error) {
    console.error('Error fetching stats:', error);
    throw error;
  }
};

