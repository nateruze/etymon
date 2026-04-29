export function poissonDiskSampling(
    width: number,
    height: number,
    minDistance: number,
    maxAttempts: number = 30
  ): { x: number; y: number }[] {
    const cellSize = minDistance / Math.sqrt(2);
    const gridWidth = Math.ceil(width / cellSize);
    const gridHeight = Math.ceil(height / cellSize);
    const grid: (number | null)[][] = Array(gridHeight)
      .fill(null)
      .map(() => Array(gridWidth).fill(null));
  
    const points: { x: number; y: number }[] = [];
    const activeList: number[] = [];
  
    const addPoint = (x: number, y: number) => {
      const point = { x, y };
      points.push(point);
      const gridX = Math.floor(x / cellSize);
      const gridY = Math.floor(y / cellSize);
      grid[gridY][gridX] = points.length - 1;
      activeList.push(points.length - 1);
      return point;
    };
  
    const isValidPoint = (x: number, y: number) => {
      if (x < 0 || x >= width || y < 0 || y >= height) return false;
  
      const gridX = Math.floor(x / cellSize);
      const gridY = Math.floor(y / cellSize);
  
      const searchStartX = Math.max(0, gridX - 2);
      const searchEndX = Math.min(gridWidth - 1, gridX + 2);
      const searchStartY = Math.max(0, gridY - 2);
      const searchEndY = Math.min(gridHeight - 1, gridY + 2);
  
      for (let i = searchStartY; i <= searchEndY; i++) {
        for (let j = searchStartX; j <= searchEndX; j++) {
          const pointIndex = grid[i][j];
          if (pointIndex !== null) {
            const other = points[pointIndex];
            const dx = x - other.x;
            const dy = y - other.y;
            if (dx * dx + dy * dy < minDistance * minDistance) {
              return false;
            }
          }
        }
      }
      return true;
    };
  
    addPoint(width / 2, height / 2);
  
    while (activeList.length > 0) {
      const randomIndex = Math.floor(Math.random() * activeList.length);
      const pointIndex = activeList[randomIndex];
      const point = points[pointIndex];
      let found = false;
  
      for (let i = 0; i < maxAttempts; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const radius = minDistance + Math.random() * minDistance;
        const newX = point.x + radius * Math.cos(angle);
        const newY = point.y + radius * Math.sin(angle);
  
        if (isValidPoint(newX, newY)) {
          addPoint(newX, newY);
          found = true;
          break;
        }
      }
  
      if (!found) {
        activeList.splice(randomIndex, 1);
      }
    }
  
    return points;
  }
  