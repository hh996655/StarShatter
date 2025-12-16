export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.context = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;

        // Game state
        this.score = 0;
        this.highScore = localStorage.getItem('asteroidsHighScore') || 0;
        this.lives = 3;
        this.gameState = 'playing'; // 'playing', 'paused', 'gameover'
        this.wave = 1;

        // Game objects
        this.ship = null;
        this.asteroids = [];
        this.bullets = [];
        this.ufos = [];
        this.particles = [];

        // Input handling
        this.keys = {};

        // Timers
        this.ufoSpawnTimer = 0;
        this.ufoSpawnInterval = 300; // 5 seconds at 60fps

        // Initialize game
        this.init();
        this.setupEventListeners();
    }

    init() {
        // Create ship
        this.ship = new Ship(this, this.width / 2, this.height / 2);

        // Generate initial asteroids
        this.generateAsteroids(5);
    }

    setupEventListeners() {
        // Keyboard input
        document.addEventListener('keydown', (event) => {
            this.keys[event.code] = true;

            // Handle restart
            if (event.code === 'KeyR' && this.gameState === 'gameover') {
                this.restart();
            }

            // Handle pause
            if (event.code === 'KeyP') {
                this.togglePause();
            }
        });

        document.addEventListener('keyup', (event) => {
            this.keys[event.code] = false;
        });
    }

    start() {
        this.gameLoop();
    }

    gameLoop() {
        this.update();
        this.render();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        if (this.gameState !== 'playing') return;

        // Update ship
        if (this.ship && this.ship.alive) {
            this.ship.update();
        }

        // Update asteroids
        this.asteroids.forEach((asteroid, index) => {
            asteroid.update();
            if (!asteroid.alive) {
                this.asteroids.splice(index, 1);
            }
        });

        // Update bullets
        this.bullets.forEach((bullet, index) => {
            bullet.update();
            if (!bullet.alive) {
                this.bullets.splice(index, 1);
            }
        });

        // Update UFOs
        this.ufos.forEach((ufo, index) => {
            ufo.update();
            if (!ufo.alive) {
                this.ufos.splice(index, 1);
            }
        });

        // Update particles
        this.particles.forEach((particle, index) => {
            particle.update();
            if (!particle.alive) {
                this.particles.splice(index, 1);
            }
        });

        // Check collisions
        this.checkCollisions();

        // Spawn UFO
        this.ufoSpawnTimer++;
        if (this.ufoSpawnTimer >= this.ufoSpawnInterval && this.asteroids.length > 0) {
            this.spawnUFO();
            this.ufoSpawnTimer = 0;
        }

        // Check wave completion
        if (this.asteroids.length === 0 && this.ship.alive) {
            this.nextWave();
        }

        // Update UI
        this.updateUI();
    }

    render() {
        // Clear canvas
        this.context.fillStyle = '#000';
        this.context.fillRect(0, 0, this.width, this.height);

        // Render game objects
        this.asteroids.forEach(asteroid => asteroid.render());
        this.bullets.forEach(bullet => bullet.render());
        this.ufos.forEach(ufo => ufo.render());
        this.particles.forEach(particle => particle.render());

        if (this.ship && this.ship.alive) {
            this.ship.render();
        }

        // Render UI
        this.renderUI();
    }

    generateAsteroids(count) {
        for (let i = 0; i < count; i++) {
            // Spawn asteroids at edges of screen
            let x, y;
            const edge = Math.floor(Math.random() * 4); // 0: top, 1: right, 2: bottom, 3: left

            switch (edge) {
                case 0:
                    x = Math.random() * this.width;
                    y = -50;
                    break;
                case 1:
                    x = this.width + 50;
                    y = Math.random() * this.height;
                    break;
                case 2:
                    x = Math.random() * this.width;
                    y = this.height + 50;
                    break;
                case 3:
                    x = -50;
                    y = Math.random() * this.height;
                    break;
            }

            this.asteroids.push(new Asteroid(this, x, y, 'large'));
        }
    }

    spawnUFO() {
        const size = Math.random() > 0.5 ? 'small' : 'large';
        const x = Math.random() > 0.5 ? -50 : this.width + 50;
        const y = Math.random() * (this.height - 100) + 50;
        this.ufos.push(new UFO(this, x, y, size));
    }

    checkCollisions() {
        // Ship vs Asteroids
        if (this.ship && this.ship.alive) {
            this.asteroids.forEach(asteroid => {
                if (this.isColliding(this.ship, asteroid)) {
                    this.ship.explode();
                    this.lives--;
                    if (this.lives <= 0) {
                        this.gameOver();
                    }
                }
            });

            // Ship vs UFOs
            this.ufos.forEach(ufo => {
                if (this.isColliding(this.ship, ufo)) {
                    this.ship.explode();
                    ufo.explode();
                    this.lives--;
                    if (this.lives <= 0) {
                        this.gameOver();
                    }
                }
            });
        }

        // Bullets vs Asteroids
        this.bullets.forEach((bullet, bulletIndex) => {
            if (bullet.owner === 'ship') {
                this.asteroids.forEach((asteroid, asteroidIndex) => {
                    if (this.isColliding(bullet, asteroid)) {
                        asteroid.split();
                        this.bullets.splice(bulletIndex, 1);
                        this.score += asteroid.points;
                        if (this.score > this.highScore) {
                            this.highScore = this.score;
                            localStorage.setItem('asteroidsHighScore', this.highScore);
                        }
                    }
                });

                // Bullets vs UFOs
                this.ufos.forEach((ufo, ufoIndex) => {
                    if (this.isColliding(bullet, ufo)) {
                        ufo.explode();
                        this.bullets.splice(bulletIndex, 1);
                        this.score += ufo.points;
                        if (this.score > this.highScore) {
                            this.highScore = this.score;
                            localStorage.setItem('asteroidsHighScore', this.highScore);
                        }
                    }
                });
            }
        });

        // UFO Bullets vs Ship
        this.bullets.forEach((bullet, bulletIndex) => {
            if (bullet.owner === 'ufo' && this.ship && this.ship.alive) {
                if (this.isColliding(bullet, this.ship)) {
                    this.ship.explode();
                    this.bullets.splice(bulletIndex, 1);
                    this.lives--;
                    if (this.lives <= 0) {
                        this.gameOver();
                    }
                }
            }
        });
    }

    isColliding(obj1, obj2) {
        // Simple circle collision for now
        const dx = obj1.x - obj2.x;
        const dy = obj1.y - obj2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < obj1.radius + obj2.radius;
    }

    nextWave() {
        this.wave++;
        this.ufoSpawnInterval = Math.max(120, 300 - (this.wave * 10)); // Decrease interval with each wave
        this.generateAsteroids(5 + this.wave); // Increase asteroid count with each wave
    }

    gameOver() {
        this.gameState = 'gameover';
        const gameOverElement = document.getElementById('gameOver');
        const finalScoreElement = document.getElementById('finalScore');
        finalScoreElement.textContent = this.score;
        gameOverElement.style.display = 'block';
    }

    restart() {
        // Reset game state
        this.score = 0;
        this.lives = 3;
        this.gameState = 'playing';
        this.wave = 1;
        this.ufoSpawnTimer = 0;
        this.ufoSpawnInterval = 300;

        // Clear game objects
        this.asteroids = [];
        this.bullets = [];
        this.ufos = [];
        this.particles = [];

        // Reinitialize
        this.init();

        // Hide game over screen
        document.getElementById('gameOver').style.display = 'none';

        // Update UI
        this.updateUI();
    }

    togglePause() {
        this.gameState = this.gameState === 'playing' ? 'paused' : 'playing';
    }

    updateUI() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('highScore').textContent = this.highScore;
        document.getElementById('lives').textContent = this.lives;
    }

    renderUI() {
        // UI is rendered via HTML elements
    }
}

// Import other classes
import { Ship } from './ship.js';
import { Asteroid } from './asteroid.js';
import { Bullet } from './bullet.js';
import { UFO } from './ufo.js';
import { Particle } from './particle.js';