import React, { useEffect, useState } from 'react';
import { Booking } from '../types';
import { MapPin, Navigation as NavIcon, Compass, Truck, Timer, Radio, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface TrackingTrackerProps {
  booking: Booking;
}

export const TrackingTracker: React.FC<TrackingTrackerProps> = ({ booking }) => {
  const { trackingRoute, trackingIndex, gpsLocation, itemName } = booking;
  const currentCoords = trackingRoute[trackingIndex] || gpsLocation;
  const destinationCoords = trackingRoute[trackingRoute.length - 1];

  const totalPoints = trackingRoute.length;
  const progressPercent = Math.min(100, Math.round((trackingIndex / (totalPoints - 1)) * 100));

  // Compute distance and ETA estimates
  const pointsRemaining = totalPoints - 1 - trackingIndex;
  const distanceRemaining = parseFloat((pointsRemaining * 0.7).toFixed(1)); // ~0.7 km per grid node
  const etaMinutes = Math.ceil(pointsRemaining * 1.5); // ~1.5 minutes per grid node

  // Status logs
  const getLogStatus = () => {
    if (trackingIndex === 0) return 'Kurir sedang memuat alat di hub terdekat.';
    if (trackingIndex === totalPoints - 1) return 'Kurir telah tiba! Menyerahterimakan alat ke Anda.';
    if (progressPercent > 70) return 'Kurir memasuki area perumahan Anda.';
    if (progressPercent > 40) return 'Kurir sedang berkendara di jalan protokol.';
    return 'Kurir telah berangkat membawa unit alat Anda.';
  };

  // Convert coordinate points to clean SVG viewport boundaries (e.g. width 400, height 260)
  // Let's find min/max values to fit the coordinates into our SVG canvas dynamically
  const lats = trackingRoute.map(p => p.lat);
  const lngs = trackingRoute.map(p => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  const getSvgCoords = (lat: number, lng: number) => {
    // Standard padding
    const padding = 30;
    const width = 360;
    const height = 180;

    // Linear mapping
    const x = padding + ((lng - minLng) / (maxLng - minLng || 1)) * (width - 2 * padding);
    // Invert lat because SVG (0,0) is top-left but higher latitude is up
    const y = padding + (1 - (lat - minLat) / (maxLat - minLat || 1)) * (height - 2 * padding);

    return { x, y };
  };

  const startSvg = getSvgCoords(trackingRoute[0].lat, trackingRoute[0].lng);
  const destSvg = getSvgCoords(destinationCoords.lat, destinationCoords.lng);
  const curSvg = getSvgCoords(currentCoords.lat, currentCoords.lng);

  return (
    <div className="bg-[#1E1F22] border border-gray-800 rounded-3xl p-5 md:p-6 space-y-6">
      
      {/* Title with live radar pulsing beacon */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#80FF56] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#80FF56]"></span>
          </div>
          <div>
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-tight">Pelacakan Real-time GPS</h4>
            <p className="text-[10px] text-gray-400 font-mono">P2P SECURE SHIPMENT SYSTEM</p>
          </div>
        </div>
        <span className="bg-[#7F56FF]/10 text-[#7F56FF] border border-[#7F56FF]/20 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase">
          AXA INSURED
        </span>
      </div>

      {/* Grid Canvas Simulated Map (using SVG) */}
      <div className="relative bg-black/40 border border-gray-800 rounded-2xl p-4 overflow-hidden h-[200px] flex items-center justify-center">
        {/* Glowing Matrix Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-85" />
        
        {/* SVG Route Pathing */}
        <svg className="w-full h-full absolute inset-0 z-10" viewBox="0 0 360 180" preserveAspectRatio="none">
          {/* Reference Street Lines Mock */}
          <line x1="10" y1="50" x2="350" y2="50" stroke="#222" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="10" y1="120" x2="350" y2="120" stroke="#222" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="100" y1="10" x2="100" y2="170" stroke="#222" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="260" y1="10" x2="260" y2="170" stroke="#222" strokeWidth="1" strokeDasharray="3 3" />

          {/* Complete Path Route */}
          <path
            d={`M ${trackingRoute.map(p => {
              const { x, y } = getSvgCoords(p.lat, p.lng);
              return `${x} ${y}`;
            }).join(' L ')}`}
            fill="none"
            stroke="#7F56FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-45"
          />

          {/* Shorter Traveled Path (Lime Green) */}
          {trackingIndex > 0 && (
            <path
              d={`M ${trackingRoute.slice(0, trackingIndex + 1).map(p => {
                const { x, y } = getSvgCoords(p.lat, p.lng);
                return `${x} ${y}`;
              }).join(' L ')}`}
              fill="none"
              stroke="#80FF56"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-[0_0_4px_#80FF56]"
            />
          )}

          {/* Start Pin */}
          <g transform={`translate(${startSvg.x}, ${startSvg.y})`}>
            <circle r="6" fill="#7F56FF" />
            <circle r="10" fill="none" stroke="#7F56FF" strokeWidth="1" className="animate-ping" style={{ animationDuration: '3s' }} />
          </g>

          {/* Destination Pin */}
          <g transform={`translate(${destSvg.x}, ${destSvg.y})`}>
            <circle r="6" fill="#EF4444" />
            <polygon points="-5,-12 5,-12 0,-3" fill="#EF4444" />
          </g>

          {/* Dynamic Moving Courier */}
          <g transform={`translate(${curSvg.x}, ${curSvg.y})`}>
            <circle r="10" fill="#80FF56" className="opacity-20 animate-ping" />
            <circle r="6" fill="#80FF56" className="drop-shadow-[0_0_3px_#80FF56]" />
            <path d="M-4,-4 L4,4 M4,-4 L-4,4" stroke="#1E1F22" strokeWidth="1.5" />
          </g>
        </svg>

        {/* Labels overlay */}
        <div className="absolute top-3 left-4 z-20 bg-black/60 border border-gray-800 px-2 py-0.5 rounded text-[8px] font-mono text-gray-400">
          START: HUB MENTENG
        </div>
        <div className="absolute bottom-3 right-4 z-20 bg-black/60 border border-gray-800 px-2 py-0.5 rounded text-[8px] font-mono text-red-400">
          TUJUAN: RUMAH ANDI
        </div>
      </div>

      {/* Telemetry readouts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-black/20 border border-gray-800 p-4 rounded-2xl">
        <div className="space-y-0.5 text-center sm:text-left">
          <span className="text-[9px] text-gray-500 font-sans flex items-center justify-center sm:justify-start">
            <Compass className="h-3 w-3 text-[#7F56FF] mr-1" /> LATITUDE
          </span>
          <span className="text-xs font-mono font-bold text-white block">
            {currentCoords.lat.toFixed(6)}
          </span>
        </div>

        <div className="space-y-0.5 text-center sm:text-left">
          <span className="text-[9px] text-gray-500 font-sans flex items-center justify-center sm:justify-start">
            <Compass className="h-3 w-3 text-[#7F56FF] mr-1" /> LONGITUDE
          </span>
          <span className="text-xs font-mono font-bold text-white block">
            {currentCoords.lng.toFixed(6)}
          </span>
        </div>

        <div className="space-y-0.5 text-center sm:text-left border-t sm:border-t-0 sm:border-l border-gray-800/80 pt-2 sm:pt-0 sm:pl-3">
          <span className="text-[9px] text-gray-500 font-sans flex items-center justify-center sm:justify-start">
            <Truck className="h-3 w-3 text-[#80FF56] mr-1" /> KECEPATAN
          </span>
          <span className="text-xs font-mono font-bold text-[#80FF56] block">
            {gpsLocation.speed} km/h
          </span>
        </div>

        <div className="space-y-0.5 text-center sm:text-left border-t sm:border-t-0 sm:border-l border-gray-800/80 pt-2 sm:pt-0 sm:pl-3">
          <span className="text-[9px] text-gray-500 font-sans flex items-center justify-center sm:justify-start">
            <Timer className="h-3 w-3 text-[#80FF56] mr-1" /> JARAK / ETA
          </span>
          <span className="text-xs font-mono font-bold text-white block">
            {trackingIndex === totalPoints - 1 ? (
              <span className="text-[#80FF56]">Selesai</span>
            ) : (
              `${distanceRemaining} km / ${etaMinutes} m`
            )}
          </span>
        </div>
      </div>

      {/* Progress timeline bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-[10px] font-mono">
          <span className="text-gray-400">Progres Pengiriman</span>
          <span className="text-[#80FF56] font-bold">{progressPercent}%</span>
        </div>
        <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden border border-gray-800">
          <div
            className="bg-gradient-to-r from-[#7F56FF] to-[#80FF56] h-full rounded-full transition-all duration-1000"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Driver Log message */}
      <div className="bg-[#7F56FF]/5 border border-[#7F56FF]/15 p-3.5 rounded-2xl flex items-start space-x-2.5">
        <Radio className="h-4 w-4 text-[#7F56FF] shrink-0 mt-0.5 animate-pulse" />
        <div className="space-y-0.5">
          <span className="text-[9px] font-mono font-bold text-[#7F56FF] uppercase">Live Delivery Log</span>
          <p className="text-xs text-gray-300 font-sans leading-relaxed">
            {getLogStatus()}
          </p>
        </div>
      </div>

    </div>
  );
};
