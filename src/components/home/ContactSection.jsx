import React from 'react';
import { Mail, Phone, MapPin, ExternalLink, User, HelpCircle, MessageSquare } from 'lucide-react';
import { symposiumData } from '../../data/symposium';
import { coordinatorsData } from '../../data/coordinators';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#023D2B]/60 text-[#FFD76A] text-xs font-semibold tracking-wider uppercase mb-3 border border-[#DDAF32]/30">
            <MessageSquare className="w-3.5 h-3.5 text-[#DDAF32]" />
            Inquiries & Secretariat
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#F5F1E7] tracking-tight">
            Contact Secretariat
          </h2>
          <p className="text-base text-[#F5F1E7]/70 mt-4 leading-relaxed font-light">
            Have questions regarding event rules, team eligibility, or travel accommodation? Connect directly with our symposium secretariat.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#046B45] via-[#DDAF32] to-[#00A86B] mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Contact Info & Coordinators Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          
          {/* Institutional Office Card */}
          <div className="p-8 rounded-2xl bg-[#0A110E]/95 border border-[#DDAF32]/25 hover:border-[#00A86B]/50 transition-colors shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#046B45] border border-[#00A86B]/40 text-white flex items-center justify-center mb-6 shadow-md">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#F5F1E7] mb-2">
                Symposium Headquarters
              </h3>
              <p className="text-sm text-[#F5F1E7]/65 leading-relaxed mb-6">
                {symposiumData.contact.address}
              </p>

              <div className="space-y-3 text-sm text-[#F5F1E7]/85">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#DDAF32]" />
                  <a href={`mailto:${symposiumData.contact.email}`} className="hover:text-[#FFD76A] font-medium">
                    {symposiumData.contact.email}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#DDAF32]" />
                  <span className="font-medium">{symposiumData.contact.phones[0]}</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#DDAF32]/15">
              <a
                href={symposiumData.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFD76A] hover:text-[#00A86B] transition-colors"
              >
                <span>View Campus Location on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Faculty Convenors Card */}
          <div className="p-8 rounded-2xl bg-[#0A110E]/95 border border-[#DDAF32]/25 hover:border-[#00A86B]/50 transition-colors shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-[#023D2B] border border-[#DDAF32]/30 text-[#FFD76A] flex items-center justify-center mb-6 shadow-md">
              <User className="w-6 h-6 text-[#FFD76A]" />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#F5F1E7] mb-4">
              Faculty Advisory Panel
            </h3>
            <div className="space-y-4">
              {coordinatorsData.faculty.slice(0, 2).map((fac) => (
                <div key={fac.id} className="p-3.5 rounded-xl bg-[#050706]/80 border border-[#DDAF32]/20">
                  <span className="block text-sm font-bold text-[#F5F1E7]">{fac.name}</span>
                  <span className="block text-xs text-[#00A86B] font-medium">{fac.role}</span>
                  <span className="block text-[11px] text-[#F5F1E7]/55">{fac.department}</span>
                  <div className="flex items-center gap-3 mt-2 text-xs text-[#F5F1E7]/70">
                    <span className="truncate">{fac.email}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Student General Chairs Card */}
          <div className="p-8 rounded-2xl bg-[#0A110E]/95 border border-[#DDAF32]/25 hover:border-[#00A86B]/50 transition-colors shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-[#023D2B] border border-[#DDAF32]/30 text-[#FFD76A] flex items-center justify-center mb-6 shadow-md">
              <HelpCircle className="w-6 h-6 text-[#FFD76A]" />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#F5F1E7] mb-4">
              Student General Secretariat
            </h3>
            <div className="space-y-4">
              {coordinatorsData.student.slice(0, 2).map((stu) => (
                <div key={stu.id} className="p-3.5 rounded-xl bg-[#050706]/80 border border-[#DDAF32]/20">
                  <span className="block text-sm font-bold text-[#F5F1E7]">{stu.name}</span>
                  <span className="block text-xs text-[#00A86B] font-medium">{stu.role}</span>
                  <span className="block text-[11px] text-[#F5F1E7]/55">{stu.department}</span>
                  <div className="flex items-center justify-between mt-2 text-xs text-[#FFD76A] font-mono">
                    <span>{stu.phone}</span>
                    <span className="text-[#F5F1E7]/45">{stu.society}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
