import { render, getDeltaTime } from './renderer.js';
import { updateMovement } from '../player/movement.js';
import { updateBullets } from '../combat/bullets.js';
import { updateLabelVisibility } from '../player/remote-players.js';
import { updateCrosshair } from '../ui/crosshair.js';

export function startGameLoop() {
    animate();
}

function animate() {
    requestAnimationFrame(animate);

    const deltaTime = getDeltaTime();

    updateMovement();
    updateBullets(deltaTime);
    updateCrosshair();

    render();
    updateLabelVisibility();
}
