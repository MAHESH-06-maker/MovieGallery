import React, { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const FRAME_COUNT = 240
const ANIMATION_SCROLL_DISTANCE = () => Math.max(window.innerHeight * 4, 3200)

const getFrameSrc = (frameNumber) =>
  `/assets/ezgif-frame-${String(frameNumber).padStart(3, '0')}.jpg`

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

gsap.registerPlugin(ScrollTrigger)

const ScrollAnimationBackground = ({ triggerRef }) => {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    const sectionTrigger = containerRef.current?.closest('section')

    if (!canvas || !sectionTrigger) {
      return undefined
    }

    const context = canvas.getContext('2d')

    if (!context) {
      return undefined
    }

    const imageState = { frame: 1 }

    const images = Array.from({ length: FRAME_COUNT }, (_, index) => {
      const image = new Image()
      image.src = getFrameSrc(index + 1)
      return image
    })

    images.forEach((image) => {
      image.onload = () => renderFrame()
    })

    const renderFrame = () => {
      const currentFrame = clamp(Math.round(imageState.frame), 1, FRAME_COUNT)
      const image = images[currentFrame - 1]

      if (!image || !image.complete || !image.naturalWidth) {
        return
      }

      const { innerWidth, innerHeight, devicePixelRatio = 1 } = window
      const sourceWidth = image.naturalWidth || image.width
      const sourceHeight = image.naturalHeight || image.height

      const newWidth = Math.round(innerWidth * devicePixelRatio)
      const newHeight = Math.round(innerHeight * devicePixelRatio)
      
      if (canvas.width !== newWidth || canvas.height !== newHeight) {
        canvas.width = newWidth
        canvas.height = newHeight
        canvas.style.width = `${innerWidth}px`
        canvas.style.height = `${innerHeight}px`
      }

      const hRatio = canvas.width / sourceWidth
      const vRatio = canvas.height / sourceHeight
      const ratio = Math.max(hRatio, vRatio)
      const drawWidth = sourceWidth * ratio
      const drawHeight = sourceHeight * ratio
      const offsetX = (canvas.width - drawWidth) / 2
      const offsetY = (canvas.height - drawHeight) / 2

      context.clearRect(0, 0, canvas.width, canvas.height)
      context.drawImage(
        image,
        0,
        0,
        sourceWidth,
        sourceHeight,
        offsetX,
        offsetY,
        drawWidth,
        drawHeight,
      )
    }

    const contextScope = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: sectionTrigger,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
          onRefresh: renderFrame,
        },
      })

      timeline.to(imageState, {
        frame: FRAME_COUNT,
        duration: 8,
        onUpdate: renderFrame,
      })
    }, containerRef)

    const handleResize = () => {
      ScrollTrigger.refresh()
    }

    renderFrame()
    window.addEventListener('resize', handleResize)

    return () => {
      contextScope.revert()
      window.removeEventListener('resize', handleResize)
    }
  }, [triggerRef])

  return (
    <div
      ref={containerRef}
      id="hero-animation-container"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${getFrameSrc(1)})` }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(234,179,8,0.14),transparent_40%),linear-gradient(180deg,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.72)_100%)]" />
      <canvas ref={canvasRef} className="relative h-full w-full object-cover opacity-95" />
    </div>
  )
}

export default ScrollAnimationBackground