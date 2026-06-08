/**
 * MapView — Leaflet map with marker clustering for obras
 *
 * Architecture notes:
 * - react-leaflet provides the MapContainer and TileLayer declaratively
 * - leaflet.markercluster is added imperatively via useMap() hook because
 *   there is no official react-leaflet integration; we manage the cluster
 *   layer lifecycle with useEffect + cleanup.
 * - Custom SVG DivIcons replace default Leaflet icons for IEC-color coding.
 * - chunkedLoading renders 20k+ markers in batches to keep UI responsive.
 * - When an obra is selected, we flyTo its coords and update its icon.
 */

import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, ZoomControl, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import 'leaflet.markercluster/dist/MarkerCluster.Default.css'
import { useAppStore } from '../../store/appStore'
import type { ObraListItem } from '../../types/api'
import { getIecColor } from '../../utils/formatters'

const MACAE_CENTER: L.LatLngTuple = [-22.3765, -41.7869]
const MACAE_ZOOM = 13

// ── SVG DivIcon factory ─────────────────────────────────────────────────────
function createMarkerIcon(color: string, isSelected = false): L.DivIcon {
  const size = isSelected ? 36 : 28

  const svg = isSelected
    ? // Shield with checkmark for selected
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 36 36">
        <path d="M18 2 L32 8 L32 20 Q32 30 18 34 Q4 30 4 20 L4 8 Z"
          fill="${color}" stroke="white" stroke-width="2"/>
        <path d="M12 18 L16 22 L24 14" stroke="white" stroke-width="2.5"
          stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>`
    : // Warning triangle for normal markers
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 28 28">
        <path d="M14 2 L26 24 L2 24 Z" fill="${color}" stroke="white" stroke-width="1.5"/>
        <path d="M14 9 L14 16" stroke="white" stroke-width="2" stroke-linecap="round"/>
        <circle cx="14" cy="20.5" r="1.2" fill="white"/>
      </svg>`

  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
  })
}

// ── Inner controller — runs inside MapContainer context ─────────────────────
function MapController({ obras }: { obras: ObraListItem[] }) {
  const map = useMap()
  const setSelectedObraId = useAppStore((s) => s.setSelectedObraId)
  const setPanelMode = useAppStore((s) => s.setPanelMode)
  const selectedObraId = useAppStore((s) => s.selectedObraId)

  // Refs survive re-renders without triggering effects
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const clusterRef = useRef<any>(null)
  const markerMapRef = useRef<Map<string, L.Marker>>(new Map())

  // Rebuild cluster when obras list changes
  useEffect(() => {
    if (clusterRef.current) map.removeLayer(clusterRef.current)

    const withCoords = obras.filter((o) => o.latitude !== null && o.longitude !== null)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const cluster = (L as any).markerClusterGroup({
      chunkedLoading: true,       // batch-renders markers to keep UI responsive
      maxClusterRadius: 60,
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
    })

    const newMarkerMap = new Map<string, L.Marker>()

    withCoords.forEach((obra) => {
      const color = getIecColor(obra.iec_score)
      const marker = L.marker([obra.latitude!, obra.longitude!], {
        icon: createMarkerIcon(color, obra.id === selectedObraId),
      })

      marker.on('click', () => {
        setSelectedObraId(obra.id)
        setPanelMode('summary')
        map.flyTo([obra.latitude!, obra.longitude!], 16, { duration: 0.8 })
      })

      marker.bindTooltip(obra.nome, {
        permanent: false,
        direction: 'top',
        className: 'obra-tooltip',
        offset: [0, -20],
      })

      cluster.addLayer(marker)
      newMarkerMap.set(obra.id, marker)
    })

    map.addLayer(cluster)
    clusterRef.current = cluster
    markerMapRef.current = newMarkerMap

    return () => {
      if (clusterRef.current) map.removeLayer(clusterRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [obras, map])

  // Update icon of selected/deselected markers without rebuilding cluster
  useEffect(() => {
    markerMapRef.current.forEach((marker, obraId) => {
      const obra = obras.find((o) => o.id === obraId)
      if (!obra) return
      marker.setIcon(createMarkerIcon(getIecColor(obra.iec_score), obraId === selectedObraId))
    })

    if (selectedObraId) {
      const obra = obras.find((o) => o.id === selectedObraId)
      if (obra?.latitude && obra?.longitude) {
        map.flyTo([obra.latitude, obra.longitude], 16, { duration: 0.8 })
      }
    }
  }, [selectedObraId, obras, map])

  return null
}

// ── Main export ──────────────────────────────────────────────────────────────
export default function MapView() {
  const obras = useAppStore((s) => s.obras)
  const darkMode = useAppStore((s) => s.darkMode)

  const tileUrl = darkMode
    ? 'https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png'
    : 'https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png'

  return (
    <div
      className="map-container"
      role="application"
      aria-label="Mapa interativo de obras públicas de Macaé"
    >
      <MapContainer
        center={MACAE_CENTER}
        zoom={MACAE_ZOOM}
        zoomControl={false}
        style={{ width: '100%', height: '100%' }}
        preferCanvas
      >
        <TileLayer
          url={tileUrl}
          attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a> &copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
        />
        <ZoomControl position="bottomright" />
        <MapController obras={obras} />
      </MapContainer>
    </div>
  )
}
