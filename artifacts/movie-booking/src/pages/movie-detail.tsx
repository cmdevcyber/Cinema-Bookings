import React from "react";
import { Link, useLocation } from "wouter";
import { MOVIE_DATA } from "@/lib/movie-data";
import { Button } from "@/components/ui/button";
import { Clock, Calendar, Star, Users } from "lucide-react";
import posterImage from "@assets/Gemini_Generated_Image_g9afbag9afbag9af_1776269050377.png";

interface MovieDetailProps {
  onSelectShowtime: (showtime: { date: string; time: string }) => void;
}

export default function MovieDetail({ onSelectShowtime }: MovieDetailProps) {
  const [, setLocation] = useLocation();

  const handleShowtimeSelect = (date: string, time: string) => {
    onSelectShowtime({ date, time });
    setLocation("/seats");
  };

  return (
    <div className="min-h-screen pb-24 text-foreground selection:bg-primary/30">
      {/* Hero Section */}
      <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
        <img 
          src={posterImage} 
          alt="Interstellar: Reborn Poster" 
          className="absolute inset-0 w-full h-full object-cover object-top opacity-50 blur-sm scale-110"
        />
        
        <div className="absolute bottom-0 left-0 w-full z-20 px-6 md:px-12 pb-12 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 items-end">
            <div className="w-48 md:w-72 shrink-0 rounded-lg overflow-hidden shadow-2xl shadow-primary/20 border border-white/10 hidden md:block">
              <img src={posterImage} alt="Movie Poster" className="w-full h-auto object-cover" />
            </div>
            
            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap gap-2 text-xs md:text-sm font-medium text-primary uppercase tracking-wider mb-2">
                <span>{MOVIE_DATA.year}</span>
                <span className="text-white/50">•</span>
                <span>{MOVIE_DATA.genre}</span>
                <span className="text-white/50">•</span>
                <span className="px-2 py-0.5 rounded-sm bg-white/10 text-white">{MOVIE_DATA.rating}</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight">
                {MOVIE_DATA.title}
              </h1>
              
              <p className="text-lg md:text-xl text-white/80 font-serif italic">
                "{MOVIE_DATA.tagline}"
              </p>
              
              <div className="flex flex-wrap gap-6 text-sm text-white/60 pt-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{MOVIE_DATA.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-primary" />
                  <span>Critic Score: 94%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 lg:grid-cols-3 gap-16">
        
        {/* Left Column: Details */}
        <div className="col-span-1 lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-white">Description</h2>
            <p className="text-white/70 leading-relaxed text-lg">
              {MOVIE_DATA.synopsis}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-white flex items-center gap-2">
              <Users className="w-6 h-6 text-primary" /> Cast
            </h2>
            <div className="flex flex-wrap gap-3">
              {MOVIE_DATA.cast.map((actor, idx) => (
                <div key={idx} className="px-4 py-2 rounded-full bg-secondary/50 border border-white/5 text-sm font-medium text-white/80">
                  {actor}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Showtimes */}
        <div className="col-span-1">
          <div className="bg-card/50 backdrop-blur-md rounded-2xl p-6 border border-white/10 sticky top-6 shadow-2xl">
            <h3 className="text-xl font-semibold mb-6 text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" /> Select Showtime
            </h3>
            
            <div className="space-y-8">
              {MOVIE_DATA.showtimes.map((day, dIdx) => (
                <div key={dIdx} className="space-y-3">
                  <h4 className="text-sm font-medium text-white/50 uppercase tracking-wider">{day.date}</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {day.times.map((time, tIdx) => (
                      <button
                        key={tIdx}
                        data-testid={`btn-showtime-${dIdx}-${tIdx}`}
                        onClick={() => handleShowtimeSelect(day.date, time)}
                        className="py-3 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 font-medium text-sm text-center group"
                      >
                        <span className="block group-hover:scale-105 transition-transform">{time}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
