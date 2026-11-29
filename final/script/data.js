// data.js - fetches places data
export async function getPlaces() {
  try {
    const response = await fetch('data/places.json');
    if (!response.ok) {
      throw new Error('Failed to load places');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}
