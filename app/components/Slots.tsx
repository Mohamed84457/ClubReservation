"use client";

import { useState } from "react";
// helpers
import {
  minutesToTime,
  timeToMinutes,
  minutesToAmPm,
} from "../helpers/methods";
// interfaces
import { ApiResponse } from "../utils/interfaces";
// components
import { buildSlots } from "./Buildingslot";
import Slot from "./Slot";

export default function Slots({ selecteddate }: { selecteddate: Date | null }) {
  const [selectedSlot, setSelectedSlot] = useState<string[]>([]);

  const times = selectedSlot.map(timeToMinutes);
  const minTime = times.length ? Math.min(...times) : null;
  const maxTime = times.length ? Math.max(...times) : null;

  const mintimeampm = minutesToAmPm(minTime!).replace(" ", " ");

  const maxtimeampm = minutesToAmPm(maxTime! + 30);

  const handleSelectedSlot = (slotTime: string) => {
    setSelectedSlot((prev) => {
      const newTime = timeToMinutes(slotTime);
      const times = prev.map(timeToMinutes);
      const minTime = Math.min(...times);
      const maxTime = Math.max(...times);

      // 🔴 REMOVE
      if (prev.includes(slotTime)) {
        if (newTime === minTime || newTime === maxTime) {
          return prev.filter((slot) => slot !== slotTime);
        }
        return prev;
      }

      // 🟢 ADD
      if (prev.length === 0) return [slotTime];
      if (newTime === maxTime + 30) return [...prev, slotTime];
      if (newTime === minTime - 30) return [slotTime, ...prev];

      return prev;
    });
  };

  const isSelected = (slotTime: string) => selectedSlot.includes(slotTime);

  // Mock API
  const apiData: ApiResponse = {
    date: "2026-03-20",
    openingHours: { start: "10:00", end: "23:00" },
    slotDuration: 30,
    reservations: [
      {
        id: "1",
        startTime: "10:00",
        endTime: "11:30",
        state: "Maintained",
        courtId: 1,
        name: "medo",
        phoneNUmber: "0129738",
      },
      {
        id: "2",
        startTime: "15:00",
        endTime: "16:00",
        state: "Booked",
        courtId: 1,
        name: "medo",
        phoneNUmber: "0129738",
      },
    ],
  };

  const slots = buildSlots(apiData);

  return (
    <div className="min-h-screen  p-4 md:p-8">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold">
          {selecteddate ? selecteddate.toDateString() : "Select a date"}
        </h2>
        <p className="text-sm text-gray-400">
          Choose your time range (30 min slots)
        </p>
        <hr className=" mt-3 text-gray-400"/>
      </div>
      

      {/* Slots Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-8">
        {slots.map((slot) => (
          <Slot
            key={slot.id}
            time={slot.time}
            isavailable={slot.available}
            isselected={isSelected(slot.time)}
            state={slot.state}
            onClick={() => slot.available && handleSelectedSlot(slot.time)}
          />
        ))}
      </div>

      {/* Bottom Sticky Summary */}
      <div className="sticky bottom-4">
        <div className="bg-zinc-800/90 backdrop-blur-lg border border-zinc-700 rounded-2xl p-4 shadow-xl flex items-center justify-between">
          {/* Time Range */}
          <div>
            {selectedSlot.length === 0 ? (
              <p className="text-gray-400 text-sm">No slot selected</p>
            ) : (
              <div>
                <p className="text-sm text-gray-400">Selected Time</p>
                <p className="font-semibold text-lg text-green-400">
                  {mintimeampm}- {maxtimeampm}
                </p>
              </div>
            )}
          </div>

          {/* Button */}
          <button
            onClick={() => {
              console.log("Confirmed Slots:", {
                reservationdate:selecteddate,
                start: mintimeampm,
                end: maxtimeampm,
              });
            }}
            disabled={selectedSlot.length === 0}
            className={`px-5 py-2 rounded-xl font-semibold transition  ${
              selectedSlot.length === 0
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 cursor-pointer"
            }`}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
