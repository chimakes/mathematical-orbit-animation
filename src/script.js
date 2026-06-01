import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import GUI from 'lil-gui'
import orbitDotsVertexShader from './shaders/orbitDots/vertex.glsl'
import orbitDotsFragmentShader from './shaders/orbitDots/fragment.glsl'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Loaders
const textureLoader = new THREE.TextureLoader()

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    // Update effect composer
    effectComposer.setSize(sizes.width, sizes.height)
    effectComposer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height, 0.1, 100)
camera.position.set(0, 0, 2.7)
scene.add(camera)

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setClearColor('#030308')

/**
 * Post Processing
 */
const effectComposer = new EffectComposer(renderer)
effectComposer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
effectComposer.setSize(sizes.width, sizes.height)

const renderPass = new RenderPass(scene, camera)
effectComposer.addPass(renderPass)

const unrealBloomPass = new UnrealBloomPass()
unrealBloomPass.strength = 0.75
unrealBloomPass.radius = 0.75
unrealBloomPass.threshold = 0.5
effectComposer.addPass(unrealBloomPass)

/**
 * Test
 */
const geometry = new THREE.PlaneGeometry(1.7, 1.7)
const material = new THREE.ShaderMaterial({ 
    vertexShader: orbitDotsVertexShader,
    fragmentShader: orbitDotsFragmentShader,
    uniforms:
    {
        uTime: new THREE.Uniform(0)
    },
 })
const plane = new THREE.Mesh(geometry, material)
scene.add(plane)

/**
 * Animate
 */
const timerElement = document.querySelector('.timer')
timerElement.style.display = 'none'

const clock = new THREE.Timer()
const tick = () =>
{
    // Update clock
    clock.update()

    const elapsedTime = clock.getElapsed()
    
    timerElement.textContent = Math.floor(elapsedTime)
    
    material.uniforms.uTime.value = elapsedTime

    // Render
    // renderer.render(scene, camera)
    effectComposer.render()

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()