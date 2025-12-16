# StarShatter - Asteroids Game

A classic Asteroids arcade game built with HTML5 Canvas and vanilla JavaScript (ES6+). This project features a complete, fully playable arcade experience with modern game development practices.

## Features

### Game Mechanics
- **Player Ship**: Triangular spaceship with realistic physics
  - Rotate with A/D or Left/Right arrows
  - Thrust with W or Up arrow (realistic inertia)
  - Shoot bullets with Space bar (cooldown system)
  - Hyperspace jump with Z (random teleport with small failure chance)

- **Asteroid System**: Three sizes with dynamic splitting
  - Large (30px) → splits into 2 Medium (15px)
  - Medium (15px) → splits into 2 Small (8px)
  - Small (8px) → destroyed on impact
  - Random spawn positions and velocities
  - Screen wrapping support

- **UFO System**: Intelligent enemy ships
  - Spawns periodically based on wave progress
  - Two sizes: Large (25px) and Small (15px)
  - Shoots at player with varying accuracy
  - Horizontal movement with slight vertical oscillation

- **Particle Effects**: Enhanced visual experience
  - Ship thrust trail (orange particles)
  - Explosion effects (white particles)
  - Hyperspace teleportation particles

### UI & Game Features
- **Score System**: Points awarded for destroying objects
  - Large Asteroid: 100 points
  - Medium Asteroid: 50 points
  - Small Asteroid: 20 points
  - Large UFO: 200 points
  - Small UFO: 1000 points

- **Lives System**: 3 starting lives
  - Respawn after 2 seconds with invulnerability period
  - Game over when lives reach 0

- **Wave System**: Progressive difficulty
  - Each wave adds more asteroids
  - UFO spawn interval decreases with wave progress
  - Automatic transition to next wave when all asteroids are destroyed

- **Persistent High Score**: Uses localStorage to save high score

## Installation

1. Clone or download the project files
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development Server

Run the development server on port 28787:

```bash
npm run dev
```

Or using Python's built-in server:

```bash
npm start
```

### Game Controls

- **W / Up Arrow**: Thrust (accelerate ship)
- **A / Left Arrow**: Rotate ship left
- **D / Right Arrow**: Rotate ship right
- **Space**: Shoot bullet
- **Z**: Hyperspace jump (random teleport)
- **R**: Restart game (after game over)
- **P**: Pause game (toggle)

## Testing

### Playwright Tests

The project includes a comprehensive Playwright test suite covering:
- Page loading and UI elements
- Game control functionality
- Game restart feature

#### Run Tests

```bash
npm test
```

#### Install Playwright Browsers

```bash
npx playwright install
```

## Project Structure

```
StarShatter/
├─ src/
│  └─ game/
│     ├─ game.js       # Main game class (game loop, physics, collision)
│     ├─ ship.js        # Player ship class (movement, shooting, jumping)
│     ├─ asteroid.js    # Asteroid class (spawning, splitting, movement)
│     ├─ bullet.js      # Bullet class
│     ├─ ufo.js         # UFO enemy class
│     └─ particle.js    # Particle effect system
├─ tests/
│  └─ game.spec.js      # Playwright test suite
├─ index.html            # Game entry point
├─ package.json          # Project configuration
└─ README.md             # Game documentation
```

## Technologies

- **HTML5 Canvas**: Rendering engine
- **Vanilla JavaScript (ES6+)**: Game logic and mechanics
- **CSS3**: UI styling and layout
- **Playwright**: End-to-end testing framework
- **http-server**: Development server

## License

MIT License

## Features Implementation Check

### Required Features (All Implemented)
- [x] Canvas size 800x600 with black background
- [x] Screen wrapping for all game objects
- [x] requestAnimationFrame game loop
- [x] Player ship with triangular shape
- [x] Ship rotation (A/D or arrow keys)
- [x] Ship thrust with inertia
- [x] Bullet shooting system with cooldown
- [x] Hyperspace jump (Z key) with random teleportation
- [x] Asteroid system with three sizes (Large/Medium/Small)
- [x] Asteroid splitting behavior
- [x] Initial 4-6 large asteroids at game start
- [x] Automatic wave progression
- [x] Bullet lifecycle (2-3 seconds)
- [x] Point scoring system
- [x] UFO system with periodic spawning
- [x] UFO shooting at player
- [x] UFO scoring (200-1000 points)
- [x] Realistic rotation inertia
- [x] Velocity friction decay
- [x] Collision detection
- [x] UI display (Score/High Score/Lives)
- [x] Game over screen and restart function (R key)

### Visual & Sound Features (Implemented)
- [x] Canvas 2D vector graphics (retro monochrome style)
- [x] Ship thrust trail effect (orange particles)
- [x] Explosion particle effects (white particles)
- [x] Hyperspace teleportation particles
- [x] Sound API integration (placeholder for sound files)

## Browser Compatibility

Works on all modern browsers supporting HTML5 Canvas and ES6+:
- Chrome/Edge 80+
- Firefox 75+
- Safari 13+

## Future Enhancements

- Sound effects (shooting, explosion, thrust)
- Background music
- Ship power-ups
- More UFO behavior patterns
- Leaderboard system
- Mobile touch controls
- Enhanced graphics with color variations
- Particle effect enhancements