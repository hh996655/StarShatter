export class UFO {
    constructor(game, x, y, size) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.size = size;
        this.alive = true;
        this.radius = 0;
        this.shootCooldown = 0;
        this.pointsValue = 0;

        // Set properties based on size
        this.setSizeProperties();

        // Movement direction (left to right or right to left)
        this.direction = this.x < this.game.width / 2 ? 1 : -1;
        this.velocity = {
            x: this.speed * this.direction,
            y: 0
        };

        // UFO shape
        this.points = this.generateShape();
    }

    setSizeProperties() {
        switch (this.size) {
            case 'large':
                this.radius = 25;
                this.speed = 0.8;
                this.shootInterval = 120; // 2 seconds at 60fps
                this.pointsValue = 200;
                break;
            case 'small':
                this.radius = 15;
                this.speed = 1.2;
                this.shootInterval = 90; // 1.5 seconds at 60fps
                this.pointsValue = 1000;
                break;
        }
    }

    generateShape() {
        // Simple UFO shape with rounded edges
        const points = [];
        const pointCount = 12;

        for (let i = 0; i < pointCount; i++) {
            const angle = (i / pointCount) * Math.PI * 2;
            let radius = this.radius;

            // Create a more rounded shape
            if (Math.cos(angle) > 0) {
                radius *= 1.2; // Wider at the front
            }

            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            points.push({ x, y });
        }

        return points;
    }

    update() {
        // Update position
        this.x += this.velocity.x;
        this.y += this.velocity.y;

        // Add some vertical movement for more interesting behavior
        this.y += Math.sin(Date.now() * 0.001) * 0.1;

        // Keep UFO within vertical bounds
        if (this.y < this.radius) this.y = this.radius;
        if (this.y > this.game.height - this.radius) this.y = this.game.height - this.radius;

        // Shoot at player
        this.shootCooldown++;
        if (this.shootCooldown >= this.shootInterval) {
            this.shoot();
            this.shootCooldown = 0;
        }

        // Check if UFO is off screen
        if ((this.direction > 0 && this.x > this.game.width + this.radius) ||
            (this.direction < 0 && this.x < -this.radius)) {
            this.alive = false;
        }
    }

    shoot() {
        if (!this.game.ship || !this.game.ship.alive) return;

        // Calculate direction towards player
        const dx = this.game.ship.x - this.x;
        const dy = this.game.ship.y - this.y;
        const angle = Math.atan2(dx, -dy);

        // Add some inaccuracy to make it more challenging
        const inaccuracy = 0.3; // 0.3 radians = ~17 degrees
        const adjustedAngle = angle + (Math.random() - 0.5) * inaccuracy;

        // Create bullet
        this.game.bullets.push(
            new Bullet(this.game, this.x, this.y, adjustedAngle, 'ufo')
        );
    }

    explode() {
        this.alive = false;

        // Add explosion particles
        for (let i = 0; i < 40; i++) {
            this.game.particles.push(
                new Particle(
                    this.game,
                    this.x,
                    this.y,
                    'white',
                    Math.random() * 4 - 2,
                    Math.random() * 4 - 2
                )
            );
        }

        // Play explosion sound (if available)
        if (this.game.sounds && this.game.sounds.explosion) {
            this.game.sounds.explosion.play();
        }
    }

    render() {
        this.game.context.save();
        this.game.context.translate(this.x, this.y);

        // Draw UFO
        this.game.context.strokeStyle = 'white';
        this.game.context.lineWidth = 2;
        this.game.context.beginPath();
        this.game.context.moveTo(this.points[0].x, this.points[0].y);
        for (let i = 1; i < this.points.length; i++) {
            this.game.context.lineTo(this.points[i].x, this.points[i].y);
        }
        this.game.context.closePath();
        this.game.context.stroke();

        this.game.context.restore();
    }

    // Getters for points (to maintain consistency with other classes)
    get points() {
        return this.pointsValue;
    }
}

// Import required classes
import { Bullet } from './bullet.js';
import { Particle } from './particle.js';