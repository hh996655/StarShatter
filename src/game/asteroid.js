export class Asteroid {
    constructor(game, x, y, size) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.size = size;
        this.alive = true;
        this.angle = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.05;

        // Set properties based on size
        this.setSizeProperties();

        // Random velocity
        this.velocity = {
            x: (Math.random() - 0.5) * this.speed,
            y: (Math.random() - 0.5) * this.speed
        };

        // Generate random asteroid shape
        this.points = this.generateShape();
    }

    setSizeProperties() {
        switch (this.size) {
            case 'large':
                this.radius = 30;
                this.speed = 1;
                this.pointsValue = 100;
                break;
            case 'medium':
                this.radius = 15;
                this.speed = 1.5;
                this.pointsValue = 50;
                break;
            case 'small':
                this.radius = 8;
                this.speed = 2;
                this.pointsValue = 20;
                break;
        }
    }

    generateShape() {
        const points = [];
        const pointCount = Math.floor(Math.random() * 8) + 8; // 8-16 points

        for (let i = 0; i < pointCount; i++) {
            const angle = (i / pointCount) * Math.PI * 2;
            const randomRadius = this.radius * (0.7 + Math.random() * 0.3);
            const x = Math.cos(angle) * randomRadius;
            const y = Math.sin(angle) * randomRadius;
            points.push({ x, y });
        }

        return points;
    }

    update() {
        // Update position
        this.x += this.velocity.x;
        this.y += this.velocity.y;

        // Update rotation
        this.angle += this.rotationSpeed;

        // Screen wrapping
        this.screenWrap();
    }

    split() {
        this.alive = false;

        // Add explosion particles
        for (let i = 0; i < 20; i++) {
            this.game.particles.push(
                new Particle(
                    this.game,
                    this.x,
                    this.y,
                    'white',
                    Math.random() * 3 - 1.5,
                    Math.random() * 3 - 1.5
                )
            );
        }

        // Play explosion sound (if available)
        if (this.game.sounds && this.game.sounds.explosion) {
            this.game.sounds.explosion.play();
        }

        // Split into smaller asteroids if not already small
        if (this.size === 'large') {
            // Create two medium asteroids
            for (let i = 0; i < 2; i++) {
                const offsetX = (Math.random() - 0.5) * 20;
                const offsetY = (Math.random() - 0.5) * 20;
                this.game.asteroids.push(
                    new Asteroid(
                        this.game,
                        this.x + offsetX,
                        this.y + offsetY,
                        'medium'
                    )
                );
            }
        } else if (this.size === 'medium') {
            // Create two small asteroids
            for (let i = 0; i < 2; i++) {
                const offsetX = (Math.random() - 0.5) * 15;
                const offsetY = (Math.random() - 0.5) * 15;
                this.game.asteroids.push(
                    new Asteroid(
                        this.game,
                        this.x + offsetX,
                        this.y + offsetY,
                        'small'
                    )
                );
            }
        }
    }

    screenWrap() {
        if (this.x < -this.radius) this.x = this.game.width + this.radius;
        if (this.x > this.game.width + this.radius) this.x = -this.radius;
        if (this.y < -this.radius) this.y = this.game.height + this.radius;
        if (this.y > this.game.height + this.radius) this.y = -this.radius;
    }

    render() {
        this.game.context.save();
        this.game.context.translate(this.x, this.y);
        this.game.context.rotate(this.angle);

        // Draw asteroid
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
import { Particle } from './particle.js';