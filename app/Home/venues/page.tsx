"use client";

import { useState } from "react";
import Slots from "../../components/Slots";
import Mycalender from "../../components/Calender";
import Slotcatalog from "../../components/Slotcatalog";

// MUI
import { InputLabel, MenuItem, FormControl, Select } from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";
import Link from "next/link";

export default function Venus() {
  const [court, setCourt] = useState("");
  const [date, setDate] = useState<Date | null>(new Date());

  const handleChange = (event: SelectChangeEvent) =>
    setCourt(event.target.value);
  const changeSelectedDate = (value: Date | null) => setDate(value);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        {/* pieces */}
        <div className="m-4">
          <Link href={"/"}>Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link href={"/venus"} className="text-green-500 font-medium">
            Venus
          </Link>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
          Book Your Slot
        </h1>
        <p className="text-gray-500 mt-2">
          Choose your preferred court and schedule
        </p>
      </div>

      {/* Main Layout */}
      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LEFT SIDE */}
        <div className="flex flex-col gap-6">
          {/* Court Selection */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow">
            <p className="text-sm text-gray-500 mb-3">Court / Zone</p>
            <FormControl fullWidth>
              <InputLabel>Court</InputLabel>
              <Select
                value={court}
                onChange={handleChange}
                label="Court"
                sx={{
                  borderRadius: "12px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#e5e7eb",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#22c55e",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#22c55e",
                  },
                }}
              >
                <MenuItem value={20}>Court 1</MenuItem>
                <MenuItem value={21}>Court 2</MenuItem>
                <MenuItem value={22}>Court 3</MenuItem>
              </Select>
            </FormControl>
          </div>

          {/* Calendar */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow ">
            <Mycalender onchagedate={changeSelectedDate} selecteddate={date} />
          </div>

          {/* Slot Legend */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow">
            <Slotcatalog />
          </div>
        </div>

        {/* RIGHT SIDE (Slots) */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow">
          <Slots selecteddate={date} />
        </div>
      </main>
    </div>
  );
}
