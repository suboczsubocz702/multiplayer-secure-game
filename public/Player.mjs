class Player {
	constructor({ x, y, score, id }) {
		this.x = x;
		this.y = y;
		this.score = score;
		this.id = id;
		this.size = 20;
	}

	movePlayer(dir, speed) {
		if (dir === 'up') this.y -= speed;
		if (dir === 'down') this.y += speed;
		if (dir === 'left') this.x -= speed;
		if (dir === 'right') this.x += speed;
	}

	collision(item) {
		return (
			this.x < item.x + item.size &&
			this.x + this.size > item.x &&
			this.y < item.y + item.size &&
			this.y + this.size > item.y
		);
	}

	calculateRank(arr) {
		const sorted = [...arr].sort((a, b) => b.score - a.score);

		const rank =
			sorted.findIndex(player => player.id === this.id) + 1;

		return `Rank: ${rank}/${arr.length}`;
	}
}

export default Player;
