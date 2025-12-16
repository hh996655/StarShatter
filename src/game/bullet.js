export class Bullet {
    constructor(game, x, y, angle, owner) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.owner = owner; // 'ship' or 'ufo'
        this.alive = true;
        this.radius = 2;
        this.speed = 5;
        this.life = 60; // 60 frames = 1 second at 60fps

        // Calculate velocity based on angle
        this.velocity = {
            x: Math.sin(this.angle) * this.speed,
            y: -Math.cos(this.angle) * this.speed
        };
    }

    update() {
        // Update position
        this.x += this.velocity.x;
        this.y += this.velocity.y;

        // Decrease life
        this.life--;

        // Check if bullet is dead
        if (this.life <= 0 || !this.isOnScreen()) {
            this.alive = false;
        }
    }

    isOnScreen() {
        return (
            this.x >= -this.radius &&
            this.x <= this.game.width + this.radius &&
            this.y >= -this.radius &&
            this.y <= this.game.height + this.radius
        );
    }

    render() {
        this.game.context.save();
        this.game.context.fillStyle = 'white';
        this.game.context.beginPath();
        this.game.context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        this.game.context.fill();
        this.game.context.restore();
    }
}