async function getPlaceDetails(placeId) {
  const response = await fetch(
    `http://localhost:5000/api/place/${placeId}`
  );

  if (!response.ok) {
    throw new Error("Mekân bilgileri alınamadı");
  }

  const data = await response.json();
  return data;
}

export { getPlaceDetails };