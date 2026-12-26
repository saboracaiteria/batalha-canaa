import * as THREE from 'three';

const GameState = {
  START: 0,
  PLAYING: 1,
  PAUSED: 2,
  GAMEOVER: 3
} as const;
type GameState = typeof GameState[keyof typeof GameState];

export interface HUDPosition {
  x: number;
  y: number;
}

export interface GameSettings {
  sens: number;
  volume: number;
  fov: number;
  btnScale: number;
  botCount: number;
  difficulty: 'easy' | 'normal' | 'hard';
  graphicsQuality: 'low' | 'medium' | 'high' | 'ultra';
  hudPositions?: {
    joystick: HUDPosition;
    sprint: HUDPosition;
    fire: HUDPosition;
    ads: HUDPosition;
    jump: HUDPosition;
    grenade: HUDPosition;
    reload: HUDPosition;
    radar: HUDPosition;
  };
}

const WeaponType = {
  RIFLE: 'rifle',
  SHOTGUN: 'shotgun',
  SNIPER: 'sniper',
  PISTOL: 'pistol',
  SMG: 'smg'
} as const;
type WeaponType = typeof WeaponType[keyof typeof WeaponType];

export interface Weapon {
  type: WeaponType;
  name: string;
  damage: number;
  fireRate: number; // RPM
  reloadTime: number;
  magazineSize: number;
  currentAmmo: number;
  reserveAmmo: number;
  accuracy: number; // 0-1
  range: number;
  headshotMultiplier: number;
  recoil: number;
}

const GrenadeType = {
  EXPLOSIVE: 'explosive',
  SMOKE: 'smoke',
  FLASH: 'flash'
} as const;
type GrenadeType = typeof GrenadeType[keyof typeof GrenadeType];

export interface Grenade {
  type: GrenadeType;
  damage: number;
  radius: number;
  count: number;
}

const ArmorLevel = {
  NONE: 0,
  LEVEL1: 1,
  LEVEL2: 2,
  LEVEL3: 3
} as const;
type ArmorLevel = typeof ArmorLevel[keyof typeof ArmorLevel];

export interface Armor {
  level: ArmorLevel;
  durability: number;
  maxDurability: number;
}

const PowerUpType = {
  ADRENALINE: 'adrenaline',
  MEDKIT: 'medkit',
  ARMOR_REPAIR: 'armor_repair',
  AMMO: 'ammo'
} as const;
type PowerUpType = typeof PowerUpType[keyof typeof PowerUpType];

export interface PowerUp {
  type: PowerUpType;
  duration?: number;
  effect: number;
}

export interface PlayerStats {
  health: number;
  armor: Armor;
  kills: number;
  alive: number;
  zoneTimer: number;
  isGasActive: boolean;
  currentWeapon: number; // index in weapons array
  weapons: Weapon[];
  grenades: Map<GrenadeType, Grenade>;
  activePowerUps: PowerUp[];
  isInvulnerable?: boolean;
}

const BotState = {
  IDLE: 'idle',
  PATROL: 'patrol',
  CHASE: 'chase',
  COMBAT: 'combat',
  SEEK_COVER: 'seek_cover',
  HEALING: 'healing',
  LOOTING: 'looting'
} as const;
type BotState = typeof BotState[keyof typeof BotState];

export interface BotAI {
  state: BotState;
  target: any;
  lastSeenPlayerPos: THREE.Vector3 | null;
  health: number;
  armor: Armor;
  weapon: Weapon;
  awareness: number; // 0-1
  aggression: number; // 0-1
  coverPosition: THREE.Vector3 | null;
}

export function getGameState() {
  return {
    START: 0,
    PLAYING: 1,
    PAUSED: 2,
    GAMEOVER: 3
  };
}

export function getWeaponType() {
  return {
    RIFLE: 'rifle',
    SHOTGUN: 'shotgun',
    SNIPER: 'sniper',
    PISTOL: 'pistol',
    SMG: 'smg'
  };
}

export function getGrenadeType() {
  return {
    EXPLOSIVE: 'explosive',
    SMOKE: 'smoke',
    FLASH: 'flash'
  };
}

export function getArmorLevel() {
  return {
    NONE: 0,
    LEVEL1: 1,
    LEVEL2: 2,
    LEVEL3: 3
  };
}

export function getPowerUpType() {
  return {
    ADRENALINE: 'adrenaline',
    MEDKIT: 'medkit',
    ARMOR_REPAIR: 'armor_repair',
    AMMO: 'ammo'
  };
}

export function getBotState() {
  return {
    IDLE: 'idle',
    PATROL: 'patrol',
    CHASE: 'chase',
    COMBAT: 'combat',
    SEEK_COVER: 'seek_cover',
    HEALING: 'healing',
    LOOTING: 'looting'
  };
}
