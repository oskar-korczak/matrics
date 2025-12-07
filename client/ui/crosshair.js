import { inputState, crosshairState, gameState } from '../state.js';
import { CROSSHAIR, ACCURACY } from '../constants.js';

let crosshairElement = null;
let lines = { top: null, right: null, bottom: null, left: null };

export function initCrosshair() {
    crosshairElement = document.getElementById('crosshair');
    crosshairElement.innerHTML = '';

    lines.top = createLine('vertical');
    lines.bottom = createLine('vertical');
    lines.left = createLine('horizontal');
    lines.right = createLine('horizontal');

    Object.values(lines).forEach(line => crosshairElement.appendChild(line));
    updateLinePositions(CROSSHAIR.GAP_BASE);
}

function createLine(orientation) {
    const line = document.createElement('div');
    line.style.position = 'absolute';
    line.style.background = CROSSHAIR.COLOR;
    line.style.boxShadow = '0 0 2px rgba(0, 0, 0, 0.8)';

    if (orientation === 'vertical') {
        line.style.width = CROSSHAIR.LINE_THICKNESS + 'px';
        line.style.height = CROSSHAIR.LINE_LENGTH + 'px';
        line.style.left = (-CROSSHAIR.LINE_THICKNESS / 2) + 'px';
    } else {
        line.style.width = CROSSHAIR.LINE_LENGTH + 'px';
        line.style.height = CROSSHAIR.LINE_THICKNESS + 'px';
        line.style.top = (-CROSSHAIR.LINE_THICKNESS / 2) + 'px';
    }

    return line;
}

export function updateCrosshair() {
    if (!crosshairElement) return;

    if (gameState.isDead || inputState.isAiming) {
        crosshairElement.style.display = 'none';
        return;
    }
    crosshairElement.style.display = 'block';

    const targetGap = calculateTargetGap();
    crosshairState.targetGap = targetGap;
    crosshairState.currentGap += (crosshairState.targetGap - crosshairState.currentGap) * CROSSHAIR.TRANSITION_SPEED;

    crosshairState.shootBloom = Math.max(0, crosshairState.shootBloom - ACCURACY.BLOOM_DECAY);

    const finalGap = Math.min(
        CROSSHAIR.GAP_MAX,
        Math.max(CROSSHAIR.GAP_BASE, crosshairState.currentGap + crosshairState.shootBloom * 100)
    );

    updateLinePositions(finalGap);
}

function calculateTargetGap() {
    const isMoving = inputState.moveForward || inputState.moveBackward ||
                     inputState.moveLeft || inputState.moveRight;

    if (!inputState.isGrounded) {
        return CROSSHAIR.GAP_JUMPING;
    }
    if (isMoving) {
        return CROSSHAIR.GAP_WALKING;
    }
    return CROSSHAIR.GAP_BASE;
}

function updateLinePositions(gap) {
    lines.top.style.top = (-gap - CROSSHAIR.LINE_LENGTH) + 'px';
    lines.bottom.style.top = gap + 'px';
    lines.left.style.left = (-gap - CROSSHAIR.LINE_LENGTH) + 'px';
    lines.right.style.left = gap + 'px';
}

export function triggerShootExpand() {
    crosshairState.shootBloom += ACCURACY.SHOOT_BLOOM;
}
