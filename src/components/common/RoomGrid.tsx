import React, { useState } from 'react';
import { CircularMiniGauge } from './CircularMiniGauge';
import { useApp } from '../../context/AppContext';

export interface RoomItem {
  id: string;
  name: string;
  devices: number;
  pm25Val: number;
  pm25Status: string;
  pm25RingColor: string;
  co2Val: number;
  co2Status: string;
  co2RingColor: string;
}

export const RoomGrid: React.FC = () => {
  const { setActiveView, showToast } = useApp();

  const rooms: RoomItem[] = [
    {
      id: 'room-1',
      name: 'Room 1',
      devices: 16,
      pm25Val: 149,
      pm25Status: 'Unhealthy',
      pm25RingColor: '#EF4444', // Red
      co2Val: 79,
      co2Status: 'Average',
      co2RingColor: '#F59E0B', // Amber
    },
    {
      id: 'room-2',
      name: 'Room 2',
      devices: 16,
      pm25Val: 149,
      pm25Status: 'Moderate',
      pm25RingColor: '#EAB308', // Yellow
      co2Val: 79,
      co2Status: 'High',
      co2RingColor: '#EF4444', // Red
    },
    {
      id: 'room-3',
      name: 'Room 3',
      devices: 16,
      pm25Val: 149,
      pm25Status: 'Good',
      pm25RingColor: '#16A36A', // Green
      co2Val: 79,
      co2Status: 'High',
      co2RingColor: '#EF4444', // Red
    },
    {
      id: 'room-4',
      name: 'Room 4',
      devices: 16,
      pm25Val: 149,
      pm25Status: 'USG*',
      pm25RingColor: '#F97316', // Orange
      co2Val: 79,
      co2Status: 'Normal',
      co2RingColor: '#16A36A', // Green
    },
    {
      id: 'room-5',
      name: 'Room 5',
      devices: 16,
      pm25Val: 149,
      pm25Status: 'Hazardous',
      pm25RingColor: '#881337', // Dark Red
      co2Val: 79,
      co2Status: 'Normal',
      co2RingColor: '#16A36A', // Green
    },
    {
      id: 'room-6',
      name: 'Room 6',
      devices: 16,
      pm25Val: 149,
      pm25Status: 'Very Unhealthy',
      pm25RingColor: '#7E22CE', // Purple
      co2Val: 79,
      co2Status: 'Average',
      co2RingColor: '#EAB308', // Yellow
    },
  ];

  const handleRoomClick = (room: RoomItem) => {
    showToast(`${room.name}: Active filtration running`);
    setActiveView('indoor');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {rooms.map((room) => (
        <div
          key={room.id}
          onClick={() => handleRoomClick(room)}
          className="rounded-3xl bg-white dark:bg-[#161B19] hover:bg-[#F0F5F2] dark:hover:bg-[#1B221F] border border-[#E2ECE7] dark:border-[#212925] p-5 shadow-card transition-all cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          {/* Room Title & Device Count */}
          <div className="sm:w-28 shrink-0">
            <h4 className="text-base font-bold text-[#11231E] dark:text-white group-hover:text-[#16A36A] dark:group-hover:text-[#8AE18D] transition-colors">
              {room.name}
            </h4>
            <span className="text-xs text-[#5A6D64] dark:text-[#788880] font-medium block mt-0.5">
              {room.devices} devices
            </span>
          </div>

          {/* Dual Gauges */}
          <div className="flex-1 flex items-center justify-between sm:justify-end gap-6 sm:gap-8">
            <CircularMiniGauge
              value={room.pm25Val}
              label="Indoor PM 2.5"
              status={room.pm25Status}
              ringColor={room.pm25RingColor}
            />

            <CircularMiniGauge
              value={room.co2Val}
              label="CO₂"
              status={room.co2Status}
              ringColor={room.co2RingColor}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

