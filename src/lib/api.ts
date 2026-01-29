export interface Palette {
  id: string;
  colors: string[];
  tags: string[];
  text: string;
  likesCount: number;
  normalizedHash: string;
  createdAt: string;
}

const API_BASE_URL = '/api';

/**
 * Search for color palettes by color name or tag
 * @param query - Search query (color name, tag, etc.)
 * @returns Array of matching palettes
 */
export async function searchPalettesByColor(query: string): Promise<Palette[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/palette/search?q=${encodeURIComponent(query)}`);

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data as Palette[];
  } catch (error) {
    console.error('Error fetching palettes:', error);
    throw error;
  }
}
