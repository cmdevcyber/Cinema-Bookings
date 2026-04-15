import React, { useState } from "react";
import { useLocation } from "wouter";
import { MOVIE_DATA } from "@/lib/movie-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Ticket, CheckCircle2, Calendar, MapPin, Clock } from "lucide-react";
import posterImage from "@/assets/images/poster.png";

interface CheckoutProps {
  selectedShowtime: { date: string; time: string } | null;
  selectedSeats: string[];
  onReset: () => void;
}

export default function Checkout({ selectedShowtime, selectedSeats, onReset }: CheckoutProps) {
  const [, setLocation] = useLocation();
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingId, setBookingId] = useState("");

  if (!selectedShowtime || selectedSeats.length === 0) {
    setLocation("/");
    return null;
  }

  const SEAT_PRICES: Record<string, number> = { A: 18.99, B: 14.99 };
  const getPriceForSeat = (seatId: string) => SEAT_PRICES[seatId[0]] ?? MOVIE_DATA.ticketPrice;
  const totalPrice = selectedSeats.reduce((sum, seat) => sum + getPriceForSeat(seat), 0);
  const taxes = totalPrice * 0.08; // 8% fake tax
  const finalTotal = totalPrice + taxes;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate fake booking ID
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let randomStr = '';
    for (let i = 0; i < 5; i++) {
      randomStr += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setBookingId(`CB-2026-${randomStr}`);
    setIsConfirmed(true);
  };

  const handleReturnHome = () => {
    onReset();
    setLocation("/");
  };

  if (isConfirmed) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-card border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="flex flex-col items-center text-center space-y-6 relative z-10">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Booking Confirmed!</h1>
              <p className="text-white/60">Your tickets have been sent to your email.</p>
            </div>

            <div className="w-full bg-background rounded-xl p-6 border border-white/5 space-y-4 text-left">
              <p className="text-sm text-white/40 uppercase tracking-wider font-medium">Booking ID</p>
              <p className="text-2xl font-mono font-bold text-primary tracking-widest">{bookingId}</p>
              
              <div className="h-px w-full bg-white/10 my-4" />
              
              <div className="space-y-3">
                <p className="text-white font-medium">{MOVIE_DATA.title}</p>
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <Calendar className="w-4 h-4" /> {selectedShowtime.date}
                </div>
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <Clock className="w-4 h-4" /> {selectedShowtime.time}
                </div>
                <div className="flex items-start gap-2 text-sm text-white/60">
                  <Ticket className="w-4 h-4 mt-0.5" /> 
                  <span>Seats: <span className="text-white">{selectedSeats.join(", ")}</span></span>
                </div>
              </div>
            </div>

            <Button 
              data-testid="btn-return-home"
              onClick={handleReturnHome}
              className="w-full py-6 mt-4"
              variant="outline"
            >
              Return to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-8 pb-24 px-4">
      <div className="max-w-5xl mx-auto">
        
        <button 
          onClick={() => setLocation("/seats")}
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Seats
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* Form Section */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Checkout</h1>
              <p className="text-white/60">Enter your details to receive your tickets.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-card/30 p-8 rounded-2xl border border-white/5">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white/80">Full Name</Label>
                <Input 
                  id="name" 
                  required 
                  placeholder="John Doe"
                  className="bg-background border-white/10 focus-visible:ring-primary h-12 text-lg"
                  data-testid="input-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white/80">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  required 
                  placeholder="john@example.com"
                  className="bg-background border-white/10 focus-visible:ring-primary h-12 text-lg"
                  data-testid="input-email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-white/80">Phone Number (Optional)</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  placeholder="+1 (555) 000-0000"
                  className="bg-background border-white/10 focus-visible:ring-primary h-12 text-lg"
                  data-testid="input-phone"
                />
              </div>

              <Button 
                type="submit"
                data-testid="btn-pay"
                className="w-full py-6 mt-4 text-lg font-bold shadow-[0_0_20px_rgba(245,166,35,0.15)]"
              >
                Pay ${finalTotal.toFixed(2)}
              </Button>
            </form>
          </div>

          {/* Summary Section */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-white/10 rounded-2xl overflow-hidden sticky top-8 shadow-2xl">
              <div className="h-32 w-full relative">
                <img src={posterImage} alt="Movie" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>
              
              <div className="p-6 relative -mt-12">
                <h3 className="text-xl font-bold text-white mb-6 drop-shadow-md">{MOVIE_DATA.title}</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-white/70">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span>{selectedShowtime.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70">
                    <Clock className="w-5 h-5 text-primary" />
                    <span>{selectedShowtime.time}</span>
                  </div>
                  <div className="flex items-start gap-3 text-white/70">
                    <Ticket className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <span className="block mb-1">{selectedSeats.length} Tickets</span>
                      <span className="text-sm font-mono text-white/50">{selectedSeats.join(", ")}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-6 border-t border-white/10 text-sm">
                  <div className="flex justify-between text-white/60">
                    <span>Tickets ({selectedSeats.length} × ${MOVIE_DATA.ticketPrice})</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Taxes & Fees</span>
                    <span>${taxes.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-white pt-3 border-t border-white/10 mt-3">
                    <span>Total</span>
                    <span className="text-primary">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
