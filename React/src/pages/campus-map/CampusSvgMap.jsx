import { useEffect, useRef, useState } from 'react'
import { MapPin, Maximize2, Minus, Plus, X } from 'lucide-react'
import {
  CAMPUS_BOUNDARY,
  MAP_CONTEXT_POLYGONS,
  MAP_GARDEN_POLYGONS,
  MAP_LOCATION_SHAPES,
  MAP_ROADS,
} from './campusMapGeometry'
import './CampusSvgMap.css'

const CALLOUT_WIDTH = 236
const CALLOUT_HEIGHT = 90
const TAIL_GAP = 14
const VIEWBOX_MIN_X = 72
const VIEWBOX_MIN_Y = 8
const VIEWBOX_WIDTH = 505
const VIEWBOX_HEIGHT = 540
const DEFAULT_ZOOM = 0.7
const MOBILE_DEFAULT_ZOOM = 1.2
const MOBILE_FOCUS_ZOOM = 1.2
const MAX_ZOOM = 3.6
const ZOOM_STEP = 0.45
const WHEEL_ZOOM_SENSITIVITY = 0.0025
const DRAG_THRESHOLD = 5

function isMobileViewport() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(max-width: 48em)').matches
  )
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function computeViewBox(containerSize, zoom, pan) {
  const cw = containerSize.width > 0 ? containerSize.width : VIEWBOX_WIDTH
  const ch = containerSize.height > 0 ? containerSize.height : VIEWBOX_HEIGHT
  const containerAspect = ch / cw
  const mapAspect = VIEWBOX_HEIGHT / VIEWBOX_WIDTH

  // At minZoom, fit the entire map inside the container for any aspect ratio.
  const minZoom = Math.min(1, containerAspect / mapAspect)
  const effectiveZoom = clamp(zoom, minZoom, MAX_ZOOM)

  const vbW = VIEWBOX_WIDTH / effectiveZoom
  const vbH = vbW * containerAspect

  const canPanX = vbW < VIEWBOX_WIDTH - 0.5
  const canPanY = vbH < VIEWBOX_HEIGHT - 0.5

  const minX = VIEWBOX_MIN_X
  const maxX = VIEWBOX_MIN_X + VIEWBOX_WIDTH - vbW
  const minY = VIEWBOX_MIN_Y
  const maxY = VIEWBOX_MIN_Y + VIEWBOX_HEIGHT - vbH

  const clampPan = (nextPan) => ({
    x: canPanX ? clamp(nextPan.x, minX, maxX) : VIEWBOX_MIN_X - (vbW - VIEWBOX_WIDTH) / 2,
    y: canPanY ? clamp(nextPan.y, minY, maxY) : VIEWBOX_MIN_Y - (vbH - VIEWBOX_HEIGHT) / 2,
  })

  const clamped = clampPan(pan)

  return {
    vbX: clamped.x,
    vbY: clamped.y,
    vbW,
    vbH,
    minZoom,
    effectiveZoom,
    canPanX,
    canPanY,
    clampPan,
  }
}

function getShapeBounds(shape) {
  if (!shape) return null

  if (shape.marker) {
    const { cx, cy, r } = shape.marker
    return {
      minX: cx - r,
      maxX: cx + r,
      minY: cy - r,
      maxY: cy + r,
      cx,
      cy,
      r,
    }
  }

  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity

  for (const poly of shape.polygons || []) {
    for (const pair of poly.trim().split(/\s+/)) {
      const [rawX, rawY] = pair.split(',')
      const x = Number(rawX)
      const y = Number(rawY)
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
  }

  if (!Number.isFinite(minX)) return null

  return {
    minX,
    maxX,
    minY,
    maxY,
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2,
    r: Math.max(maxX - minX, maxY - minY) / 2,
  }
}

function getTopPinLayout(bounds, viewRect) {
  if (!bounds) return null

  const minBoxX = viewRect.minX + 8
  const maxBoxX = viewRect.minX + viewRect.width - CALLOUT_WIDTH - 8
  const boxX = Math.max(minBoxX, Math.min(maxBoxX, bounds.cx - CALLOUT_WIDTH / 2))
  const pinX = Math.max(boxX + 18, Math.min(boxX + CALLOUT_WIDTH - 18, bounds.cx))

  const aboveBoxY = bounds.minY - TAIL_GAP - CALLOUT_HEIGHT
  if (aboveBoxY >= viewRect.minY + 8) {
    return {
      boxX,
      boxY: aboveBoxY,
      pinX,
      pinY: bounds.minY,
      placement: 'above',
    }
  }

  return {
    boxX,
    boxY: bounds.maxY + TAIL_GAP,
    pinX,
    pinY: bounds.maxY,
    placement: 'below',
  }
}

export default function CampusSvgMap({
  locations,
  categories = [],
  selectedId,
  activeCategory = 'all',
  highlightedIds = null,
  mapHoveredId = null,
  listHoveredId = null,
  onSelectLocation,
  onSelectCategory,
  onMapHoverLocation,
}) {
  const wrapRef = useRef(null)
  const quickStripRef = useRef(null)
  const dragRef = useRef(null)
  const activePointersRef = useRef(new Map())
  const pinchRef = useRef(null)
  const suppressClickRef = useRef(false)
  const viewStateRef = useRef(null)

  const locationById = new Map(locations.map((loc) => [loc.id, loc]))
  const selected = locationById.get(selectedId) ?? locations[0]
  const selectedShape = MAP_LOCATION_SHAPES.find((shape) => shape.id === selected.id)
  const selectedBounds = getShapeBounds(selectedShape)

  const [containerSize, setContainerSize] = useState({
    width: VIEWBOX_WIDTH,
    height: VIEWBOX_HEIGHT,
  })
  const [zoom, setZoom] = useState(() =>
    isMobileViewport() ? MOBILE_DEFAULT_ZOOM : DEFAULT_ZOOM,
  )
  const [pan, setPan] = useState(() => {
    const initZoom = isMobileViewport() ? MOBILE_DEFAULT_ZOOM : DEFAULT_ZOOM
    const initVbW = VIEWBOX_WIDTH / initZoom
    const initVbH = VIEWBOX_HEIGHT / initZoom
    return {
      x: (selectedBounds?.cx ?? VIEWBOX_MIN_X + VIEWBOX_WIDTH / 2) - initVbW / 2,
      y: (selectedBounds?.cy ?? VIEWBOX_MIN_Y + VIEWBOX_HEIGHT / 2) - initVbH / 2,
    }
  })
  const [trackedSelectedId, setTrackedSelectedId] = useState(selected.id)
  const [lastMapClickId, setLastMapClickId] = useState(null)
  const [pinnedPopoverId, setPinnedPopoverId] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    const el = wrapRef.current
    if (!el || typeof ResizeObserver === 'undefined') return undefined

    const updateSize = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setContainerSize({ width: rect.width, height: rect.height })
      }
    }

    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const strip = quickStripRef.current
    if (!strip || strip.clientWidth <= 0 || typeof strip.scrollTo !== 'function') return
    const activeBtn = strip.querySelector(`[data-location-id="${selected.id}"]`)
    if (!activeBtn) return
    const targetLeft = activeBtn.offsetLeft - strip.clientWidth / 2 + activeBtn.clientWidth / 2
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' })
  }, [selected.id])

  const view = computeViewBox(containerSize, zoom, pan)

  useEffect(() => {
    viewStateRef.current = {
      containerSize,
      view,
      onMapHoverLocation,
    }
  })

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return undefined

    const handleWheel = (event) => {
      const state = viewStateRef.current
      if (!state) return

      const {
        containerSize: currentSize,
        view: currentView,
        onMapHoverLocation: clearHover,
      } = state

      const rect = el.getBoundingClientRect()
      const cw =
        rect.width > 0
          ? rect.width
          : currentSize.width > 0
            ? currentSize.width
            : VIEWBOX_WIDTH
      const ch =
        rect.height > 0
          ? rect.height
          : currentSize.height > 0
            ? currentSize.height
            : VIEWBOX_HEIGHT

      const deltaScale =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? ch : 1
      const pixelDeltaX = event.deltaX * deltaScale
      const pixelDeltaY = event.deltaY * deltaScale

      if (event.ctrlKey || event.metaKey) {
        event.preventDefault()
        if (pixelDeltaY === 0) return

        const zoomFactor = Math.exp(-pixelDeltaY * WHEEL_ZOOM_SENSITIVITY)
        const nextZoom = clamp(
          currentView.effectiveZoom * zoomFactor,
          currentView.minZoom,
          MAX_ZOOM,
        )
        const relX = clamp((event.clientX - rect.left) / cw, 0, 1)
        const relY = clamp((event.clientY - rect.top) / ch, 0, 1)
        const svgAnchorX = currentView.vbX + relX * currentView.vbW
        const svgAnchorY = currentView.vbY + relY * currentView.vbH
        const nextView = computeViewBox(currentSize, nextZoom, {
          x: currentView.vbX,
          y: currentView.vbY,
        })
        const nextPan = nextView.clampPan({
          x: svgAnchorX - relX * nextView.vbW,
          y: svgAnchorY - relY * nextView.vbH,
        })
        const syncedView = computeViewBox(
          currentSize,
          nextView.effectiveZoom,
          nextPan,
        )

        viewStateRef.current = {
          containerSize: currentSize,
          view: syncedView,
          onMapHoverLocation: clearHover,
        }
        clearHover?.(null)
        setZoom(syncedView.effectiveZoom)
        setPan({ x: syncedView.vbX, y: syncedView.vbY })
        return
      }

      if (!currentView.canPanX && !currentView.canPanY) return

      const panPixelX =
        event.shiftKey && pixelDeltaX === 0 ? pixelDeltaY : pixelDeltaX
      const panPixelY = event.shiftKey && pixelDeltaX === 0 ? 0 : pixelDeltaY
      const svgDx = currentView.canPanX
        ? panPixelX * (currentView.vbW / cw)
        : 0
      const svgDy = currentView.canPanY
        ? panPixelY * (currentView.vbH / ch)
        : 0

      const nextPan = currentView.clampPan({
        x: currentView.vbX + svgDx,
        y: currentView.vbY + svgDy,
      })

      const moved =
        Math.abs(nextPan.x - currentView.vbX) > 0.01 ||
        Math.abs(nextPan.y - currentView.vbY) > 0.01
      if (!moved) return

      event.preventDefault()

      const syncedView = computeViewBox(
        currentSize,
        currentView.effectiveZoom,
        nextPan,
      )
      viewStateRef.current = {
        containerSize: currentSize,
        view: syncedView,
        onMapHoverLocation: clearHover,
      }
      clearHover?.(null)
      setPan({ x: syncedView.vbX, y: syncedView.vbY })
    }

    el.addEventListener('wheel', handleWheel, { passive: false })
    return () => el.removeEventListener('wheel', handleWheel)
  }, [])

  useEffect(() => {
    if (!pinnedPopoverId) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPinnedPopoverId(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [pinnedPopoverId])

  // Center on the selected building when changed from the directory, category chips, or quick-jump strip.
  if (selected.id !== trackedSelectedId) {
    setTrackedSelectedId(selected.id)
    if (lastMapClickId !== selected.id) {
      setPinnedPopoverId(null)
      if (selectedBounds) {
        if (isMobileViewport() && zoom < MOBILE_FOCUS_ZOOM) {
          const focusView = computeViewBox(containerSize, MOBILE_FOCUS_ZOOM, pan)
          setZoom(focusView.effectiveZoom)
          setPan({
            x: selectedBounds.cx - focusView.vbW / 2,
            y: selectedBounds.cy - focusView.vbH / 2,
          })
        } else {
          setPan({
            x: selectedBounds.cx - view.vbW / 2,
            y: selectedBounds.cy - view.vbH / 2,
          })
        }
      }
    }
  }

  const activeCalloutId = !isDragging ? mapHoveredId || pinnedPopoverId : null
  const calloutLoc = activeCalloutId ? locationById.get(activeCalloutId) : null
  const isPinnedCallout = Boolean(calloutLoc && calloutLoc.id === pinnedPopoverId)
  const calloutShape = calloutLoc
    ? MAP_LOCATION_SHAPES.find((shape) => shape.id === calloutLoc.id)
    : null
  const calloutBounds = getShapeBounds(calloutShape)
  const calloutLayout = getTopPinLayout(calloutBounds, {
    minX: view.vbX,
    minY: view.vbY,
    width: view.vbW,
    height: view.vbH,
  })

  const isPannable = view.canPanX || view.canPanY

  const handleNodeSelect = (id) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }
    setLastMapClickId(id)
    setPinnedPopoverId(id)
    onSelectLocation(id)
  }

  const handleNodeKeyDown = (event, id) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setLastMapClickId(id)
      setPinnedPopoverId(id)
      onSelectLocation(id)
    }
  }

  const zoomAroundCenter = (nextZoomRaw) => {
    const nextView = computeViewBox(containerSize, nextZoomRaw, pan)
    const centerX = view.vbX + view.vbW / 2
    const centerY = view.vbY + view.vbH / 2
    setZoom(nextView.effectiveZoom)
    setPan({
      x: centerX - nextView.vbW / 2,
      y: centerY - nextView.vbH / 2,
    })
  }

  const handleFitMap = () => {
    setZoom(view.minZoom)
    setPan({ x: VIEWBOX_MIN_X, y: VIEWBOX_MIN_Y })
  }

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (event.target.closest('.campus-svg-controls, .campus-svg-callout-group')) return

    activePointersRef.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    })

    if (activePointersRef.current.size === 2) {
      const entries = Array.from(activePointersRef.current.entries())
      const [idA, ptA] = entries[0]
      const [idB, ptB] = entries[1]
      const rect = wrapRef.current?.getBoundingClientRect()
      const cw = rect?.width > 0 ? rect.width : VIEWBOX_WIDTH
      const ch = rect?.height > 0 ? rect.height : VIEWBOX_HEIGHT
      pinchRef.current = {
        idA,
        idB,
        startDist: Math.max(1, Math.hypot(ptB.x - ptA.x, ptB.y - ptA.y)),
        startMidX: (ptA.x + ptB.x) / 2,
        startMidY: (ptA.y + ptB.y) / 2,
        startZoom: view.effectiveZoom,
        startVbX: view.vbX,
        startVbY: view.vbY,
        startVbW: view.vbW,
        startVbH: view.vbH,
        rectLeft: rect?.left ?? 0,
        rectTop: rect?.top ?? 0,
        cw,
        ch,
      }
      dragRef.current = null
      suppressClickRef.current = true
      onMapHoverLocation?.(null)
      setIsDragging(true)
      return
    }

    if (!isPannable || activePointersRef.current.size !== 1) return

    suppressClickRef.current = false
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startVbX: view.vbX,
      startVbY: view.vbY,
      vbW: view.vbW,
      vbH: view.vbH,
      cw: containerSize.width > 0 ? containerSize.width : VIEWBOX_WIDTH,
      ch: containerSize.height > 0 ? containerSize.height : VIEWBOX_HEIGHT,
      active: false,
    }
  }

  const handlePointerMove = (event) => {
    if (activePointersRef.current.has(event.pointerId)) {
      activePointersRef.current.set(event.pointerId, {
        x: event.clientX,
        y: event.clientY,
      })
    }

    const pinch = pinchRef.current
    if (pinch) {
      const ptA = activePointersRef.current.get(pinch.idA)
      const ptB = activePointersRef.current.get(pinch.idB)
      if (ptA && ptB) {
        const dist = Math.max(1, Math.hypot(ptB.x - ptA.x, ptB.y - ptA.y))
        const midX = (ptA.x + ptB.x) / 2
        const midY = (ptA.y + ptB.y) / 2
        const nextZoom = clamp(
          pinch.startZoom * (dist / pinch.startDist),
          view.minZoom,
          MAX_ZOOM,
        )
        const nextView = computeViewBox(containerSize, nextZoom, pan)
        const svgAnchorX =
          pinch.startVbX +
          ((pinch.startMidX - pinch.rectLeft) / pinch.cw) * pinch.startVbW
        const svgAnchorY =
          pinch.startVbY +
          ((pinch.startMidY - pinch.rectTop) / pinch.ch) * pinch.startVbH
        const nextPanX = svgAnchorX - ((midX - pinch.rectLeft) / pinch.cw) * nextView.vbW
        const nextPanY = svgAnchorY - ((midY - pinch.rectTop) / pinch.ch) * nextView.vbH
        setZoom(nextView.effectiveZoom)
        setPan(nextView.clampPan({ x: nextPanX, y: nextPanY }))
        return
      }
    }

    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY

    if (!drag.active) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return
      drag.active = true
      suppressClickRef.current = true
      onMapHoverLocation?.(null)
      setIsDragging(true)
      wrapRef.current?.setPointerCapture?.(event.pointerId)
    }

    const svgDx = dx * (drag.vbW / drag.cw)
    const svgDy = dy * (drag.vbH / drag.ch)
    setPan(
      view.clampPan({
        x: drag.startVbX - svgDx,
        y: drag.startVbY - svgDy,
      }),
    )
  }

  const finishDrag = (event) => {
    if (event?.pointerId !== undefined) {
      activePointersRef.current.delete(event.pointerId)
    }
    if (pinchRef.current && activePointersRef.current.size < 2) {
      pinchRef.current = null
    }

    const drag = dragRef.current
    if (drag && (event?.pointerId === undefined || drag.pointerId === event.pointerId)) {
      if (drag.active && wrapRef.current?.hasPointerCapture?.(drag.pointerId)) {
        wrapRef.current.releasePointerCapture(drag.pointerId)
      }
      dragRef.current = null
    }

    if (activePointersRef.current.size === 0) {
      setIsDragging(false)
      if (suppressClickRef.current) {
        window.setTimeout(() => {
          suppressClickRef.current = false
        }, 0)
      }
    }
  }

  const quickLocations =
    activeCategory === 'all'
      ? locations
      : locations.filter((loc) => loc.categoryId === activeCategory)

  const wrapClasses = [
    'campus-svg-wrap',
    isPannable ? 'is-pannable' : '',
    isDragging ? 'is-dragging' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="campus-svg-card">
      {categories.length > 0 && onSelectCategory && (
        <div
          className="campus-svg-filters"
          role="group"
          aria-label="Filter map by category"
        >
          <button
            type="button"
            className={
              activeCategory === 'all'
                ? 'campus-svg-filter-chip campus-svg-filter-chip-active'
                : 'campus-svg-filter-chip'
            }
            aria-pressed={activeCategory === 'all'}
            onClick={() => onSelectCategory('all')}
          >
            All ({locations.length})
          </button>
          {categories.map((cat) => {
            const count = locations.filter((loc) => loc.categoryId === cat.id).length
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                className={
                  isActive
                    ? 'campus-svg-filter-chip campus-svg-filter-chip-active'
                    : 'campus-svg-filter-chip'
                }
                aria-pressed={isActive}
                onClick={() => onSelectCategory(cat.id)}
              >
                {cat.shortLabel} ({count})
              </button>
            )
          })}
        </div>
      )}

      <div
        ref={wrapRef}
        className={wrapClasses}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
      >
        <svg
          className="campus-svg-canvas"
          viewBox={`${view.vbX} ${view.vbY} ${view.vbW} ${view.vbH}`}
          role="group"
          aria-label="Interactive De Anza College campus map"
          onClick={(event) => {
            if (!event.target.closest('.campus-svg-node, .campus-svg-callout-group')) {
              setPinnedPopoverId(null)
            }
          }}
        >
          {/* Perimeter roads */}
          {MAP_ROADS.map((road, idx) => (
            <polyline
              key={`${road.name}-${idx}`}
              className={`campus-svg-road campus-svg-road-${road.highway}`}
              points={road.points}
            />
          ))}

          {/* Real De Anza campus ground silhouette */}
          <polygon className="campus-svg-lawn" points={CAMPUS_BOUNDARY} />

          {/* Context parking lots & minor buildings */}
          {MAP_CONTEXT_POLYGONS.map((pts, idx) => (
            <polygon key={`ctx-${idx}`} className="campus-svg-context" points={pts} />
          ))}

          {/* Sunken Garden */}
          {MAP_GARDEN_POLYGONS.map((pts, idx) => (
            <polygon key={`garden-${idx}`} className="campus-svg-garden" points={pts} />
          ))}

          {/* Road labels */}
          <text className="campus-svg-road-label" x="335" y="34" textAnchor="middle">
            Stevens Creek Blvd
          </text>
          <text className="campus-svg-road-label" x="562" y="255" transform="rotate(-90 562 255)">
            Stelling Rd
          </text>
          <text className="campus-svg-road-label" x="108" y="275" transform="rotate(-77 108 275)">
            Hwy 85
          </text>
          <text className="campus-svg-road-label" x="355" y="530" textAnchor="middle">
            McClellan Rd
          </text>

          {/* Selection beacon behind active node */}
          {selectedBounds && (
            <g key={`beacon-${selected.id}`} className="campus-svg-beacon" aria-hidden="true">
              <circle
                className="campus-svg-beacon-pulse"
                cx={selectedBounds.cx}
                cy={selectedBounds.cy}
                r={Math.max(selectedBounds.r + 6, 18)}
              />
              <circle
                className="campus-svg-beacon-ring"
                cx={selectedBounds.cx}
                cy={selectedBounds.cy}
                r={Math.max(selectedBounds.r + 3, 15)}
              />
            </g>
          )}

          {/* Clickable buildings, quads, parking lots & fields */}
          {MAP_LOCATION_SHAPES.map((shape) => {
            const loc = locationById.get(shape.id)
            if (!loc) return null
            const isSelected = shape.id === selected.id
            const isSpotlight =
              highlightedIds !== null && highlightedIds.has(shape.id) && !isSelected
            const isMapHovered = mapHoveredId === shape.id && !isSelected
            const isListHovered = listHoveredId === shape.id
            const nodeClasses = [
              'campus-svg-node',
              shape.soft ? 'campus-svg-node-soft' : '',
              isSpotlight ? 'campus-svg-node-spotlight' : '',
              isSelected ? 'campus-svg-node-selected' : '',
              isMapHovered ? 'campus-svg-node-hovered' : '',
              isListHovered ? 'campus-svg-node-list-hovered' : '',
            ]
              .filter(Boolean)
              .join(' ')

            return (
              <g
                key={shape.id}
                className={nodeClasses}
                role="button"
                tabIndex={0}
                aria-label={`${loc.name}: ${loc.description}`}
                aria-pressed={isSelected}
                onClick={() => handleNodeSelect(shape.id)}
                onKeyDown={(event) => handleNodeKeyDown(event, shape.id)}
                onMouseEnter={() => onMapHoverLocation?.(shape.id)}
                onMouseLeave={() => onMapHoverLocation?.(null)}
                onFocus={() => onMapHoverLocation?.(shape.id)}
                onBlur={() => onMapHoverLocation?.(null)}
              >
                {shape.polygons.map((pts, idx) => (
                  <polygon key={`${shape.id}-${idx}`} className="campus-svg-node-box" points={pts} />
                ))}
                {shape.marker && (
                  <circle
                    className="campus-svg-node-box"
                    cx={shape.marker.cx}
                    cy={shape.marker.cy}
                    r={shape.marker.r}
                  />
                )}
                <text
                  className="campus-svg-node-label"
                  x={shape.labelX}
                  y={shape.labelY}
                >
                  {shape.label}
                </text>
              </g>
            )
          })}

          <text className="campus-svg-compass" x="526" y="520" textAnchor="end">
            N ^
          </text>

          {/* Top pin popover anchored to hovered or clicked building */}
          {calloutLoc && calloutLayout && (
            <g
              key={`callout-${calloutLoc.id}`}
              className="campus-svg-callout-group"
            >
              <foreignObject
                className="campus-svg-callout-wrap"
                x={calloutLayout.boxX}
                y={calloutLayout.boxY}
                width={CALLOUT_WIDTH}
                height={CALLOUT_HEIGHT}
              >
                <div className="campus-svg-callout">
                  <div className="campus-svg-callout-top">
                    <span className="campus-map-badge">{calloutLoc.code}</span>
                    <div className="campus-svg-callout-actions">
                      <a
                        className="campus-svg-callout-link"
                        href={calloutLoc.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${calloutLoc.name} in Google Maps (map popover)`}
                        onClick={(event) => event.stopPropagation()}
                      >
                        <MapPin size={11} aria-hidden="true" />
                        <span>Maps</span>
                      </a>
                      {isPinnedCallout && (
                        <button
                          type="button"
                          className="campus-svg-callout-close"
                          aria-label="Close building details"
                          onClick={(event) => {
                            event.stopPropagation()
                            setPinnedPopoverId(null)
                            onMapHoverLocation?.(null)
                          }}
                        >
                          <X size={12} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                  <strong className="campus-svg-callout-title">{calloutLoc.name}</strong>
                  <p className="campus-svg-callout-desc">{calloutLoc.description}</p>
                </div>
              </foreignObject>
              <path
                className={
                  calloutLayout.placement === 'below'
                    ? 'campus-svg-callout-tail campus-svg-callout-tail-up'
                    : 'campus-svg-callout-tail'
                }
                d={
                  calloutLayout.placement === 'above'
                    ? `M ${calloutLayout.pinX - 7} ${calloutLayout.boxY + CALLOUT_HEIGHT - 2} L ${calloutLayout.pinX} ${calloutLayout.pinY - 3} L ${calloutLayout.pinX + 7} ${calloutLayout.boxY + CALLOUT_HEIGHT - 2}`
                    : `M ${calloutLayout.pinX - 7} ${calloutLayout.boxY + 2} L ${calloutLayout.pinX} ${calloutLayout.pinY + 3} L ${calloutLayout.pinX + 7} ${calloutLayout.boxY + 2}`
                }
              />
              <line
                className="campus-svg-callout-seam"
                x1={calloutLayout.pinX - 6}
                y1={
                  calloutLayout.placement === 'above'
                    ? calloutLayout.boxY + CALLOUT_HEIGHT - 2.5
                    : calloutLayout.boxY + 2.5
                }
                x2={calloutLayout.pinX + 6}
                y2={
                  calloutLayout.placement === 'above'
                    ? calloutLayout.boxY + CALLOUT_HEIGHT - 2.5
                    : calloutLayout.boxY + 2.5
                }
              />
              <circle
                className="campus-svg-callout-dot"
                cx={calloutLayout.pinX}
                cy={calloutLayout.pinY}
                r="3.5"
              />
            </g>
          )}
        </svg>

        <div className="campus-svg-controls" role="group" aria-label="Map zoom controls">
          <button
            type="button"
            className="campus-svg-control-btn"
            aria-label="Zoom in"
            disabled={view.effectiveZoom >= MAX_ZOOM - 0.01}
            onClick={() => zoomAroundCenter(view.effectiveZoom + ZOOM_STEP)}
          >
            <Plus size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="campus-svg-control-btn"
            aria-label="Zoom out"
            disabled={view.effectiveZoom <= view.minZoom + 0.01}
            onClick={() => zoomAroundCenter(view.effectiveZoom - ZOOM_STEP)}
          >
            <Minus size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="campus-svg-control-btn"
            aria-label="Fit full map"
            disabled={view.effectiveZoom <= view.minZoom + 0.01}
            onClick={handleFitMap}
          >
            <Maximize2 size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={quickStripRef}
        className="campus-svg-quick-strip"
        role="group"
        aria-label="Quick jump to places"
      >
        {quickLocations.map((loc) => {
          const isSelected = loc.id === selected.id
          return (
            <button
              key={loc.id}
              type="button"
              data-location-id={loc.id}
              className={
                isSelected
                  ? 'campus-svg-quick-btn is-selected'
                  : 'campus-svg-quick-btn'
              }
              aria-pressed={isSelected}
              onClick={() => onSelectLocation(loc.id)}
            >
              <span className="campus-svg-quick-code">{loc.code}</span>
              <span className="campus-svg-quick-name">{loc.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
