(() => {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const hud = document.getElementById("hud");
  const frame = document.querySelector(".frame");
  if (hud) hud.style.display = "none";

  const VIEW = { w: 960, h: 540 };
  const GRAVITY = 1800;
  const MOVE_SPEED = 360;
  const JUMP_VELOCITY = -720;
  const MAX_HIGH_SCORES = 5;

  const LEVELS = [
    {
      name: "Sunrise Yard",
      backdrops: {
        top: "#9ad6ff",
        mid: "#fef1c6",
        bottom: "#f6b3b8",
        cloud: "rgba(255,255,255,0.72)",
        rail: "rgba(42,67,91,0.35)",
      },
      platforms: [
        { x: 0, y: 480, w: 960, h: 60 },
        { x: 120, y: 360, w: 200, h: 20 },
        { x: 420, y: 300, w: 200, h: 20 },
        { x: 680, y: 380, w: 200, h: 20 },
        { x: 360, y: 200, w: 160, h: 18 },
      ],
      enemies: [
        { x: 210, y: 330, w: 40, h: 30, dir: 1, speed: 90, health: 2, maxHealth: 2 },
        { x: 520, y: 270, w: 44, h: 30, dir: -1, speed: 100, health: 2, maxHealth: 2 },
        { x: 740, y: 350, w: 42, h: 30, dir: 1, speed: 108, health: 3, maxHealth: 3 },
      ],
      collectibles: [
        { x: 170, y: 320, r: 10, collected: false },
        { x: 490, y: 260, r: 10, collected: false },
        { x: 740, y: 320, r: 10, collected: false },
        { x: 380, y: 160, r: 10, collected: false },
        { x: 880, y: 440, r: 10, collected: false },
      ],
    },
    {
      name: "Aurora Loop",
      backdrops: {
        top: "#7dc6d8",
        mid: "#d5f4d1",
        bottom: "#b9c9ff",
        cloud: "rgba(230,255,245,0.64)",
        rail: "rgba(39,64,84,0.42)",
      },
      platforms: [
        { x: 0, y: 484, w: 960, h: 56 },
        { x: 80, y: 392, w: 170, h: 18 },
        { x: 280, y: 328, w: 190, h: 18 },
        { x: 510, y: 278, w: 180, h: 18 },
        { x: 734, y: 340, w: 150, h: 18 },
        { x: 390, y: 210, w: 140, h: 16 },
      ],
      enemies: [
        { x: 120, y: 362, w: 40, h: 30, dir: 1, speed: 128, health: 2, maxHealth: 2 },
        { x: 316, y: 298, w: 42, h: 30, dir: -1, speed: 140, health: 2, maxHealth: 2 },
        { x: 540, y: 248, w: 44, h: 30, dir: 1, speed: 152, health: 3, maxHealth: 3 },
        { x: 754, y: 310, w: 42, h: 30, dir: -1, speed: 164, health: 3, maxHealth: 3 },
      ],
      collectibles: [
        { x: 100, y: 354, r: 10, collected: false },
        { x: 360, y: 292, r: 10, collected: false },
        { x: 620, y: 242, r: 10, collected: false },
        { x: 780, y: 306, r: 10, collected: false },
        { x: 435, y: 176, r: 10, collected: false },
        { x: 910, y: 446, r: 10, collected: false },
      ],
    },
    {
      name: "Neon Storm",
      backdrops: {
        top: "#3a4b7c",
        mid: "#425088",
        bottom: "#6c5177",
        cloud: "rgba(162,188,255,0.24)",
        rail: "rgba(22,25,53,0.58)",
      },
      platforms: [
        { x: 0, y: 486, w: 960, h: 54 },
        { x: 72, y: 412, w: 140, h: 16 },
        { x: 254, y: 352, w: 150, h: 16 },
        { x: 446, y: 300, w: 150, h: 16 },
        { x: 648, y: 350, w: 132, h: 16 },
        { x: 816, y: 284, w: 120, h: 16 },
        { x: 332, y: 232, w: 112, h: 16 },
      ],
      enemies: [
        { x: 90, y: 382, w: 42, h: 30, dir: 1, speed: 180, health: 3, maxHealth: 3 },
        { x: 272, y: 322, w: 42, h: 30, dir: -1, speed: 190, health: 3, maxHealth: 3 },
        { x: 464, y: 270, w: 44, h: 30, dir: 1, speed: 200, health: 3, maxHealth: 3 },
        { x: 670, y: 320, w: 42, h: 30, dir: -1, speed: 210, health: 4, maxHealth: 4 },
        { x: 838, y: 254, w: 40, h: 30, dir: 1, speed: 218, health: 4, maxHealth: 4 },
      ],
      collectibles: [
        { x: 96, y: 380, r: 10, collected: false },
        { x: 298, y: 320, r: 10, collected: false },
        { x: 500, y: 268, r: 10, collected: false },
        { x: 692, y: 318, r: 10, collected: false },
        { x: 854, y: 252, r: 10, collected: false },
        { x: 362, y: 202, r: 10, collected: false },
        { x: 926, y: 444, r: 10, collected: false },
      ],
    },
    {
      name: "Cinder Span",
      backdrops: {
        top: "#5e6b73",
        mid: "#8b8a78",
        bottom: "#d49a6f",
        cloud: "rgba(240,232,208,0.34)",
        rail: "rgba(36,30,22,0.56)",
      },
      platforms: [
        { x: 0, y: 488, w: 960, h: 52 },
        { x: 84, y: 414, w: 116, h: 16 },
        { x: 246, y: 360, w: 132, h: 16 },
        { x: 418, y: 312, w: 132, h: 16 },
        { x: 584, y: 362, w: 126, h: 16 },
        { x: 746, y: 314, w: 132, h: 16 },
        { x: 338, y: 238, w: 108, h: 14 },
        { x: 662, y: 226, w: 108, h: 14 },
      ],
      enemies: [
        { x: 118, y: 384, w: 40, h: 30, dir: 1, speed: 220, health: 3, maxHealth: 3 },
        { x: 266, y: 330, w: 42, h: 30, dir: -1, speed: 230, health: 4, maxHealth: 4 },
        { x: 436, y: 282, w: 44, h: 30, dir: 1, speed: 238, health: 4, maxHealth: 4 },
        { x: 604, y: 332, w: 40, h: 30, dir: -1, speed: 248, health: 4, maxHealth: 4 },
        { x: 766, y: 284, w: 42, h: 30, dir: 1, speed: 258, health: 5, maxHealth: 5 },
        { x: 678, y: 196, w: 36, h: 30, dir: -1, speed: 236, health: 4, maxHealth: 4 },
      ],
      collectibles: [
        { x: 98, y: 382, r: 10, collected: false },
        { x: 286, y: 330, r: 10, collected: false },
        { x: 462, y: 282, r: 10, collected: false },
        { x: 620, y: 332, r: 10, collected: false },
        { x: 790, y: 284, r: 10, collected: false },
        { x: 362, y: 210, r: 10, collected: false },
        { x: 696, y: 196, r: 10, collected: false },
        { x: 920, y: 446, r: 10, collected: false },
      ],
    },
    {
      name: "Void Apex",
      backdrops: {
        top: "#1f2441",
        mid: "#2f2a4c",
        bottom: "#5f3a52",
        cloud: "rgba(158,171,255,0.2)",
        rail: "rgba(250,196,148,0.28)",
      },
      platforms: [
        { x: 0, y: 490, w: 960, h: 50 },
        { x: 70, y: 418, w: 106, h: 14 },
        { x: 214, y: 368, w: 112, h: 14 },
        { x: 360, y: 324, w: 112, h: 14 },
        { x: 506, y: 282, w: 106, h: 14 },
        { x: 646, y: 334, w: 104, h: 14 },
        { x: 790, y: 286, w: 108, h: 14 },
        { x: 288, y: 244, w: 96, h: 12 },
        { x: 470, y: 210, w: 92, h: 12 },
        { x: 650, y: 190, w: 90, h: 12 },
      ],
      enemies: [
        { x: 86, y: 388, w: 38, h: 30, dir: 1, speed: 252, health: 4, maxHealth: 4 },
        { x: 226, y: 338, w: 40, h: 30, dir: -1, speed: 262, health: 4, maxHealth: 4 },
        { x: 372, y: 294, w: 42, h: 30, dir: 1, speed: 272, health: 5, maxHealth: 5 },
        { x: 516, y: 252, w: 40, h: 30, dir: -1, speed: 282, health: 5, maxHealth: 5 },
        { x: 656, y: 304, w: 40, h: 30, dir: 1, speed: 292, health: 5, maxHealth: 5 },
        { x: 804, y: 256, w: 40, h: 30, dir: -1, speed: 302, health: 6, maxHealth: 6 },
        { x: 668, y: 160, w: 36, h: 30, dir: 1, speed: 290, health: 5, maxHealth: 5 },
      ],
      collectibles: [
        { x: 90, y: 386, r: 10, collected: false },
        { x: 250, y: 338, r: 10, collected: false },
        { x: 390, y: 294, r: 10, collected: false },
        { x: 536, y: 252, r: 10, collected: false },
        { x: 674, y: 304, r: 10, collected: false },
        { x: 824, y: 256, r: 10, collected: false },
        { x: 308, y: 216, r: 10, collected: false },
        { x: 492, y: 182, r: 10, collected: false },
        { x: 676, y: 160, r: 10, collected: false },
      ],
    },
  ];

  const cloneItems = (items) => items.map((item) => ({ ...item }));
  const loadHighScores = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem("skyrail_high_scores") || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((v) => Number.isFinite(v)).map((v) => Math.max(0, Math.floor(v))).slice(0, MAX_HIGH_SCORES);
    } catch {
      return [];
    }
  };
  const saveHighScores = (scores) => {
    try {
      localStorage.setItem("skyrail_high_scores", JSON.stringify(scores.slice(0, MAX_HIGH_SCORES)));
    } catch {
      // Ignore storage failures (private mode, quota, etc.).
    }
  };

  const keys = new Set();
  let externalAdvance = false;

  const state = {
    mode: "menu",
    time: 0,
    score: 0,
    levelIndex: 0,
    message: "",
    highScores: loadHighScores(),
    scoreRecorded: false,
    player: {
      x: 140,
      y: 420,
      vx: 0,
      vy: 0,
      r: 18,
      health: 3,
      onGround: false,
      facing: 1,
      invuln: 0,
      hurtFlash: 0,
      cooldown: 0,
    },
    platforms: [],
    enemies: [],
    collectibles: [],
    bullets: [],
  };

  const applyLevel = (index) => {
    const level = LEVELS[index];
    state.levelIndex = index;
    state.platforms = cloneItems(level.platforms);
    state.enemies = level.enemies.map((enemy) => ({
      ...enemy,
      maxHealth: enemy.maxHealth ?? enemy.health,
    }));
    state.collectibles = cloneItems(level.collectibles);
    state.bullets = [];
  };

  const positionPlayerSafely = () => {
    const player = state.player;
    const floor = state.platforms
      .filter((p) => p.w > 120)
      .reduce((best, p) => (best === null || p.y > best.y ? p : best), null);
    if (!floor) return;

    const safeRadius = 210;
    const margin = player.r + 12;
    const candidates = [96, 140, 188, 236, 284, 332];
    let spawnX = candidates[0];
    for (const x of candidates) {
      const validX = clamp(x, margin, VIEW.w - margin);
      const tooClose = state.enemies.some((enemy) => {
        const ex = enemy.x + enemy.w / 2;
        const ey = enemy.y + enemy.h / 2;
        const dx = validX - ex;
        const dy = floor.y - player.r - ey;
        return dx * dx + dy * dy < safeRadius * safeRadius;
      });
      if (!tooClose) {
        spawnX = validX;
        break;
      }
    }

    player.x = spawnX;
    player.y = floor.y - player.r;
    player.vx = 0;
    player.vy = 0;
    player.onGround = true;
    player.cooldown = 0;
    player.invuln = 1.2;
    player.hurtFlash = 0;
    player.facing = 1;
  };

  const recordHighScore = () => {
    if (state.scoreRecorded) return;
    state.scoreRecorded = true;
    const next = [...state.highScores, state.score].sort((a, b) => b - a).slice(0, MAX_HIGH_SCORES);
    state.highScores = next;
    saveHighScores(next);
  };

  const resetWorld = () => {
    state.time = 0;
    state.score = 0;
    state.message = "";
    state.scoreRecorded = false;
    state.player = {
      x: 140,
      y: 420,
      vx: 0,
      vy: 0,
      r: 18,
      health: 3,
      onGround: false,
      facing: 1,
      invuln: 0,
      hurtFlash: 0,
      cooldown: 0,
    };
    applyLevel(0);
    positionPlayerSafely();
  };

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  const circleRectCollision = (cx, cy, cr, rect) => {
    const closestX = clamp(cx, rect.x, rect.x + rect.w);
    const closestY = clamp(cy, rect.y, rect.y + rect.h);
    const dx = cx - closestX;
    const dy = cy - closestY;
    return dx * dx + dy * dy < cr * cr;
  };

  const startGame = () => {
    resetWorld();
    state.mode = "playing";
  };

  const togglePause = () => {
    if (state.mode === "playing") {
      state.mode = "paused";
    } else if (state.mode === "paused") {
      state.mode = "playing";
    }
  };

  const restart = () => {
    resetWorld();
    state.mode = "menu";
  };

  const nextLevel = () => {
    state.score += 100;
    const nextIndex = state.levelIndex + 1;
    if (nextIndex >= LEVELS.length) {
      state.mode = "victory";
      state.message = "Railline cleared";
      recordHighScore();
      return;
    }
    applyLevel(nextIndex);
    positionPlayerSafely();
  };

  const updatePlayer = (dt) => {
    const player = state.player;
    let move = 0;
    if (keys.has("ArrowLeft")) move -= 1;
    if (keys.has("ArrowRight")) move += 1;

    player.vx = move * MOVE_SPEED;
    if (move !== 0) player.facing = move;

    if ((keys.has("ArrowUp") || keys.has(" ")) && player.onGround) {
      player.vy = JUMP_VELOCITY;
      player.onGround = false;
    }

    if (player.cooldown > 0) player.cooldown = Math.max(0, player.cooldown - dt);
    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
    if (player.hurtFlash > 0) player.hurtFlash = Math.max(0, player.hurtFlash - dt);

    if ((keys.has("b") || keys.has("B")) && player.cooldown === 0) {
      const bulletSpeed = 620;
      state.bullets.push({
        x: player.x + player.facing * (player.r + 6),
        y: player.y - 6,
        vx: player.facing * bulletSpeed,
        vy: -40,
        r: 4,
      });
      player.cooldown = 0.25;
    }

    player.vy += GRAVITY * dt;
    player.x += player.vx * dt;
    player.y += player.vy * dt;

    player.x = clamp(player.x, player.r, VIEW.w - player.r);

    player.onGround = false;
    for (const platform of state.platforms) {
      if (circleRectCollision(player.x, player.y, player.r, platform)) {
        const prevY = player.y - player.vy * dt;
        if (prevY + player.r <= platform.y + 8 && player.vy >= 0) {
          player.y = platform.y - player.r;
          player.vy = 0;
          player.onGround = true;
        }
      }
    }

    if (player.y > VIEW.h + 80) {
      player.health = 0;
    }
  };

  const updateEnemies = (dt) => {
    for (const enemy of state.enemies) {
      enemy.x += enemy.dir * enemy.speed * dt;
      const leftBound = enemy.x - 40;
      const rightBound = enemy.x + enemy.w + 40;
      if (leftBound < 0 || rightBound > VIEW.w) enemy.dir *= -1;

      const platform = state.platforms.find((p) => enemy.y + enemy.h <= p.y + 2 && enemy.x + enemy.w > p.x && enemy.x < p.x + p.w);
      if (!platform) {
        enemy.dir *= -1;
      }
    }
  };

  const updateBullets = (dt) => {
    state.bullets.forEach((bullet) => {
      bullet.x += bullet.vx * dt;
      bullet.y += bullet.vy * dt;
    });
    state.bullets = state.bullets.filter((b) => b.x > -20 && b.x < VIEW.w + 20 && b.y > -20 && b.y < VIEW.h + 20);
  };

  const handleCollisions = () => {
    const player = state.player;

    for (const collectible of state.collectibles) {
      if (!collectible.collected) {
        const dx = player.x - collectible.x;
        const dy = player.y - collectible.y;
        if (dx * dx + dy * dy < (player.r + collectible.r) ** 2) {
          collectible.collected = true;
          state.score += 10;
        }
      }
    }

    for (const enemy of state.enemies) {
      for (const bullet of state.bullets) {
        if (bullet.x > enemy.x && bullet.x < enemy.x + enemy.w && bullet.y > enemy.y && bullet.y < enemy.y + enemy.h) {
          enemy.health -= 1;
          bullet.x = -9999;
        }
      }
    }

    state.enemies = state.enemies.filter((enemy) => {
      if (enemy.health <= 0) {
        state.score += 50;
        return false;
      }
      return true;
    });
    state.bullets = state.bullets.filter((b) => b.x > -1000);

    for (const enemy of state.enemies) {
      if (circleRectCollision(player.x, player.y, player.r, enemy)) {
        if (player.invuln === 0) {
          player.health -= 1;
          player.invuln = 1.0;
          player.hurtFlash = 0.3;
          player.vy = -360;
          player.vx = -player.facing * 220;
        }
      }
    }

    if (state.player.health <= 0) {
      state.mode = "gameover";
      state.message = "Skyrail lost";
      recordHighScore();
    }

    const remaining = state.collectibles.filter((c) => !c.collected).length;
    if (remaining === 0 && state.mode === "playing") {
      nextLevel();
    }
  };

  const update = (dt) => {
    if (state.mode !== "playing") return;
    state.time += dt;
    updatePlayer(dt);
    updateEnemies(dt);
    updateBullets(dt);
    handleCollisions();
  };

  const drawBackground = () => {
    const theme = LEVELS[state.levelIndex].backdrops;
    const grad = ctx.createLinearGradient(0, 0, 0, VIEW.h);
    grad.addColorStop(0, "#5c1ea8");
    grad.addColorStop(0.35, "#9334bb");
    grad.addColorStop(0.68, "#e24ca0");
    grad.addColorStop(1, "#ff8e76");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIEW.w, VIEW.h);

    ctx.fillStyle = "rgba(255, 170, 191, 0.9)";
    ctx.beginPath();
    ctx.arc(180, 126, 56, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(193, 132, 244, 0.55)";
    ctx.beginPath();
    ctx.moveTo(40, 400);
    ctx.lineTo(120, 330);
    ctx.lineTo(194, 355);
    ctx.lineTo(286, 274);
    ctx.lineTo(354, 408);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(250, 410);
    ctx.lineTo(356, 310);
    ctx.lineTo(454, 350);
    ctx.lineTo(560, 276);
    ctx.lineTo(644, 412);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(120, 86, 186, 0.58)";
    ctx.beginPath();
    ctx.moveTo(0, 440);
    ctx.lineTo(120, 358);
    ctx.lineTo(216, 394);
    ctx.lineTo(338, 304);
    ctx.lineTo(450, 418);
    ctx.lineTo(0, 510);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(332, 436);
    ctx.lineTo(456, 336);
    ctx.lineTo(560, 372);
    ctx.lineTo(706, 292);
    ctx.lineTo(852, 430);
    ctx.lineTo(540, 510);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = theme.cloud;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.ellipse(138 + i * 176, 84 + (i % 2) * 22, 50, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const vignette = ctx.createRadialGradient(VIEW.w * 0.5, VIEW.h * 0.45, 90, VIEW.w * 0.5, VIEW.h * 0.45, VIEW.h * 0.86);
    vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
    vignette.addColorStop(1, "rgba(8, 3, 28, 0.36)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, VIEW.w, VIEW.h);

    ctx.strokeStyle = theme.rail;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 458);
    ctx.lineTo(960, 422);
    ctx.stroke();
  };

  const renderPlayer = () => {
    const player = state.player;
    const faceDir = player.facing >= 0 ? 1 : -1;
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.fillStyle = player.hurtFlash > 0 ? "#ff8f8f" : "#f2f5ff";
    ctx.fillRect(-9, -22, 18, 18);
    ctx.fillStyle = "#31395f";
    ctx.fillRect(-8, -4, 16, 18);
    ctx.fillStyle = "#89b8ff";
    ctx.fillRect(-10, -8, 20, 5);
    ctx.fillStyle = "#1f253f";
    ctx.fillRect(-3 + faceDir * 2, -16, 2, 2);
    ctx.fillStyle = "#87ffd0";
    ctx.fillRect(-5 + faceDir * 2, 2, 10, 4);
    ctx.fillStyle = "#1f253f";
    ctx.fillRect(-8, 14, 6, 5);
    ctx.fillRect(2, 14, 6, 5);
    ctx.restore();
  };

  const renderPlatforms = () => {
    for (const platform of state.platforms) {
      const rockGrad = ctx.createLinearGradient(platform.x, platform.y, platform.x, platform.y + platform.h);
      rockGrad.addColorStop(0, "#5d2a79");
      rockGrad.addColorStop(1, "#2d194f");
      ctx.fillStyle = rockGrad;
      ctx.fillRect(platform.x, platform.y, platform.w, platform.h);
      ctx.strokeStyle = "rgba(22, 10, 42, 0.75)";
      ctx.lineWidth = 2;
      ctx.strokeRect(platform.x + 1, platform.y + 1, platform.w - 2, platform.h - 2);

      ctx.fillStyle = "#74f16b";
      ctx.fillRect(platform.x, platform.y - 3, platform.w, 5);
      ctx.fillStyle = "#aaff91";
      for (let x = platform.x + 2; x < platform.x + platform.w; x += 10) {
        const h = 2 + ((x + platform.y) % 3);
        ctx.fillRect(x, platform.y - 3 - h, 2, h + 2);
      }
    }
  };

  const renderEnemies = () => {
    for (const enemy of state.enemies) {
      const enemyGrad = ctx.createLinearGradient(enemy.x, enemy.y, enemy.x, enemy.y + enemy.h);
      enemyGrad.addColorStop(0, "#9cf7a8");
      enemyGrad.addColorStop(1, "#3f9a72");
      ctx.fillStyle = enemyGrad;
      ctx.fillRect(enemy.x, enemy.y + 4, enemy.w, enemy.h - 4);
      ctx.fillStyle = "#edf7ff";
      ctx.fillRect(enemy.x + 6, enemy.y + 8, enemy.w - 12, 10);
      ctx.fillStyle = "#1f233a";
      ctx.fillRect(enemy.x + 10, enemy.y + 11, 3, 3);
      ctx.fillRect(enemy.x + enemy.w - 13, enemy.y + 11, 3, 3);
      ctx.fillStyle = "#74f16b";
      ctx.fillRect(enemy.x + 8, enemy.y + 2, enemy.w - 16, 4);

      const barW = enemy.w;
      const barX = enemy.x;
      const barY = enemy.y - 14;
      ctx.fillStyle = "rgba(22, 28, 40, 0.65)";
      ctx.fillRect(barX, barY, barW, 5);
      const hpRatio = Math.max(0, enemy.health) / Math.max(1, enemy.maxHealth || enemy.health);
      ctx.fillStyle = hpRatio > 0.5 ? "#8ff36a" : hpRatio > 0.25 ? "#ffdc64" : "#ff7575";
      ctx.fillRect(barX, barY, barW * hpRatio, 5);
    }
  };

  const renderCollectibles = () => {
    for (const collectible of state.collectibles) {
      if (collectible.collected) continue;
      ctx.save();
      ctx.translate(collectible.x, collectible.y);
      const orbGrad = ctx.createRadialGradient(-2, -2, 1, 0, 0, collectible.r + 2);
      orbGrad.addColorStop(0, "#bdf9ff");
      orbGrad.addColorStop(1, "#4de5ff");
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(0, 0, collectible.r - 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.beginPath();
      ctx.arc(-2, -3, collectible.r * 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  };

  const renderBullets = () => {
    ctx.fillStyle = "#a5fbff";
    for (const bullet of state.bullets) {
      ctx.beginPath();
      ctx.arc(bullet.x, bullet.y, bullet.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const renderOverlay = () => {
    ctx.fillStyle = "rgba(11,16,24,0.6)";
    ctx.fillRect(0, 0, VIEW.w, VIEW.h);
    ctx.fillStyle = "#fdf6e2";
    ctx.textAlign = "center";
    ctx.font = "700 44px Space Grotesk, sans-serif";
    ctx.fillText("Skyrail Spark", VIEW.w / 2, 160);
    ctx.font = "500 20px Space Grotesk, sans-serif";
    if (state.mode === "menu") {
      ctx.fillText("Collect every spark through five hardening rail zones.", VIEW.w / 2, 210);
      ctx.font = "500 18px Space Grotesk, sans-serif";
      ctx.fillText("Move: Arrow Keys  |  Jump: Up / Space", VIEW.w / 2, 260);
      ctx.fillText("Spark shot: B  |  Pause: A / P  |  Fullscreen: F", VIEW.w / 2, 288);
      ctx.fillText("Press Enter or click to start", VIEW.w / 2, 330);
    } else if (state.mode === "paused") {
      ctx.fillText("Paused", VIEW.w / 2, 240);
      ctx.font = "500 18px Space Grotesk, sans-serif";
      ctx.fillText("Press P to resume", VIEW.w / 2, 280);
    } else if (state.mode === "gameover") {
      ctx.fillText("Skyrail lost", VIEW.w / 2, 230);
      ctx.font = "500 18px Space Grotesk, sans-serif";
      ctx.fillText("Press R to reset", VIEW.w / 2, 270);
      ctx.fillText(`High scores: ${state.highScores.join("  ") || "none yet"}`, VIEW.w / 2, 310);
    } else if (state.mode === "victory") {
      ctx.fillText("Railline cleared", VIEW.w / 2, 230);
      ctx.font = "500 18px Space Grotesk, sans-serif";
      ctx.fillText("Press R to replay", VIEW.w / 2, 270);
      ctx.fillText(`High scores: ${state.highScores.join("  ") || "none yet"}`, VIEW.w / 2, 310);
    }
  };

  const drawRoundedRect = (x, y, w, h, r) => {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  };

  const drawHudChip = (x, y, label, value) => {
    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    const labelText = String(label).toUpperCase();
    const valueText = String(value);
    ctx.font = "700 12px Space Grotesk, sans-serif";
    const labelW = ctx.measureText(labelText).width;
    ctx.font = "700 18px Space Grotesk, sans-serif";
    const valueW = ctx.measureText(valueText).width;
    const chipW = Math.ceil(28 + labelW + 10 + valueW);
    const chipH = 38;

    drawRoundedRect(x, y, chipW, chipH, 18);
    const chipGrad = ctx.createLinearGradient(x, y, x + chipW, y);
    chipGrad.addColorStop(0, "rgba(18, 20, 56, 0.95)");
    chipGrad.addColorStop(1, "rgba(44, 28, 84, 0.95)");
    ctx.fillStyle = chipGrad;
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 157, 213, 0.38)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.font = "700 12px Space Grotesk, sans-serif";
    ctx.fillStyle = "#b4b8e8";
    ctx.fillText(labelText, x + 12, y + 15);
    ctx.font = "700 18px Space Grotesk, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(valueText, x + 12 + labelW + 10, y + 28);
    ctx.restore();
    return chipW + 8;
  };

  const renderHud = () => {
    const remaining = state.collectibles.filter((c) => !c.collected).length;
    const levelText = `${state.levelIndex + 1}/${LEVELS.length}`;
    let x = 14;
    const y = 10;
    x += drawHudChip(x, y, "Lvl", levelText);
    x += drawHudChip(x, y, "Score", state.score);
    x += drawHudChip(x, y, "Health", state.player.health);
    drawHudChip(x, y, "Sparks", remaining);
  };

  const render = () => {
    ctx.clearRect(0, 0, VIEW.w, VIEW.h);
    drawBackground();
    renderPlatforms();
    renderCollectibles();
    renderEnemies();
    renderBullets();
    renderPlayer();
    renderHud();

    if (state.mode !== "playing") {
      renderOverlay();
    }

  };

  const resizeCanvas = () => {
    const scale = Math.min(window.innerWidth / VIEW.w, window.innerHeight / VIEW.h) * 0.9;
    const width = Math.floor(VIEW.w * scale);
    const height = Math.floor(VIEW.h * scale);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      frame.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  window.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    if (event.key === "f") toggleFullscreen();
    if (event.key === "Escape" && document.fullscreenElement) document.exitFullscreen?.();

    if (event.key === "Enter" && state.mode === "menu") {
      startGame();
    }
    if (event.key === "a" || event.key === "p") togglePause();
    if ((event.key === "r" || event.key === "R") && (state.mode === "gameover" || state.mode === "victory")) {
      restart();
    }

    keys.add(event.key);
  });

  window.addEventListener("keyup", (event) => {
    keys.delete(event.key);
  });

  canvas.addEventListener("pointerdown", () => {
    if (state.mode === "menu") startGame();
  });

  document.addEventListener("fullscreenchange", resizeCanvas);
  window.addEventListener("resize", resizeCanvas);

  window.render_game_to_text = () => {
    const payload = {
      coordinateSystem: "origin top-left, +x right, +y down, units in pixels",
      mode: state.mode,
      score: state.score,
      level: {
        index: state.levelIndex,
        name: LEVELS[state.levelIndex].name,
        total: LEVELS.length,
      },
      highScores: state.highScores,
      player: {
        x: Math.round(state.player.x),
        y: Math.round(state.player.y),
        vx: Math.round(state.player.vx),
        vy: Math.round(state.player.vy),
        r: state.player.r,
        health: state.player.health,
        onGround: state.player.onGround,
        facing: state.player.facing,
        cooldown: Number(state.player.cooldown.toFixed(2)),
      },
      enemies: state.enemies.map((enemy) => ({
        x: Math.round(enemy.x),
        y: Math.round(enemy.y),
        w: enemy.w,
        h: enemy.h,
        health: enemy.health,
        maxHealth: enemy.maxHealth,
      })),
      collectibles: state.collectibles.map((c) => ({
        x: c.x,
        y: c.y,
        r: c.r,
        collected: c.collected,
      })),
      bullets: state.bullets.map((b) => ({
        x: Math.round(b.x),
        y: Math.round(b.y),
        vx: Math.round(b.vx),
        vy: Math.round(b.vy),
      })),
      platforms: state.platforms.map((p) => ({
        x: p.x,
        y: p.y,
        w: p.w,
        h: p.h,
      })),
    };
    return JSON.stringify(payload);
  };

  window.advanceTime = (ms) => {
    externalAdvance = true;
    const step = 1 / 60;
    const steps = Math.max(1, Math.round(ms / (1000 / 60)));
    for (let i = 0; i < steps; i += 1) update(step);
    render();
  };

  let lastTs = 0;
  const loop = (ts) => {
    if (!externalAdvance) {
      const dt = Math.min(0.033, (ts - lastTs) / 1000 || 0.016);
      update(dt);
      render();
    }
    lastTs = ts;
    requestAnimationFrame(loop);
  };

  resetWorld();
  resizeCanvas();
  render();
  requestAnimationFrame(loop);
})();
