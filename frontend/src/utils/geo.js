
export function getBboxString(map) {
    const b = map.getBounds();

    const minLng = Math.max(-180, b.getWest());
    const minLat = Math.max(-90, b.getSouth());

    const maxLng = Math.min(180, b.getEast());
    const maxLat = Math.min(90, b.getNorth());

    return `${minLng},${minLat},${maxLng},${maxLat}`;

}