import React, { useState } from 'react';
import { Terminal, Filter } from 'lucide-react';
import { eventsData } from '../../data/events';
import EventCard from './EventCard';
import EventModal from './EventModal';

export default function EventsGrid() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <section id="events" className="py-24 bg-transparent relative border-b border-[#DDAF32]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#023D2B]/60 text-[#FFD76A] text-xs font-semibold tracking-wider uppercase mb-3 border border-[#DDAF32]/30">
            <Terminal className="w-3.5 h-3.5 text-[#DDAF32]" />
            Technical Competitions
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#F5F1E7] tracking-tight">
            EXPLORE OUR EVENTS
          </h2>
          <p className="text-base text-[#F5F1E7]/70 mt-4 leading-relaxed font-light">
            All symposium events are strictly technical, co-organized by IEEE student chapters and academic engineering departments.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#046B45] via-[#DDAF32] to-[#00A86B] mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Unified Technical Events Grid (3-4 desktop, 2-3 laptop, 2 tablet, 1 mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {[...eventsData]
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onQuickView={(evt) => setSelectedEvent(evt)}
              />
            ))}
        </div>

        {/* Event Quick View Modal */}
        {selectedEvent && (
          <EventModal
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
          />
        )}

      </div>
    </section>
  );
}
