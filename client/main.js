import { initRenderer } from './core/renderer.js';
import { startGameLoop } from './core/game-loop.js';
import { setupControls } from './input/controls.js';
import { setupConsoleInput } from './ui/console.js';
import { initUsername } from './ui/username.js';
import { loadMap } from './map/loader.js';
import { initWeapons } from './combat/weapon.js';
import { initCrosshair } from './ui/crosshair.js';

function init() {
    initRenderer();
    loadMap('default');
    initWeapons();
    initCrosshair();
    setupControls();
    setupConsoleInput();
    initUsername();
    startGameLoop();
}

init();
