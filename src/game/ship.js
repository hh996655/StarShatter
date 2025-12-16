export class Ship {
    constructor(game, x, y) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.angle = 0;
        this.velocity = { x: 0, y: 0 };
        this.thrust = { x: 0, y: 0 };
        this.alive = true;
        this.radius = 15;
        this.shootCooldown = 0;
        this.hyperspaceCooldown = 0;
        this.respawnTimer = 0;
        this.invulnerable = false;

        // Ship shape
        this.points = [
            { x: 0, y: -15 },
            { x: -10, y: 10 },
            { x: 0, y: 5 },
            { x: 10, y: 10 }
        ];
    }

    update() {
        // Handle respawn invulnerability
        if (this.invulnerable) {
            this.respawnTimer++;
            if (this.respawnTimer > 120) { // 2 seconds
                this.invulnerable = false;
                this.respawnTimer = 0;
            }
        }

        // Update cooldowns
        if (this.shootCooldown > 0) this.shootCooldown--;
        if (this.hyperspaceCooldown > 0) this.hyperspaceCooldown--;

        // Handle input
        this.handleInput();

        // Apply physics
        this.velocity.x += this.thrust.x;
        this.velocity.y += this.thrust.y;
        this.velocity.x *= 0.99; // Friction
        this.velocity.y *= 0.99;

        // Update position
        this.x += this.velocity.x;
        this.y += this.velocity.y;

        // Screen wrapping
        this.screenWrap();

        // Reset thrust
        this.thrust = { x: 0, y: 0 };
    }

    handleInput() {
        // Rotate left (A or Left Arrow)
        if (this.game.keys['KeyA'] || this.game.keys['ArrowLeft']) {
            this.rotate(-0.05);
        }

        // Rotate right (D or Right Arrow)
        if (this.game.keys['KeyD'] || this.game.keys['ArrowRight']) {
            this.rotate(0.05);
        }

        // Thrust (W or Up Arrow)
        if (this.game.keys['KeyW'] || this.game.keys['ArrowUp']) {
            this.applyThrust();
        }

        // Shoot (Space)
        if (this.game.keys['Space'] && this.shootCooldown === 0) {
            this.shoot();
            this.shootCooldown = 15; // 0.25 seconds at 60fps
        }

        // Hyperspace jump (Z)
        if (this.game.keys['KeyZ'] && this.hyperspaceCooldown === 0) {
            this.hyperspaceJump();
            this.hyperspaceCooldown = 300; // 5 seconds at 60fps
        }
    }

    rotate(amount) {
        this.angle += amount;
    }

    applyThrust() {
        const thrustForce = 0.2;
        this.thrust.x = Math.sin(this.angle) * thrustForce;
        this.thrust.y = -Math.cos(this.angle) * thrustForce;

        // Add thruster particles
        this.addThrusterParticles();
    }

    shoot() {
        const bulletSpeed = 5;
        const bulletX = this.x + Math.sin(this.angle) * 15;
        const bulletY = this.y - Math.cos(this.angle) * 15;
        const bulletAngle = this.angle;

        this.game.bullets.push(new Bullet(this.game, bulletX, bulletY, bulletAngle, 'ship'));

        // Play shoot sound (if available)
        if (this.game.sounds && this.game.sounds.shoot) {
            this.game.sounds.shoot.play();
        }
    }

    hyperspaceJump() {
        // Random position on screen
        this.x = Math.random() * (this.game.width - 100) + 50;
        this.y = Math.random() * (this.game.height - 100) + 50;

        // Clear velocity
        this.velocity = { x: 0, y: 0 };

        // Small chance to explode instead
        if (Math.random() < 0.05) { // 5% chance
            this.explode();
            this.game.lives--;
            if (this.game.lives <= 0) {
                this.game.gameOver();
            }
        } else {
            // Add teleport particles
            for (let i = 0; i < 30; i++) {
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
        }
    }

    explode() {
        this.alive = false;

        // Add explosion particles
        for (let i = 0; i < 50; i++) {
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

        // Respawn ship after delay
        this.respawn();
    }

    respawn() {
        setTimeout(() => {
            if (this.game.lives > 0) {
                this.x = this.game.width / 2;
                this.y = this.game.height / 2;
                this.angle = 0;
                this.velocity = { x: 0, y: 0 };
                this.alive = true;
                this.invulnerable = true;
                this.respawnTimer = 0;
            }
        }, 2000); // 2 seconds delay
    }

    addThrusterParticles() {
        const particleCount = 2;
        for (let i = 0; i < particleCount; i++) {
            // Position particles behind the ship
            const offsetX = -Math.sin(this.angle) * 10;
            const offsetY = Math.cos(this.angle) * 10;

            this.game.particles.push(
                new Particle(
                    this.game,
                    this.x + offsetX,
                    this.y + offsetY,
                    'orange',
                    -Math.sin(this.angle) * 2 - this.velocity.x * 0.5,
                    Math.cos(this.angle) * 2 - this.velocity.y * 0.5
                )
            );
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

        // Make ship blink if invulnerable
        if (this.invulnerable && Math.floor(this.respawnTimer / 5) % 2 === 0) {
            this.game.context.restore();
            return;
        }

        // Draw ship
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
}

// Import required classes
import { Bullet } from './bullet.js';
import { Particle } from './particle.js';