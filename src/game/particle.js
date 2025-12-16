export class Particle {
    constructor(game, x, y, color, velocityX = 0, velocityY = 0) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = { x: velocityX, y: velocityY };
        this.alive = true;
        this.life = 30; // 30 frames = 0.5 seconds at 60fps
        this.maxLife = this.life;
        this.size = Math.random() * 3 + 1;
    }

    update() {
        // Update position
        this.x += this.velocity.x;
        this.y += this.velocity.y;

        // Apply gravity/friction
        this.velocity.x *= 0.98;
        this.velocity.y *= 0.98;

        // Decrease life
        this.life--;

        // Check if particle is dead
        if (this.life <= 0) {
            this.alive = false;
        }
    }

    render() {
        this.game.context.save();

        // Calculate alpha based on life
        const alpha = this.life / this.maxLife;

        // Set color with alpha
        this.game.context.fillStyle = this.color;
        this.game.context.globalAlpha = alpha;

        // Draw particle
        this.game.context.beginPath();
        this.game.context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        this.game.context.fill();

        this.game.context.restore();
    }
}