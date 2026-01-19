import * as PIXI from "pixi.js";

// ============================================================================
// CONFIGURATION
// ============================================================================
const CONFIG = {
  GAME_WIDTH: 1280,
  GAME_HEIGHT: 720,
  PIXEL_SCALE: 4,
  PLAYER_SPEED: 200,
  ENEMY_BASE_SPEED: 60,
  SPAWN_DISTANCE: 500,
  XP_ATTRACT_DISTANCE: 100,
  XP_COLLECT_DISTANCE: 20,
  BASE_XP_TO_LEVEL: 10,
  XP_SCALE: 1.5,
};

// ============================================================================
// COLOR PALETTES
// ============================================================================
const PALETTES = {
  player: {
    skin: 0xffd5b8,
    hair: 0x8b4513,
    clothes: 0x4a69bd,
    cape: 0xe74c3c,
    outline: 0x2c2c54,
  },
  enemies: {
    bat: { body: 0x6c5ce7, wing: 0x5f27cd, eye: 0xff6b6b },
    skeleton: { bone: 0xf5f5dc, dark: 0xbdc3c7, eye: 0xe74c3c },
    slime: { body: 0x27ae60, dark: 0x1e8449, shine: 0x82e0aa },
    ghost: { body: 0xecf0f1, dark: 0xbdc3c7, eye: 0x9b59b6 },
    demon: { body: 0xc0392b, horn: 0x922b21, eye: 0xf1c40f },
  },
  projectiles: {
    magic: 0x9b59b6,
    fire: 0xe67e22,
    holy: 0xf1c40f,
    ice: 0x3498db,
    lightning: 0x00ffff,
  },
  xp: {
    small: 0x3498db,
    medium: 0x9b59b6,
    large: 0xf1c40f,
  },
};

// ============================================================================
// PIXEL ART GENERATOR
// ============================================================================
class PixelArtGenerator {
  static createTexture(app, pixelData, scale = CONFIG.PIXEL_SCALE) {
    const width = pixelData[0].length;
    const height = pixelData.length;

    const graphics = new PIXI.Graphics();

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const color = pixelData[y][x];
        if (color !== null) {
          graphics.rect(x * scale, y * scale, scale, scale);
          graphics.fill(color);
        }
      }
    }

    return app.renderer.generateTexture(graphics);
  }

  static createPlayerSprite(app) {
    const p = PALETTES.player;
    const _ = null;

    const pixelData = [
      [_, _, p.hair, p.hair, p.hair, p.hair, _, _],
      [_, p.hair, p.hair, p.hair, p.hair, p.hair, p.hair, _],
      [_, p.hair, p.skin, p.skin, p.skin, p.skin, p.hair, _],
      [_, p.outline, p.skin, p.outline, p.skin, p.outline, p.outline, _],
      [_, _, p.skin, p.skin, p.skin, p.skin, _, _],
      [_, p.cape, p.clothes, p.clothes, p.clothes, p.clothes, p.cape, _],
      [p.cape, p.cape, p.clothes, p.clothes, p.clothes, p.clothes, p.cape, p.cape],
      [p.cape, _, p.clothes, _, _, p.clothes, _, p.cape],
      [_, _, p.outline, _, _, p.outline, _, _],
      [_, _, p.outline, _, _, p.outline, _, _],
    ];

    return this.createTexture(app, pixelData);
  }

  static createBatSprite(app) {
    const c = PALETTES.enemies.bat;
    const _ = null;

    const pixelData = [
      [c.wing, _, _, c.body, c.body, _, _, c.wing],
      [c.wing, c.wing, c.body, c.body, c.body, c.body, c.wing, c.wing],
      [_, c.wing, c.body, c.eye, c.eye, c.body, c.wing, _],
      [_, _, c.body, c.body, c.body, c.body, _, _],
      [_, _, _, c.body, c.body, _, _, _],
    ];

    return this.createTexture(app, pixelData);
  }

  static createSkeletonSprite(app) {
    const c = PALETTES.enemies.skeleton;
    const _ = null;

    const pixelData = [
      [_, _, c.bone, c.bone, c.bone, c.bone, _, _],
      [_, c.bone, c.bone, c.bone, c.bone, c.bone, c.bone, _],
      [_, c.bone, c.eye, c.dark, c.dark, c.eye, c.bone, _],
      [_, _, c.bone, c.dark, c.dark, c.bone, _, _],
      [_, _, _, c.bone, c.bone, _, _, _],
      [_, c.bone, c.bone, c.bone, c.bone, c.bone, c.bone, _],
      [_, _, _, c.bone, c.bone, _, _, _],
      [_, _, c.bone, _, _, c.bone, _, _],
      [_, c.bone, _, _, _, _, c.bone, _],
    ];

    return this.createTexture(app, pixelData);
  }

  static createSlimeSprite(app) {
    const c = PALETTES.enemies.slime;
    const _ = null;

    const pixelData = [
      [_, _, c.shine, c.body, c.body, _, _, _],
      [_, c.body, c.shine, c.body, c.body, c.body, _, _],
      [c.body, c.body, c.body, c.body, c.body, c.body, c.body, _],
      [c.body, c.body, c.dark, c.body, c.dark, c.body, c.body, _],
      [c.dark, c.body, c.body, c.body, c.body, c.body, c.dark, _],
      [_, c.dark, c.dark, c.dark, c.dark, c.dark, _, _],
    ];

    return this.createTexture(app, pixelData);
  }

  static createGhostSprite(app) {
    const c = PALETTES.enemies.ghost;
    const _ = null;

    const pixelData = [
      [_, _, c.body, c.body, c.body, c.body, _, _],
      [_, c.body, c.body, c.body, c.body, c.body, c.body, _],
      [c.body, c.body, c.eye, c.body, c.body, c.eye, c.body, c.body],
      [c.body, c.body, c.body, c.body, c.body, c.body, c.body, c.body],
      [c.body, c.body, c.body, c.dark, c.dark, c.body, c.body, c.body],
      [c.body, c.dark, c.body, c.body, c.body, c.body, c.dark, c.body],
      [c.body, _, c.dark, c.body, c.body, c.dark, _, c.body],
    ];

    return this.createTexture(app, pixelData);
  }

  static createDemonSprite(app) {
    const c = PALETTES.enemies.demon;
    const _ = null;

    const pixelData = [
      [c.horn, _, _, _, _, _, _, c.horn],
      [c.horn, c.horn, _, _, _, _, c.horn, c.horn],
      [_, c.body, c.body, c.body, c.body, c.body, c.body, _],
      [c.body, c.body, c.eye, c.body, c.body, c.eye, c.body, c.body],
      [c.body, c.body, c.body, c.body, c.body, c.body, c.body, c.body],
      [_, c.body, c.body, c.horn, c.horn, c.body, c.body, _],
      [_, _, c.body, c.body, c.body, c.body, _, _],
      [_, c.body, _, c.body, c.body, _, c.body, _],
    ];

    return this.createTexture(app, pixelData);
  }

  static createXPGemSprite(app, size = 'small') {
    const color = PALETTES.xp[size];
    const shine = 0xffffff;
    const dark = color - 0x222222;
    const _ = null;

    let pixelData;
    if (size === 'small') {
      pixelData = [
        [_, shine, _],
        [color, color, color],
        [_, dark, _],
      ];
    } else if (size === 'medium') {
      pixelData = [
        [_, shine, color, _],
        [shine, color, color, color],
        [color, color, color, dark],
        [_, color, dark, _],
      ];
    } else {
      pixelData = [
        [_, _, shine, color, _, _],
        [_, shine, color, color, color, _],
        [shine, color, color, color, color, color],
        [color, color, color, color, color, dark],
        [_, color, color, color, dark, _],
        [_, _, color, dark, _, _],
      ];
    }

    return this.createTexture(app, pixelData, size === 'small' ? 3 : size === 'medium' ? 4 : 5);
  }

  static createProjectileSprite(app, type) {
    const color = PALETTES.projectiles[type] || 0xffffff;
    const bright = 0xffffff;
    const _ = null;

    let pixelData;
    switch (type) {
      case 'magic':
        pixelData = [
          [_, bright, _],
          [bright, color, bright],
          [_, bright, _],
        ];
        break;
      case 'fire':
        pixelData = [
          [_, 0xf1c40f, _],
          [0xf1c40f, color, 0xf1c40f],
          [color, color, color],
          [_, color, _],
        ];
        break;
      case 'holy':
        pixelData = [
          [_, _, bright, _, _],
          [_, bright, color, bright, _],
          [bright, color, color, color, bright],
          [_, bright, color, bright, _],
          [_, _, bright, _, _],
        ];
        break;
      case 'lightning':
        pixelData = [
          [_, _, color, _],
          [_, color, bright, _],
          [color, bright, _, _],
          [_, color, bright, _],
          [_, _, color, _],
        ];
        break;
      default:
        pixelData = [
          [bright, color],
          [color, bright],
        ];
    }

    return this.createTexture(app, pixelData, 3);
  }

  static createAuraRing(app, radius, color) {
    const graphics = new PIXI.Graphics();
    graphics.circle(0, 0, radius);
    graphics.stroke({ width: 3, color: color, alpha: 0.6 });
    return app.renderer.generateTexture(graphics);
  }
}

// ============================================================================
// PARTICLE SYSTEM
// ============================================================================
class ParticleSystem {
  constructor(container) {
    this.container = container;
    this.particles = [];
  }

  emit(x, y, options = {}) {
    const {
      count = 5,
      color = 0xffffff,
      speed = 100,
      lifetime = 0.5,
      size = 4,
      gravity = 0,
      spread = Math.PI * 2,
      angle = 0,
    } = options;

    for (let i = 0; i < count; i++) {
      const particle = new PIXI.Graphics();
      particle.rect(-size / 2, -size / 2, size, size);
      particle.fill(color);

      particle.x = x;
      particle.y = y;

      const particleAngle = angle + (Math.random() - 0.5) * spread;
      const particleSpeed = speed * (0.5 + Math.random() * 0.5);

      particle.vx = Math.cos(particleAngle) * particleSpeed;
      particle.vy = Math.sin(particleAngle) * particleSpeed;
      particle.lifetime = lifetime;
      particle.maxLifetime = lifetime;
      particle.gravity = gravity;

      this.container.addChild(particle);
      this.particles.push(particle);
    }
  }

  update(delta) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const particle = this.particles[i];

      particle.lifetime -= delta;
      particle.vy += particle.gravity * delta;

      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;

      particle.alpha = particle.lifetime / particle.maxLifetime;
      particle.scale.set(particle.lifetime / particle.maxLifetime);

      if (particle.lifetime <= 0) {
        this.container.removeChild(particle);
        particle.destroy();
        this.particles.splice(i, 1);
      }
    }
  }
}

// ============================================================================
// GAME ENTITIES
// ============================================================================
class Entity {
  constructor(x, y, texture) {
    this.sprite = new PIXI.Sprite(texture);
    this.sprite.anchor.set(0.5);
    this.sprite.x = x;
    this.sprite.y = y;
    this.vx = 0;
    this.vy = 0;
    this.active = true;
  }

  get x() {
    return this.sprite.x;
  }
  set x(val) {
    this.sprite.x = val;
  }
  get y() {
    return this.sprite.y;
  }
  set y(val) {
    this.sprite.y = val;
  }

  update(delta) {}

  destroy() {
    this.active = false;
    if (this.sprite.parent) {
      this.sprite.parent.removeChild(this.sprite);
    }
    this.sprite.destroy();
  }
}

class Player extends Entity {
  constructor(x, y, texture) {
    super(x, y, texture);
    this.maxHealth = 100;
    this.health = this.maxHealth;
    this.level = 1;
    this.xp = 0;
    this.xpToLevel = CONFIG.BASE_XP_TO_LEVEL;
    this.speed = CONFIG.PLAYER_SPEED;
    this.weapons = [];
    this.invincibleTime = 0;
    this.damageFlashTime = 0;
  }

  update(delta, keys) {
    // Movement
    let dx = 0,
      dy = 0;
    if (keys.up) dy -= 1;
    if (keys.down) dy += 1;
    if (keys.left) dx -= 1;
    if (keys.right) dx += 1;

    // Normalize diagonal movement
    if (dx !== 0 && dy !== 0) {
      const len = Math.sqrt(dx * dx + dy * dy);
      dx /= len;
      dy /= len;
    }

    this.x += dx * this.speed * delta;
    this.y += dy * this.speed * delta;

    // Flip sprite based on direction
    if (dx !== 0) {
      this.sprite.scale.x = dx > 0 ? 1 : -1;
    }

    // Invincibility timer
    if (this.invincibleTime > 0) {
      this.invincibleTime -= delta;
      this.sprite.alpha = Math.sin(Date.now() * 0.02) > 0 ? 0.5 : 1;
    } else {
      this.sprite.alpha = 1;
    }

    // Damage flash
    if (this.damageFlashTime > 0) {
      this.damageFlashTime -= delta;
      this.sprite.tint = 0xff0000;
    } else {
      this.sprite.tint = 0xffffff;
    }
  }

  takeDamage(amount) {
    if (this.invincibleTime > 0) return false;

    this.health -= amount;
    this.invincibleTime = 1;
    this.damageFlashTime = 0.1;

    return this.health <= 0;
  }

  heal(amount) {
    this.health = Math.min(this.maxHealth, this.health + amount);
  }

  addXP(amount) {
    this.xp += amount;
    if (this.xp >= this.xpToLevel) {
      return true; // Level up!
    }
    return false;
  }

  levelUp() {
    this.level++;
    this.xp -= this.xpToLevel;
    this.xpToLevel = Math.floor(CONFIG.BASE_XP_TO_LEVEL * Math.pow(CONFIG.XP_SCALE, this.level - 1));
  }
}

class Enemy extends Entity {
  constructor(x, y, texture, type, health, damage, speed, xpValue) {
    super(x, y, texture);
    this.type = type;
    this.maxHealth = health;
    this.health = health;
    this.damage = damage;
    this.speed = speed;
    this.xpValue = xpValue;
    this.hitFlashTime = 0;
  }

  update(delta, playerX, playerY) {
    // Move toward player
    const dx = playerX - this.x;
    const dy = playerY - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > 0) {
      this.x += (dx / dist) * this.speed * delta;
      this.y += (dy / dist) * this.speed * delta;

      // Flip sprite
      this.sprite.scale.x = dx > 0 ? 1 : -1;
    }

    // Hit flash
    if (this.hitFlashTime > 0) {
      this.hitFlashTime -= delta;
      this.sprite.tint = 0xffffff;
    } else {
      this.sprite.tint = 0xffffff;
    }

    // Bobbing animation for flying enemies
    if (this.type === 'bat' || this.type === 'ghost') {
      this.sprite.y += Math.sin(Date.now() * 0.01 + this.x) * 0.5;
    }
  }

  takeDamage(amount) {
    this.health -= amount;
    this.hitFlashTime = 0.1;
    this.sprite.tint = 0xffffff;
    return this.health <= 0;
  }
}

class Projectile extends Entity {
  constructor(x, y, texture, vx, vy, damage, piercing = 1) {
    super(x, y, texture);
    this.vx = vx;
    this.vy = vy;
    this.damage = damage;
    this.piercing = piercing;
    this.hitEnemies = new Set();
    this.lifetime = 3;

    // Rotate to face direction
    this.sprite.rotation = Math.atan2(vy, vx);
  }

  update(delta) {
    this.x += this.vx * delta;
    this.y += this.vy * delta;
    this.lifetime -= delta;

    if (this.lifetime <= 0) {
      this.active = false;
    }
  }
}

class XPGem extends Entity {
  constructor(x, y, texture, value) {
    super(x, y, texture);
    this.value = value;
    this.attractSpeed = 0;
    this.collected = false;
  }

  update(delta, playerX, playerY) {
    const dx = playerX - this.x;
    const dy = playerY - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < CONFIG.XP_ATTRACT_DISTANCE || this.collected) {
      this.collected = true;
      this.attractSpeed = Math.min(this.attractSpeed + 800 * delta, 600);

      if (dist > 0) {
        this.x += (dx / dist) * this.attractSpeed * delta;
        this.y += (dy / dist) * this.attractSpeed * delta;
      }
    }

    // Floating animation
    this.sprite.y += Math.sin(Date.now() * 0.005 + this.x) * 0.3;
  }
}

// ============================================================================
// WEAPONS
// ============================================================================
const WEAPONS = {
  magicWand: {
    name: 'Magic Wand',
    icon: '🪄',
    description: 'Shoots magic missiles at nearest enemy',
    cooldown: 1,
    damage: 10,
    projectileSpeed: 400,
    type: 'magic',
  },
  fireball: {
    name: 'Fireball',
    icon: '🔥',
    description: 'Launches explosive fireballs',
    cooldown: 1.5,
    damage: 25,
    projectileSpeed: 300,
    type: 'fire',
  },
  holyWater: {
    name: 'Holy Water',
    icon: '💧',
    description: 'Creates damaging zones',
    cooldown: 3,
    damage: 15,
    areaRadius: 60,
    type: 'holy',
  },
  lightning: {
    name: 'Lightning Ring',
    icon: '⚡',
    description: 'Strikes random nearby enemies',
    cooldown: 2,
    damage: 20,
    range: 200,
    type: 'lightning',
  },
  garlic: {
    name: 'Garlic Aura',
    icon: '🧄',
    description: 'Damages enemies around you',
    cooldown: 0.5,
    damage: 5,
    areaRadius: 80,
    type: 'aura',
  },
};

class Weapon {
  constructor(type, level = 1) {
    this.type = type;
    this.config = { ...WEAPONS[type] };
    this.level = level;
    this.cooldownTimer = 0;
  }

  upgrade() {
    this.level++;
    this.config.damage *= 1.2;
    this.config.cooldown *= 0.9;
  }

  update(delta) {
    if (this.cooldownTimer > 0) {
      this.cooldownTimer -= delta;
    }
  }

  canFire() {
    return this.cooldownTimer <= 0;
  }

  fire() {
    this.cooldownTimer = this.config.cooldown;
  }
}

// ============================================================================
// UPGRADES
// ============================================================================
const UPGRADES = {
  newWeapon_fireball: {
    name: 'Fireball',
    icon: '🔥',
    description: 'Gain a new weapon: Fireball',
    type: 'newWeapon',
    weapon: 'fireball',
  },
  newWeapon_holyWater: {
    name: 'Holy Water',
    icon: '💧',
    description: 'Gain a new weapon: Holy Water',
    type: 'newWeapon',
    weapon: 'holyWater',
  },
  newWeapon_lightning: {
    name: 'Lightning',
    icon: '⚡',
    description: 'Gain a new weapon: Lightning Ring',
    type: 'newWeapon',
    weapon: 'lightning',
  },
  newWeapon_garlic: {
    name: 'Garlic',
    icon: '🧄',
    description: 'Gain a new weapon: Garlic Aura',
    type: 'newWeapon',
    weapon: 'garlic',
  },
  maxHealth: {
    name: 'Max Health',
    icon: '❤️',
    description: '+20 Maximum Health',
    type: 'stat',
    stat: 'maxHealth',
    value: 20,
  },
  speed: {
    name: 'Swift Boots',
    icon: '👟',
    description: '+15% Movement Speed',
    type: 'stat',
    stat: 'speed',
    multiplier: 1.15,
  },
  heal: {
    name: 'Healing',
    icon: '💚',
    description: 'Restore 30 Health',
    type: 'heal',
    value: 30,
  },
  xpBoost: {
    name: 'XP Magnet',
    icon: '🧲',
    description: 'Collect all XP on screen',
    type: 'collectXP',
  },
};

// ============================================================================
// MAIN GAME CLASS
// ============================================================================
class Game {
  constructor() {
    this.app = null;
    this.gameContainer = null;
    this.player = null;
    this.enemies = [];
    this.projectiles = [];
    this.xpGems = [];
    this.areaEffects = [];
    this.particles = null;
    this.textures = {};

    this.keys = { up: false, down: false, left: false, right: false };
    this.gameTime = 0;
    this.killCount = 0;
    this.isRunning = false;
    this.isPaused = false;
    this.spawnTimer = 0;
    this.difficultyTimer = 0;
    this.difficulty = 1;

    this.worldBounds = {
      minX: -2000,
      maxX: 2000,
      minY: -2000,
      maxY: 2000,
    };
  }

  async init() {
    // Initialize PIXI Application
    this.app = new PIXI.Application();
    await this.app.init({
      canvas: document.getElementById('game-canvas'),
      width: CONFIG.GAME_WIDTH,
      height: CONFIG.GAME_HEIGHT,
      backgroundColor: 0x1a1a2e,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true,
    });

    // Create game container (for camera)
    this.gameContainer = new PIXI.Container();
    this.app.stage.addChild(this.gameContainer);

    // Create background
    this.createBackground();

    // Generate textures
    await this.generateTextures();

    // Create particle system
    this.particles = new ParticleSystem(this.gameContainer);

    // Setup input
    this.setupInput();

    // Setup UI
    this.setupUI();

    // Create floating pixels for start screen
    this.createFloatingPixels();
  }

  createBackground() {
    this.backgroundContainer = new PIXI.Container();
    this.gameContainer.addChild(this.backgroundContainer);

    // Create a tiled grass/ground pattern
    const tileSize = 64;
    const tilesX = Math.ceil((this.worldBounds.maxX - this.worldBounds.minX) / tileSize);
    const tilesY = Math.ceil((this.worldBounds.maxY - this.worldBounds.minY) / tileSize);

    const colors = [0x1a1a2e, 0x16162a, 0x1e1e32, 0x141428];

    for (let y = 0; y < tilesY; y++) {
      for (let x = 0; x < tilesX; x++) {
        const tile = new PIXI.Graphics();
        const colorIndex = (x + y) % colors.length;
        tile.rect(0, 0, tileSize, tileSize);
        tile.fill(colors[colorIndex]);
        tile.x = this.worldBounds.minX + x * tileSize;
        tile.y = this.worldBounds.minY + y * tileSize;
        this.backgroundContainer.addChild(tile);

        // Add occasional decorations
        if (Math.random() < 0.1) {
          const decoration = new PIXI.Graphics();
          const decColor = Math.random() < 0.5 ? 0x27ae60 : 0x2ecc71;
          decoration.rect(0, 0, 4, 4);
          decoration.fill(decColor);
          decoration.x = tile.x + Math.random() * (tileSize - 4);
          decoration.y = tile.y + Math.random() * (tileSize - 4);
          decoration.alpha = 0.3;
          this.backgroundContainer.addChild(decoration);
        }
      }
    }
  }

  async generateTextures() {
    this.textures.player = PixelArtGenerator.createPlayerSprite(this.app);
    this.textures.bat = PixelArtGenerator.createBatSprite(this.app);
    this.textures.skeleton = PixelArtGenerator.createSkeletonSprite(this.app);
    this.textures.slime = PixelArtGenerator.createSlimeSprite(this.app);
    this.textures.ghost = PixelArtGenerator.createGhostSprite(this.app);
    this.textures.demon = PixelArtGenerator.createDemonSprite(this.app);

    this.textures.xpSmall = PixelArtGenerator.createXPGemSprite(this.app, 'small');
    this.textures.xpMedium = PixelArtGenerator.createXPGemSprite(this.app, 'medium');
    this.textures.xpLarge = PixelArtGenerator.createXPGemSprite(this.app, 'large');

    this.textures.magic = PixelArtGenerator.createProjectileSprite(this.app, 'magic');
    this.textures.fire = PixelArtGenerator.createProjectileSprite(this.app, 'fire');
    this.textures.holy = PixelArtGenerator.createProjectileSprite(this.app, 'holy');
    this.textures.lightning = PixelArtGenerator.createProjectileSprite(this.app, 'lightning');
  }

  setupInput() {
    const keyMap = {
      ArrowUp: 'up',
      KeyW: 'up',
      ArrowDown: 'down',
      KeyS: 'down',
      ArrowLeft: 'left',
      KeyA: 'left',
      ArrowRight: 'right',
      KeyD: 'right',
    };

    window.addEventListener('keydown', (e) => {
      if (keyMap[e.code]) {
        this.keys[keyMap[e.code]] = true;
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (keyMap[e.code]) {
        this.keys[keyMap[e.code]] = false;
      }
    });
  }

  setupUI() {
    // Start button
    document.getElementById('start-btn').addEventListener('click', () => {
      document.getElementById('start-screen').classList.add('hidden');
      this.startGame();
    });

    // Restart button
    document.getElementById('restart-btn').addEventListener('click', () => {
      document.getElementById('game-over-screen').classList.add('hidden');
      this.startGame();
    });
  }

  createFloatingPixels() {
    const container = document.getElementById('floating-pixels');
    const colors = ['#e94560', '#ffd93d', '#16c79a', '#9b59b6', '#3498db'];

    for (let i = 0; i < 20; i++) {
      const pixel = document.createElement('div');
      pixel.className = 'floating-pixel';
      pixel.style.left = Math.random() * 100 + '%';
      pixel.style.animationDelay = Math.random() * 10 + 's';
      pixel.style.animationDuration = 8 + Math.random() * 6 + 's';
      pixel.style.background = colors[Math.floor(Math.random() * colors.length)];
      container.appendChild(pixel);
    }
  }

  startGame() {
    // Reset game state
    this.gameTime = 0;
    this.killCount = 0;
    this.difficulty = 1;
    this.spawnTimer = 0;
    this.difficultyTimer = 0;
    this.isRunning = true;
    this.isPaused = false;

    // Clear existing entities
    this.enemies.forEach((e) => e.destroy());
    this.projectiles.forEach((p) => p.destroy());
    this.xpGems.forEach((x) => x.destroy());
    this.areaEffects.forEach((a) => {
      if (a.parent) a.parent.removeChild(a);
      a.destroy();
    });

    this.enemies = [];
    this.projectiles = [];
    this.xpGems = [];
    this.areaEffects = [];

    // Create player
    if (this.player) this.player.destroy();
    this.player = new Player(0, 0, this.textures.player);
    this.gameContainer.addChild(this.player.sprite);

    // Give starting weapon
    this.player.weapons = [new Weapon('magicWand')];

    // Update weapons display
    this.updateWeaponsDisplay();

    // Start game loop
    this.app.ticker.remove(this.gameLoop, this);
    this.app.ticker.add(this.gameLoop, this);
  }

  gameLoop = (ticker) => {
    if (!this.isRunning || this.isPaused) return;
    if (!this.player || !this.player.active) return;

    const delta = ticker.deltaTime / 60; // Convert to seconds

    // Update game time
    this.gameTime += delta;
    this.difficultyTimer += delta;

    // Increase difficulty over time
    if (this.difficultyTimer >= 30) {
      this.difficultyTimer = 0;
      this.difficulty += 0.5;
    }

    // Update player
    this.player.update(delta, this.keys);
    this.clampToWorld(this.player);

    // Update camera
    this.updateCamera();

    // Update enemies
    this.updateEnemies(delta);

    // Update projectiles
    this.updateProjectiles(delta);

    // Update XP gems
    this.updateXPGems(delta);

    // Update area effects
    this.updateAreaEffects(delta);

    // Update weapons and fire
    this.updateWeapons(delta);

    // Spawn enemies
    this.spawnTimer += delta;
    if (this.spawnTimer >= this.getSpawnInterval()) {
      this.spawnEnemy();
      this.spawnTimer = 0;
    }

    // Update particles
    this.particles.update(delta);

    // Update HUD
    this.updateHUD();

    // Check game over
    if (this.player.health <= 0) {
      this.gameOver();
    }
  };

  updateCamera() {
    // Center camera on player
    this.gameContainer.x = CONFIG.GAME_WIDTH / 2 - this.player.x;
    this.gameContainer.y = CONFIG.GAME_HEIGHT / 2 - this.player.y;
  }

  clampToWorld(entity) {
    entity.x = Math.max(this.worldBounds.minX, Math.min(this.worldBounds.maxX, entity.x));
    entity.y = Math.max(this.worldBounds.minY, Math.min(this.worldBounds.maxY, entity.y));
  }

  updateEnemies(delta) {
    if (!this.player || !this.player.active) return;

    const playerX = this.player.x;
    const playerY = this.player.y;

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const enemy = this.enemies[i];

      if (!enemy || !enemy.active) {
        this.enemies.splice(i, 1);
        continue;
      }

      enemy.update(delta, playerX, playerY);

      // Check collision with player
      const dx = playerX - enemy.x;
      const dy = playerY - enemy.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 30) {
        if (this.player.takeDamage(enemy.damage)) {
          // Player died
        }
        this.particles.emit(playerX, playerY, {
          count: 10,
          color: 0xff0000,
          speed: 150,
          lifetime: 0.3,
        });
      }
    }
  }

  updateProjectiles(delta) {
    if (!this.player || !this.player.active) return;

    const playerX = this.player.x;
    const playerY = this.player.y;

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const proj = this.projectiles[i];

      if (!proj || !proj.active) {
        if (proj) proj.destroy();
        this.projectiles.splice(i, 1);
        continue;
      }

      proj.update(delta);

      // Check collision with enemies
      for (const enemy of this.enemies) {
        if (!enemy || !enemy.active || proj.hitEnemies.has(enemy)) continue;

        const dx = enemy.x - proj.x;
        const dy = enemy.y - proj.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 25) {
          proj.hitEnemies.add(enemy);

          // Save position before potentially destroying
          const enemyX = enemy.x;
          const enemyY = enemy.y;

          // Emit particles first
          this.particles.emit(enemyX, enemyY, {
            count: 5,
            color: 0xffffff,
            speed: 100,
            lifetime: 0.2,
          });

          if (enemy.takeDamage(proj.damage)) {
            this.killEnemy(enemy);
          }

          proj.piercing--;
          if (proj.piercing <= 0) {
            proj.active = false;
          }
          break;
        }
      }

      // Remove if out of bounds
      const screenDist = Math.sqrt(Math.pow(proj.x - playerX, 2) + Math.pow(proj.y - playerY, 2));
      if (screenDist > 800) {
        proj.active = false;
      }
    }
  }

  updateXPGems(delta) {
    if (!this.player || !this.player.active) return;

    const playerX = this.player.x;
    const playerY = this.player.y;

    for (let i = this.xpGems.length - 1; i >= 0; i--) {
      const gem = this.xpGems[i];

      if (!gem || !gem.active) {
        if (gem) gem.destroy();
        this.xpGems.splice(i, 1);
        continue;
      }

      gem.update(delta, playerX, playerY);

      // Check collection
      const dx = playerX - gem.x;
      const dy = playerY - gem.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < CONFIG.XP_COLLECT_DISTANCE) {
        const leveledUp = this.player.addXP(gem.value);
        gem.active = false;

        this.particles.emit(playerX, playerY, {
          count: 3,
          color: PALETTES.xp.small,
          speed: 50,
          lifetime: 0.3,
          size: 3,
        });

        if (leveledUp) {
          this.showLevelUp();
        }
      }
    }
  }

  updateAreaEffects(delta) {
    for (let i = this.areaEffects.length - 1; i >= 0; i--) {
      const effect = this.areaEffects[i];

      effect.lifetime -= delta;
      effect.damageTimer -= delta;

      if (effect.lifetime <= 0) {
        if (effect.parent) effect.parent.removeChild(effect);
        effect.destroy();
        this.areaEffects.splice(i, 1);
        continue;
      }

      // Apply damage to enemies in range
      if (effect.damageTimer <= 0) {
        effect.damageTimer = effect.damageInterval;

        const enemiesToKill = [];
        for (const enemy of this.enemies) {
          if (!enemy || !enemy.active) continue;

          const dx = enemy.x - effect.x;
          const dy = enemy.y - effect.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < effect.radius) {
            if (enemy.takeDamage(effect.damage)) {
              enemiesToKill.push(enemy);
            }
          }
        }
        // Kill enemies after iteration to avoid modifying array during loop
        for (const enemy of enemiesToKill) {
          this.killEnemy(enemy);
        }
      }

      // Fade out
      effect.alpha = effect.lifetime / effect.maxLifetime;
    }
  }

  updateWeapons(delta) {
    for (const weapon of this.player.weapons) {
      weapon.update(delta);

      if (weapon.canFire()) {
        this.fireWeapon(weapon);
      }
    }
  }

  fireWeapon(weapon) {
    const config = weapon.config;

    switch (weapon.type) {
      case 'magicWand':
      case 'fireball': {
        // Find nearest enemy
        let nearest = null;
        let nearestDist = Infinity;

        for (const enemy of this.enemies) {
          if (!enemy || !enemy.active) continue;

          const dx = enemy.x - this.player.x;
          const dy = enemy.y - this.player.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < nearestDist && dist < 500) {
            nearest = enemy;
            nearestDist = dist;
          }
        }

        if (nearest && nearest.active) {
          const dx = nearest.x - this.player.x;
          const dy = nearest.y - this.player.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const vx = (dx / dist) * config.projectileSpeed;
          const vy = (dy / dist) * config.projectileSpeed;

          const proj = new Projectile(
            this.player.x,
            this.player.y,
            this.textures[config.type],
            vx,
            vy,
            config.damage,
            weapon.type === 'fireball' ? 1 : 1
          );

          this.gameContainer.addChild(proj.sprite);
          this.projectiles.push(proj);
          weapon.fire();
        }
        break;
      }

      case 'holyWater': {
        // Create area effect near a random enemy
        const activeEnemies = this.enemies.filter((e) => e && e.active);
        if (activeEnemies.length > 0) {
          const targetEnemy = activeEnemies[Math.floor(Math.random() * activeEnemies.length)];

          const effect = new PIXI.Graphics();
          effect.circle(0, 0, config.areaRadius);
          effect.fill({ color: PALETTES.projectiles.holy, alpha: 0.3 });
          effect.x = targetEnemy.x;
          effect.y = targetEnemy.y;
          effect.lifetime = 2;
          effect.maxLifetime = 2;
          effect.damage = config.damage;
          effect.damageInterval = 0.5;
          effect.damageTimer = 0;
          effect.radius = config.areaRadius;

          this.gameContainer.addChild(effect);
          this.areaEffects.push(effect);
          weapon.fire();
        }
        break;
      }

      case 'lightning': {
        // Strike random nearby enemies
        const nearbyEnemies = this.enemies.filter((e) => {
          if (!e || !e.active) return false;
          const dx = e.x - this.player.x;
          const dy = e.y - this.player.y;
          return Math.sqrt(dx * dx + dy * dy) < config.range;
        });

        if (nearbyEnemies.length > 0) {
          const target = nearbyEnemies[Math.floor(Math.random() * nearbyEnemies.length)];
          if (!target || !target.active) break;

          // Save target position before any damage
          const targetX = target.x;
          const targetY = target.y;

          // Create lightning effect
          const lightning = new PIXI.Graphics();
          lightning.moveTo(this.player.x, this.player.y);

          // Zigzag to target
          const steps = 5;
          for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const x = this.player.x + (targetX - this.player.x) * t + (Math.random() - 0.5) * 30;
            const y = this.player.y + (targetY - this.player.y) * t + (Math.random() - 0.5) * 30;
            lightning.lineTo(x, y);
          }
          lightning.stroke({ width: 3, color: 0x00ffff });

          this.gameContainer.addChild(lightning);

          // Remove after short time
          setTimeout(() => {
            if (lightning.parent) lightning.parent.removeChild(lightning);
            lightning.destroy();
          }, 100);

          // Emit particles first
          this.particles.emit(targetX, targetY, {
            count: 8,
            color: 0x00ffff,
            speed: 150,
            lifetime: 0.3,
          });

          // Damage enemy
          if (target.takeDamage(config.damage)) {
            this.killEnemy(target);
          }

          weapon.fire();
        }
        break;
      }

      case 'garlic': {
        // Damage all nearby enemies
        const enemiesToKill = [];
        for (const enemy of this.enemies) {
          if (!enemy || !enemy.active) continue;

          const dx = enemy.x - this.player.x;
          const dy = enemy.y - this.player.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < config.areaRadius) {
            if (enemy.takeDamage(config.damage)) {
              enemiesToKill.push(enemy);
            }
          }
        }
        // Kill enemies after iteration
        for (const enemy of enemiesToKill) {
          this.killEnemy(enemy);
        }

        // Visual effect
        const aura = new PIXI.Graphics();
        aura.circle(0, 0, config.areaRadius);
        aura.stroke({ width: 2, color: 0x27ae60, alpha: 0.5 });
        aura.x = this.player.x;
        aura.y = this.player.y;
        this.gameContainer.addChild(aura);

        // Fade out and remove
        let alpha = 0.5;
        const fadeOut = () => {
          alpha -= 0.05;
          aura.alpha = alpha;
          if (alpha <= 0) {
            if (aura.parent) aura.parent.removeChild(aura);
            aura.destroy();
          } else {
            requestAnimationFrame(fadeOut);
          }
        };
        fadeOut();

        weapon.fire();
        break;
      }
    }
  }

  getSpawnInterval() {
    return Math.max(0.3, 2 - this.difficulty * 0.2);
  }

  spawnEnemy() {
    // Random position around player
    const angle = Math.random() * Math.PI * 2;
    const distance = CONFIG.SPAWN_DISTANCE + Math.random() * 100;
    const x = this.player.x + Math.cos(angle) * distance;
    const y = this.player.y + Math.sin(angle) * distance;

    // Choose enemy type based on difficulty
    let type, texture, health, damage, speed, xpValue;
    const roll = Math.random();

    if (this.difficulty >= 3 && roll < 0.1) {
      type = 'demon';
      texture = this.textures.demon;
      health = 80 * this.difficulty;
      damage = 25;
      speed = CONFIG.ENEMY_BASE_SPEED * 0.8;
      xpValue = 10;
    } else if (this.difficulty >= 2 && roll < 0.3) {
      type = 'ghost';
      texture = this.textures.ghost;
      health = 40 * this.difficulty;
      damage = 15;
      speed = CONFIG.ENEMY_BASE_SPEED * 1.2;
      xpValue = 5;
    } else if (roll < 0.5) {
      type = 'skeleton';
      texture = this.textures.skeleton;
      health = 30 * this.difficulty;
      damage = 10;
      speed = CONFIG.ENEMY_BASE_SPEED;
      xpValue = 3;
    } else if (roll < 0.7) {
      type = 'slime';
      texture = this.textures.slime;
      health = 20 * this.difficulty;
      damage = 8;
      speed = CONFIG.ENEMY_BASE_SPEED * 0.7;
      xpValue = 2;
    } else {
      type = 'bat';
      texture = this.textures.bat;
      health = 15 * this.difficulty;
      damage = 5;
      speed = CONFIG.ENEMY_BASE_SPEED * 1.5;
      xpValue = 1;
    }

    const enemy = new Enemy(x, y, texture, type, health, damage, speed, xpValue);
    this.gameContainer.addChild(enemy.sprite);
    this.enemies.push(enemy);
  }

  killEnemy(enemy) {
    if (!enemy || !enemy.active) return;

    this.killCount++;

    // Save position and type before destroying
    const enemyX = enemy.x;
    const enemyY = enemy.y;
    const enemyType = enemy.type;
    const xpValue = enemy.xpValue;

    // Mark as inactive immediately to prevent double-kill
    enemy.active = false;

    // Spawn XP
    let texture, value;
    if (xpValue >= 10) {
      texture = this.textures.xpLarge;
      value = xpValue;
    } else if (xpValue >= 5) {
      texture = this.textures.xpMedium;
      value = xpValue;
    } else {
      texture = this.textures.xpSmall;
      value = xpValue;
    }

    const gem = new XPGem(enemyX, enemyY, texture, value);
    this.gameContainer.addChild(gem.sprite);
    this.xpGems.push(gem);

    // Death particles
    this.particles.emit(enemyX, enemyY, {
      count: 12,
      color:
        enemyType === 'slime'
          ? 0x27ae60
          : enemyType === 'ghost'
          ? 0xecf0f1
          : enemyType === 'bat'
          ? 0x6c5ce7
          : enemyType === 'demon'
          ? 0xc0392b
          : 0xf5f5dc,
      speed: 120,
      lifetime: 0.4,
      gravity: 200,
    });

    enemy.destroy();
  }

  showLevelUp() {
    this.isPaused = true;
    this.player.levelUp();

    const screen = document.getElementById('level-up-screen');
    const optionsContainer = document.getElementById('upgrade-options');
    optionsContainer.innerHTML = '';

    // Get available upgrades
    const availableUpgrades = this.getAvailableUpgrades();
    const selected = [];

    // Pick 3 random upgrades
    while (selected.length < 3 && availableUpgrades.length > 0) {
      const index = Math.floor(Math.random() * availableUpgrades.length);
      selected.push(availableUpgrades.splice(index, 1)[0]);
    }

    // Create upgrade cards
    for (const upgradeKey of selected) {
      const upgrade = UPGRADES[upgradeKey];

      const card = document.createElement('div');
      card.className = 'upgrade-card';
      if (upgrade.type === 'newWeapon') {
        card.classList.add('legendary');
      }

      card.innerHTML = `
                <span class="upgrade-icon">${upgrade.icon}</span>
                <div class="upgrade-name">${upgrade.name}</div>
                <div class="upgrade-desc">${upgrade.description}</div>
            `;

      card.addEventListener('click', () => {
        this.applyUpgrade(upgradeKey);
        screen.classList.add('hidden');
        this.isPaused = false;
      });

      optionsContainer.appendChild(card);
    }

    screen.classList.remove('hidden');
  }

  getAvailableUpgrades() {
    const available = [];
    const playerWeapons = this.player.weapons.map((w) => w.type);

    // Add new weapons (if player doesn't have them)
    for (const key of Object.keys(UPGRADES)) {
      const upgrade = UPGRADES[key];

      if (upgrade.type === 'newWeapon' && !playerWeapons.includes(upgrade.weapon)) {
        available.push(key);
      } else if (upgrade.type !== 'newWeapon') {
        available.push(key);
      }
    }

    // Add weapon upgrades for existing weapons
    for (const weapon of this.player.weapons) {
      if (weapon.level < 5) {
        const upgradeKey = `upgrade_${weapon.type}`;
        UPGRADES[upgradeKey] = {
          name: `${weapon.config.name} +`,
          icon: WEAPONS[weapon.type].icon,
          description: `Upgrade ${weapon.config.name} to level ${weapon.level + 1}`,
          type: 'upgradeWeapon',
          weapon: weapon.type,
        };
        available.push(upgradeKey);
      }
    }

    return available;
  }

  applyUpgrade(upgradeKey) {
    const upgrade = UPGRADES[upgradeKey];

    switch (upgrade.type) {
      case 'newWeapon':
        this.player.weapons.push(new Weapon(upgrade.weapon));
        this.updateWeaponsDisplay();
        break;

      case 'upgradeWeapon':
        const weapon = this.player.weapons.find((w) => w.type === upgrade.weapon);
        if (weapon) weapon.upgrade();
        this.updateWeaponsDisplay();
        break;

      case 'stat':
        if (upgrade.multiplier) {
          this.player[upgrade.stat] *= upgrade.multiplier;
        } else {
          this.player[upgrade.stat] += upgrade.value;
          if (upgrade.stat === 'maxHealth') {
            this.player.health += upgrade.value;
          }
        }
        break;

      case 'heal':
        this.player.heal(upgrade.value);
        break;

      case 'collectXP':
        for (const gem of this.xpGems) {
          gem.collected = true;
        }
        break;
    }
  }

  updateWeaponsDisplay() {
    const container = document.getElementById('weapons-display');
    container.innerHTML = '';

    for (const weapon of this.player.weapons) {
      const slot = document.createElement('div');
      slot.className = 'weapon-slot active';
      slot.innerHTML = `
                ${weapon.config.icon}
                <span class="weapon-level">${weapon.level}</span>
            `;
      container.appendChild(slot);
    }
  }

  updateHUD() {
    // Health
    const healthPercent = (this.player.health / this.player.maxHealth) * 100;
    document.getElementById('health-bar').style.width = healthPercent + '%';
    document.getElementById('health-text').textContent = `${Math.ceil(this.player.health)}/${this.player.maxHealth}`;

    // XP
    const xpPercent = (this.player.xp / this.player.xpToLevel) * 100;
    document.getElementById('xp-bar').style.width = xpPercent + '%';
    document.getElementById('level-text').textContent = `LV ${this.player.level}`;

    // Timer
    const minutes = Math.floor(this.gameTime / 60);
    const seconds = Math.floor(this.gameTime % 60);
    document.getElementById('timer').textContent = `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;

    // Kills
    document.getElementById('kills').textContent = this.killCount;
  }

  gameOver() {
    this.isRunning = false;
    this.app.ticker.remove(this.gameLoop, this);

    // Update game over screen
    const minutes = Math.floor(this.gameTime / 60);
    const seconds = Math.floor(this.gameTime % 60);
    document.getElementById('final-time').textContent = `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
    document.getElementById('final-kills').textContent = this.killCount;
    document.getElementById('final-level').textContent = this.player.level;

    document.getElementById('game-over-screen').classList.remove('hidden');
  }
}

// ============================================================================
// INITIALIZE GAME
// ============================================================================
const game = new Game();
game.init().then(() => {
  console.log('Pixel Survivors loaded!');
});
