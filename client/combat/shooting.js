import * as THREE from 'three';
import { sceneState, entityState, gameState, networkState, inputState, crosshairState } from '../state.js';
import { createBullet } from './bullets.js';
import { getCurrentWeapon, canFire, recordFire, triggerRecoil, isAiming } from './weapon.js';
import { ACCURACY } from '../constants.js';
import { triggerShootExpand } from '../ui/crosshair.js';

const raycaster = new THREE.Raycaster();
const shootDirection = new THREE.Vector3();
const tempVec = new THREE.Vector3();
const perpX = new THREE.Vector3();
const perpY = new THREE.Vector3();

function calculateSpread() {
    let spread = ACCURACY.BASE_SPREAD;
    const weapon = getCurrentWeapon();

    const isMoving = inputState.moveForward || inputState.moveBackward ||
                     inputState.moveLeft || inputState.moveRight;

    if (!inputState.isGrounded) {
        spread *= ACCURACY.JUMPING_MULTIPLIER;
    } else if (isMoving) {
        spread *= ACCURACY.WALKING_MULTIPLIER;
    }

    if (isAiming()) {
        spread *= ACCURACY.ADS_MULTIPLIER;
    }

    spread *= weapon.spreadMultiplier;
    spread += crosshairState.shootBloom;

    return spread;
}

function applySpread(direction, spread) {
    if (spread <= 0) return;

    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * spread;

    tempVec.set(0, 1, 0);
    if (Math.abs(direction.dot(tempVec)) > 0.9) {
        tempVec.set(1, 0, 0);
    }

    perpX.crossVectors(direction, tempVec).normalize();
    perpY.crossVectors(direction, perpX).normalize();

    const offsetX = Math.cos(theta) * Math.sin(phi);
    const offsetY = Math.sin(theta) * Math.sin(phi);

    direction.addScaledVector(perpX, offsetX);
    direction.addScaledVector(perpY, offsetY);
    direction.normalize();
}

export function shoot() {
    if (gameState.isDead || gameState.consoleOpen) return;
    if (!canFire()) return;

    const weapon = getCurrentWeapon();
    recordFire();

    sceneState.camera.getWorldDirection(shootDirection);

    const spread = calculateSpread();
    applySpread(shootDirection, spread);

    crosshairState.shootBloom += ACCURACY.SHOOT_BLOOM;
    triggerShootExpand();

    const bulletOrigin = new THREE.Vector3();
    sceneState.camera.getWorldPosition(bulletOrigin);
    createBullet(bulletOrigin, shootDirection.clone(), weapon.bulletColor, weapon.bulletSpeed);

    raycaster.set(sceneState.camera.position, shootDirection);

    const wallHits = raycaster.intersectObjects(entityState.obstacleMeshes, false);
    const wallDistance = wallHits.length > 0 ? wallHits[0].distance : Infinity;

    const playerHits = [];
    for (let playerId in entityState.players) {
        if (playerId !== gameState.myPlayerId && entityState.players[playerId].mesh) {
            const hits = raycaster.intersectObject(entityState.players[playerId].mesh, true);
            hits.forEach(hit => {
                playerHits.push({ hit, playerId });
            });
        }
    }

    if (playerHits.length > 0) {
        playerHits.sort((a, b) => a.hit.distance - b.hit.distance);
        const closest = playerHits[0];

        if (closest.hit.distance < wallDistance) {
            networkState.socket.emit('hit', {
                playerId: closest.playerId,
                damage: weapon.damage
            });
        }
    }

    networkState.socket.emit('shoot', {
        ray: {
            origin: sceneState.camera.position.toArray(),
            direction: shootDirection.toArray()
        }
    });

    triggerRecoil();
}
