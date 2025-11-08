"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    const container = containerRef.current
    const getContainerSize = () => ({ width: container.clientWidth, height: container.clientHeight })
    const { width, height } = getContainerSize()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height, true)
    renderer.setClearColor(0x000000, 0)
    containerRef.current.appendChild(renderer.domElement)
    // Subtle blur and opacity on canvas for a softer background
    renderer.domElement.style.filter = "blur(3px)";
    renderer.domElement.style.opacity = "5";
    renderer.domElement.style.willChange = "transform";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    camera.position.z = 50

    // Create particles
    const particlesGeometry = new THREE.BufferGeometry()
    const particleCount = 150
    const positions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 200
      positions[i + 1] = (Math.random() - 0.5) * 200
      positions[i + 2] = (Math.random() - 0.5) * 200
    }

    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0x0077ff,
      size: 1.6,    // Slightly reduced for subtlety
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending, // Added for glow effect
    })

    const particles = new THREE.Points(particlesGeometry, particlesMaterial)
    scene.add(particles)

    // Create connecting lines
    const linesGeometry = new THREE.BufferGeometry()
    const linePositions = []

    const positionAttribute = particlesGeometry.getAttribute("position")
    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = positionAttribute.getX(i) - positionAttribute.getX(j)
        const dy = positionAttribute.getY(i) - positionAttribute.getY(j)
        const dz = positionAttribute.getZ(i) - positionAttribute.getZ(j)
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)

        if (distance < 50) {
          linePositions.push(
            positionAttribute.getX(i),
            positionAttribute.getY(i),
            positionAttribute.getZ(i),
            positionAttribute.getX(j),
            positionAttribute.getY(j),
            positionAttribute.getZ(j),
          )
        }
      }
    }

    linesGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(linePositions), 3))
    const linesMaterial = new THREE.LineBasicMaterial({ color: 0x00fff7, transparent: true, opacity: 0.08 })
    const lines = new THREE.LineSegments(linesGeometry, linesMaterial)
    scene.add(lines)

    // Create rotating geometric shapes
    const cubeGeometry = new THREE.BoxGeometry(20, 20, 20)
    const wireframeMaterial = new THREE.MeshBasicMaterial({ color: 0x0077ff, wireframe: true, transparent: true, opacity: 0.25 })
    const cube = new THREE.Mesh(cubeGeometry, wireframeMaterial)
    cube.position.set(40, 30, 0)
    scene.add(cube)

    const octahedronGeometry = new THREE.OctahedronGeometry(15)
    const octahedron = new THREE.Mesh(octahedronGeometry, wireframeMaterial)
    octahedron.position.set(-40, -30, 0)
    scene.add(octahedron)

    const tetrahedronGeometry = new THREE.TetrahedronGeometry(12)
    const tetrahedron = new THREE.Mesh(tetrahedronGeometry, wireframeMaterial)
    tetrahedron.position.set(0, 40, -20)
    scene.add(tetrahedron)

    // Lighting
    const pointLight1 = new THREE.PointLight(0x0077ff, 0.6, 200)
    pointLight1.position.set(50, 50, 50)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0x00fff7, 0.4, 200)
    pointLight2.position.set(-50, -50, 50)
    scene.add(pointLight2)

    // Animation loop
    const velocities: Array<{ x: number; y: number; z: number }> = []
    for (let i = 0; i < particleCount; i++) {
      velocities.push({
        x: (Math.random() - 0.5) * 0.2,
        y: (Math.random() - 0.5) * 0.2,
        z: (Math.random() - 0.5) * 0.2,
      })
    }

    const animate = () => {
      requestAnimationFrame(animate)

      particles.rotation.x += 0.0001
      particles.rotation.y += 0.0002

      const posArray = particlesGeometry.getAttribute("position").array as Float32Array
      for (let i = 0; i < particleCount; i++) {
        const x = i * 3
        const y = i * 3 + 1
        const z = i * 3 + 2

        posArray[x] += velocities[i].x
        posArray[y] += velocities[i].y
        posArray[z] += velocities[i].z

        if (posArray[x] > 100 || posArray[x] < -100) velocities[i].x *= -1
        if (posArray[y] > 100 || posArray[y] < -100) velocities[i].y *= -1
        if (posArray[z] > 100 || posArray[z] < -100) velocities[i].z *= -1
      }
      ;(particlesGeometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true

      cube.rotation.x += 0.005
      cube.rotation.y += 0.003
      octahedron.rotation.x -= 0.004
      octahedron.rotation.z += 0.005
      tetrahedron.rotation.y += 0.006

      renderer.render(scene, camera)
    }

    animate()

    // Handle window resize
    const handleResize = () => {
      const { width, height } = getContainerSize()
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, true)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  const scrollToContact = () => {
    const el = document.getElementById("contact")
    el?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden bg-gradient-to-b from-black via-[#0a0f1f] to-[#0b1a33] pt-20 sm:pt-24 text-white scroll-mt-20 sm:scroll-mt-24 no-scrollbar w-screen"
    >
      <div ref={containerRef} className="absolute inset-0 pointer-events-none" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1000px_500px_at_80%_-20%,rgba(0,119,255,0.25),transparent_60%),radial-gradient(800px_400px_at_20%_20%,rgba(0,255,247,0.18),transparent_60%)]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 md:py-28 lg:px-8 flex items-center justify-center min-h-[calc(100vh-5rem)] sm:min-h-[calc(100vh-6rem)]">
        <div className="mx-auto max-w-3xl text-center px-2" data-reveal>
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 border border-primary/20 mb-4 sm:mb-6 animate-fade-in-up"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles h-3 w-3 sm:h-4 sm:w-4 text-primary"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path><path d="M20 3v4"></path><path d="M22 5h-4"></path><path d="M4 17v2"></path><path d="M5 18H3"></path></svg><span className="text-xs sm:text-sm font-medium text-primary">Available for new opportunities</span></div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight px-2">
            KeyDev Solutions
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl leading-relaxed text-zinc-300 px-4">
            We design and develop custom systems to automate your workflow, streamline operations, and drive results.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4" data-reveal>
            <button
              onClick={scrollToContact}
              className="w-full sm:w-auto rounded-full bg-white/20 backdrop-blur-sm border border-white/30 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white shadow-lg transition hover:bg-white/30 hover:border-white/40"
            >
              Let's Build Your System
            </button>
            <a
              href="#services"
              className="w-full sm:w-auto text-center rounded-full border border-white/20 px-6 py-3 text-base sm:text-sm font-semibold text-white/90 transition hover:bg-white/10"
            >
              Explore Services
            </a>
          </div>
        </div>
      </div>

      {/* Floating CTA */}
      <button
        onClick={scrollToContact}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 rounded-full bg-blue-500 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-xl transition hover:bg-blue-400"
      >
        Contact Us
      </button>
    </section>
  )
}
