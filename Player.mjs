export class Player {
  constructor(id, x = 50, y = 50) {
    this.id = id;
    this.score = 0;
    this.x = x;
    this.y = y;
    this.size = 20;
  }

  movePlayer(direction, amount) {
    if (direction === "up") this.y -= amount;
    if (direction === "down") this.y += amount;
    if (direction === "left") this.x -= amount;
    if (direction === "right") this.x += amount;
  }

  calculateRank(players) {
    const sorted = [...players].sort((a, b) => b.score - a.score);

    const rank =
      sorted.findIndex(player => player.id === this.id) + 1;

    return `Rank: ${rank}/${players.length}`;
  }

  collision(item) {
    return (
      this.x < item.x + item.size &&
      this.x + this.size > item.x &&
      this.y < item.y + item.size &&
      this.y + this.size > item.y
    );
  }
}
