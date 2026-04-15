import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { MOVIE_DATA } from "@/lib/movie-data";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MonitorPlay } from "lucide-react";

interface SeatSelectionProps {
  selectedShowtime: { date: string; time: string } | null;
  selectedSeats: string[];
  onSeatsChange: (seats: string[]) => void;
}

const MAX_SEATS = 10;

const SEAT_CATEGORIES = [
  {
    label: "PREMIUM",
    rowLabel: "A",
    seats: ["A1", "A2", "A3", "A4", "A5"],
    price: 18.99,
    color: "premium",
  },
  {
    label: "GOLD",
    rowLabel: "B",
    seats: ["B1", "B2", "B3", "B4", "B5"],
    price: 14.99,
    color: "gold",
  },
];

const PRE_OCCUPIED: Record<string, string[]> = {
  default: ["A2", "A4", "B1", "B3"],
};

export default function SeatSelection({ selectedShowtime, selectedSeats, onSeatsChange }: SeatSelectionProps) {
  const [, setLocation] = useLocation();
  const [occupiedSeats, setOccupiedSeats] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!selectedShowtime) {
      setLocation("/");
      return;
    }
    setOccupiedSeats(new Set(PRE_OCCUPIED.default));
  }, [selectedShowtime, setLocation]);

  const handleSeatClick = (seatId: string) => {
    if (occupiedSeats.has(seatId)) return;
    if (selectedSeats.includes(seatId)) {
      onSeatsChange(selectedSeats.filter((s) => s !== seatId));
    } else {
      if (selectedSeats.length >= MAX_SEATS) return;
      onSeatsChange([...selectedSeats, seatId]);
    }
  };

  const getPriceForSeat = (seatId: string) => {
    const category = SEAT_CATEGORIES.find((cat) => cat.seats.includes(seatId));
    return category ? category.price : MOVIE_DATA.ticketPrice;
  };

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + getPriceForSeat(seat), 0);

  return (
    <div className="min-h-screen pb-36 pt-8 px-4 flex flex-col">
      <div className="max-w-2xl mx-auto w-full flex-1 flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <button
            data-testid="btn-back"
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <div className="text-right">
            <h1 className="text-lg font-bold text-white">{MOVIE_DATA.title}</h1>
            <p className="text-primary text-sm">{selectedShowtime?.date} &bull; {selectedShowtime?.time}</p>
          </div>
        </div>

        {/* Screen */}
        <div className="mb-14 mt-4 relative flex flex-col items-center">
          <div className="w-4/5 h-[3px] bg-gradient-to-r from-transparent via-primary/70 to-transparent rounded-full blur-[1px]" />
          <div className="w-full h-10 bg-gradient-to-b from-primary/10 to-transparent -mt-1 rounded-t-[60%]" />
          <div className="flex items-center gap-2 text-white/30 text-xs uppercase tracking-[0.3em] mt-1">
            <MonitorPlay className="w-3 h-3" /> Screen this way
          </div>
        </div>

        {/* Seat Categories */}
        <div className="flex flex-col gap-10">
          {SEAT_CATEGORIES.map((category) => (
            <div key={category.label}>
              {/* Category label */}
              <div className="flex items-center justify-between mb-3 px-1">
                <span
                  className={`text-xs font-bold tracking-widest uppercase ${
                    category.color === "premium" ? "text-amber-400" : "text-yellow-200/70"
                  }`}
                >
                  {category.label}
                </span>
                <span className="text-xs text-white/40 font-mono">Rs. {category.price.toFixed(2)}</span>
              </div>

              {/* Row label + seats */}
              <div className="flex items-center justify-center gap-3">
                <span className="w-5 text-center text-white/30 font-mono text-sm">{category.rowLabel}</span>

                <div className="flex gap-3 flex-wrap justify-center">
                  {category.seats.map((seatId) => {
                    const isOccupied = occupiedSeats.has(seatId);
                    const isSelected = selectedSeats.includes(seatId);
                    const seatNum = seatId.slice(1);

                    let seatClass =
                      "w-11 h-11 rounded-t-lg rounded-b-sm text-xs font-bold border transition-all duration-150 flex flex-col items-center justify-center gap-0.5 cursor-pointer ";

                    if (isOccupied) {
                      seatClass +=
                        "bg-white/5 border-white/10 text-white/20 cursor-not-allowed";
                    } else if (isSelected) {
                      seatClass +=
                        category.color === "premium"
                          ? "bg-amber-400 border-amber-300 text-black shadow-[0_0_18px_rgba(251,191,36,0.5)]"
                          : "bg-yellow-200 border-yellow-100 text-black shadow-[0_0_14px_rgba(254,240,138,0.4)]";
                    } else {
                      seatClass +=
                        category.color === "premium"
                          ? "bg-amber-950/60 border-amber-400/30 text-amber-300/80 hover:border-amber-400/70 hover:bg-amber-900/60"
                          : "bg-yellow-950/40 border-yellow-200/20 text-yellow-100/60 hover:border-yellow-200/50 hover:bg-yellow-900/30";
                    }

                    return (
                      <button
                        key={seatId}
                        data-testid={`seat-${seatId}`}
                        onClick={() => handleSeatClick(seatId)}
                        disabled={isOccupied}
                        aria-label={`Seat ${seatId} ${isOccupied ? "Occupied" : isSelected ? "Selected" : "Available"}`}
                        className={seatClass}
                      >
                        <span className="leading-none text-[11px]">{category.rowLabel}</span>
                        <span className="leading-none font-mono">{seatNum}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="w-5 text-center text-white/30 font-mono text-sm">{category.rowLabel}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-8 mt-14 pt-8 border-t border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-t-sm bg-amber-950/60 border border-amber-400/30" />
            <span className="text-xs text-white/50">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-t-sm bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
            <span className="text-xs text-white">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-t-sm bg-white/5 border border-white/10" />
            <span className="text-xs text-white/50">Occupied</span>
          </div>
        </div>

      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-background/90 backdrop-blur-xl border-t border-white/10 p-4 md:p-5 z-50">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          <div>
            {selectedSeats.length > 0 ? (
              <div>
                <p className="text-white/50 text-xs mb-0.5">{selectedSeats.length} seat{selectedSeats.length > 1 ? "s" : ""} selected</p>
                <p className="text-white/70 text-sm font-mono">{selectedSeats.join(", ")}</p>
              </div>
            ) : (
              <p className="text-white/40 text-sm">Select up to {MAX_SEATS} seats</p>
            )}
          </div>

          <div className="flex items-center gap-5">
            <div className="text-right">
              <p className="text-xs text-white/40 mb-0.5">Total</p>
              <p className="text-xl font-bold text-white">Rs. {totalPrice.toFixed(2)}</p>
            </div>
            <Button
              size="lg"
              data-testid="btn-continue"
              onClick={() => setLocation("/checkout")}
              disabled={selectedSeats.length === 0}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-7 shadow-[0_0_20px_rgba(245,166,35,0.25)] disabled:shadow-none"
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
