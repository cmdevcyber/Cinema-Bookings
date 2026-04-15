import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { MOVIE_DATA } from "@/lib/movie-data";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MonitorPlay } from "lucide-react";

interface SeatSelectionProps {
  selectedShowtime: { date: string; time: string } | null;
  selectedSeats: string[];
  onSeatsChange: (seats: string[]) => void;
}

const ROWS = 8;
const COLS = 10;
const MAX_SEATS = 8;

export default function SeatSelection({ selectedShowtime, selectedSeats, onSeatsChange }: SeatSelectionProps) {
  const [, setLocation] = useLocation();
  const [occupiedSeats, setOccupiedSeats] = useState<Set<string>>(new Set());

  // Generate random occupied seats on mount
  useEffect(() => {
    if (!selectedShowtime) {
      setLocation("/");
      return;
    }
    
    // Seed a pseudo-random occupation based on the showtime string so it's stable per session
    const seedStr = selectedShowtime.date + selectedShowtime.time;
    let seed = 0;
    for(let i=0; i<seedStr.length; i++) seed += seedStr.charCodeAt(i);
    
    const occupied = new Set<string>();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const seatId = `${String.fromCharCode(65 + r)}${c + 1}`;
        // ~30% occupied, using basic pseudo-random
        if ((Math.sin(seed++) * 10000) % 1 > 0.7) {
          occupied.add(seatId);
        }
      }
    }
    setOccupiedSeats(occupied);
  }, [selectedShowtime, setLocation]);

  const handleSeatClick = (seatId: string) => {
    if (occupiedSeats.has(seatId)) return;
    
    if (selectedSeats.includes(seatId)) {
      onSeatsChange(selectedSeats.filter(s => s !== seatId));
    } else {
      if (selectedSeats.length >= MAX_SEATS) return; // limit reached
      onSeatsChange([...selectedSeats, seatId]);
    }
  };

  const renderSeatGrid = () => {
    const grid = [];
    for (let r = 0; r < ROWS; r++) {
      const rowLetter = String.fromCharCode(65 + r);
      const rowSeats = [];
      for (let c = 0; c < COLS; c++) {
        const seatId = `${rowLetter}${c + 1}`;
        const isOccupied = occupiedSeats.has(seatId);
        const isSelected = selectedSeats.includes(seatId);
        
        let stateClass = "bg-secondary text-secondary-foreground border-white/10 hover:border-primary/50 cursor-pointer";
        if (isOccupied) {
          stateClass = "bg-muted text-muted-foreground/30 border-transparent cursor-not-allowed opacity-50";
        } else if (isSelected) {
          stateClass = "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(245,166,35,0.4)]";
        }

        rowSeats.push(
          <button
            key={seatId}
            data-testid={`seat-${seatId}`}
            onClick={() => handleSeatClick(seatId)}
            disabled={isOccupied}
            className={`w-8 h-8 md:w-10 md:h-10 rounded-t-lg rounded-b-sm text-xs font-semibold border transition-all duration-200 flex items-center justify-center ${stateClass}`}
            aria-label={`Seat ${seatId} ${isOccupied ? 'Occupied' : isSelected ? 'Selected' : 'Available'}`}
          >
            {/* Show letter/num only on hover or selected to keep it clean */}
            <span className={isSelected || isOccupied ? "opacity-100" : "opacity-0 hover:opacity-100 transition-opacity"}>
              {c+1}
            </span>
          </button>
        );
      }
      grid.push(
        <div key={rowLetter} className="flex justify-center gap-2 md:gap-4 items-center">
          <span className="w-6 text-center text-white/40 font-mono font-medium text-sm">{rowLetter}</span>
          <div className="flex gap-2 md:gap-3">
            {/* Split seats with a generic aisle in the middle */}
            <div className="flex gap-1.5 md:gap-2">{rowSeats.slice(0, 5)}</div>
            <div className="w-4 md:w-8" /> {/* Aisle */}
            <div className="flex gap-1.5 md:gap-2">{rowSeats.slice(5, 10)}</div>
          </div>
          <span className="w-6 text-center text-white/40 font-mono font-medium text-sm">{rowLetter}</span>
        </div>
      );
    }
    return grid;
  };

  const totalPrice = selectedSeats.length * MOVIE_DATA.ticketPrice;

  return (
    <div className="min-h-screen pb-32 pt-8 px-4 flex flex-col">
      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Movie
          </button>
          <div className="text-right">
            <h1 className="text-xl font-bold text-white">{MOVIE_DATA.title}</h1>
            <p className="text-primary text-sm">{selectedShowtime?.date} • {selectedShowtime?.time}</p>
          </div>
        </div>

        {/* Screen */}
        <div className="mb-16 mt-8 relative">
          <div className="w-3/4 mx-auto h-2 bg-primary/30 rounded-full blur-[2px]" />
          <div className="w-full h-12 bg-gradient-to-b from-primary/10 to-transparent -mt-1" style={{ transform: "perspective(100px) rotateX(10deg)" }} />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 text-white/30 flex items-center gap-2 text-sm uppercase tracking-[0.3em]">
            <MonitorPlay className="w-4 h-4" /> Screen
          </div>
        </div>

        {/* Seat Grid */}
        <div className="flex-1 flex flex-col items-center justify-center space-y-3 mb-12 overflow-x-auto pb-4">
          {renderSeatGrid()}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-8 mb-12 pb-12 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-t-sm bg-secondary border border-white/10" />
            <span className="text-sm text-white/60">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-t-sm bg-primary shadow-[0_0_10px_rgba(245,166,35,0.4)]" />
            <span className="text-sm text-white">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-t-sm bg-muted opacity-50" />
            <span className="text-sm text-white/60">Occupied</span>
          </div>
        </div>
        
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-background/80 backdrop-blur-xl border-t border-white/10 p-4 md:p-6 z-50">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            {selectedSeats.length > 0 ? (
              <div className="flex items-center gap-4">
                <span className="text-white/80">
                  <span className="text-2xl font-bold text-white">{selectedSeats.length}</span> / {MAX_SEATS} seats
                </span>
                <span className="text-white/30">|</span>
                <span className="text-primary font-mono text-sm">{selectedSeats.join(", ")}</span>
              </div>
            ) : (
              <span className="text-white/50">Select your seats (Max {MAX_SEATS})</span>
            )}
          </div>
          
          <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
            <div className="text-right">
              <p className="text-sm text-white/50 mb-1">Total</p>
              <p className="text-2xl font-bold text-white">${totalPrice.toFixed(2)}</p>
            </div>
            <Button 
              size="lg"
              data-testid="btn-continue"
              onClick={() => setLocation("/checkout")}
              disabled={selectedSeats.length === 0}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 shadow-[0_0_20px_rgba(245,166,35,0.2)] disabled:shadow-none"
            >
              Continue to Checkout
            </Button>
          </div>
        </div>
      </div>

    </div>
  );
}
