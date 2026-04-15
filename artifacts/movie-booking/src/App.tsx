import React, { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import MovieDetail from "@/pages/movie-detail";
import SeatSelection from "@/pages/seat-selection";
import Checkout from "@/pages/checkout";

const queryClient = new QueryClient();

function App() {
  // Global State
  const [selectedShowtime, setSelectedShowtime] = useState<{ date: string; time: string } | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const handleReset = () => {
    setSelectedShowtime(null);
    setSelectedSeats([]);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/">
              <MovieDetail 
                onSelectShowtime={(showtime) => {
                  setSelectedShowtime(showtime);
                  setSelectedSeats([]); // reset seats on new showtime
                }} 
              />
            </Route>
            <Route path="/seats">
              <SeatSelection 
                selectedShowtime={selectedShowtime}
                selectedSeats={selectedSeats}
                onSeatsChange={setSelectedSeats}
              />
            </Route>
            <Route path="/checkout">
              <Checkout 
                selectedShowtime={selectedShowtime}
                selectedSeats={selectedSeats}
                onReset={handleReset}
              />
            </Route>
            <Route component={NotFound} />
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
