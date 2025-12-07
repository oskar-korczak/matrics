export const MOVE_SPEED = 0.15;
export const MOUSE_SENSITIVITY = 0.002;
export const PLAYER_RADIUS = 0.5;
export const MAP_BOUNDARY = 48;
export const EYE_HEIGHT = 1.6;
export const JUMP_VELOCITY = 0.3;
export const GRAVITY = 0.015;
export const CHARACTER_Y_OFFSET = -1.6;
export const DAMAGE_PER_HIT = 25;
export const RESPAWN_DELAY = 3000;

export const BULLET = {
    RADIUS: 0.05,
    LENGTH: 0.4,
    LIFETIME: 2.5,
    COLOR: 0x00FFFF,
    SPEED: 2,
    FADE_START_PERCENT: 0.6,
    TRAIL_LENGTH: 6,
    TRAIL_UPDATE_INTERVAL: 2
};

export const HP = {
    MAX: 100,
    GREEN_THRESHOLD: 60,
    YELLOW_THRESHOLD: 30
};

export const WEAPONS = {
    pistol: {
        id: 'pistol',
        name: 'Pistol',
        slot: 2,
        damage: 15,
        fireRate: 400,
        recoilOffset: 0.03,
        recoilDuration: 80,
        position: { x: 0.25, y: -0.25, z: -0.4 },
        rotationY: -0.1,
        bulletSpeed: 1.8,
        bulletColor: 0xFFFF00,
        spreadMultiplier: 1.0,
        adsPosition: { x: 0, y: -0.15, z: -0.35 }
    },
    rifle: {
        id: 'rifle',
        name: 'Rifle',
        slot: 3,
        damage: 25,
        fireRate: 200,
        recoilOffset: 0.05,
        recoilDuration: 100,
        position: { x: 0.3, y: -0.3, z: -0.5 },
        rotationY: -0.1,
        bulletSpeed: 2.0,
        bulletColor: 0x00FFFF,
        spreadMultiplier: 0.7,
        adsPosition: { x: 0, y: -0.12, z: -0.45 }
    }
};

export const DEFAULT_WEAPON = 'pistol';
export const WEAPON_SWITCH_DURATION = 200;

export const STORAGE_KEY = 'matrics_player_name';

export const SCENE = {
    BACKGROUND_COLOR: 0x87CEEB,
    FOG_NEAR: 10,
    FOG_FAR: 100
};

export const CAMERA = {
    FOV: 75,
    NEAR: 0.1,
    FAR: 1000
};

export const LIGHTING = {
    AMBIENT_INTENSITY: 0.6,
    DIRECTIONAL_INTENSITY: 0.8,
    SHADOW_MAP_SIZE: 2048,
    SHADOW_CAMERA_SIZE: 50
};

export const LABEL = {
    BASE_DISTANCE: 10,
    MAX_SCALE: 1.5,
    FADE_START_DISTANCE: 30,
    FADE_END_DISTANCE: 50
};

export const ACCURACY = {
    BASE_SPREAD: 0.015,
    WALKING_MULTIPLIER: 2.5,
    JUMPING_MULTIPLIER: 4.0,
    ADS_MULTIPLIER: 0.25,
    SHOOT_BLOOM: 0.008,
    BLOOM_DECAY: 0.02
};

export const CROSSHAIR = {
    LINE_LENGTH: 10,
    LINE_THICKNESS: 2,
    GAP_BASE: 6,
    GAP_WALKING: 14,
    GAP_JUMPING: 22,
    GAP_MAX: 30,
    SHOOT_EXPAND: 8,
    TRANSITION_SPEED: 0.15,
    COLOR: 'rgba(0, 255, 0, 0.9)'
};

export const ADS = {
    SPEED_MULTIPLIER: 0.75,
    TRANSITION_MS: 150
};
