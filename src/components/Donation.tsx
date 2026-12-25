import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Trophy } from 'lucide-react';

export default function Donation() {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-[#f0eee9] relative" id="donation-section">
      <div className="max-w-[1280px] mx-auto px-4 md:px-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF6B35]/10 text-[#FF6B35] rounded-full text-xs font-mono border border-[#FF6B35]/20 mb-3">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>NO SUBSCRIPTIONS. ZERO ADS.</span>
          </div>
          <h2 className="font-display text-4xl font-bold mb-4">Support Our Tiny Workshop</h2>
          <p className="text-[#47464c] font-body text-lg max-w-xl mx-auto">
            We removed subscriptions so that PageCraft remains fair and accessible. If these digital tools save you time, consider throwing a coin our way.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">

          {/* CTA Card */}
          <div className="lg:col-span-7 bg-white p-10 hand-drawn-border flex flex-col items-center justify-center text-center gap-6">
            <div className="w-16 h-16 bg-[#FF6B35]/10 rounded-full flex items-center justify-center border-2 border-[#FF6B35]/30">
              <Heart className="w-8 h-8 text-[#FF6B35] fill-[#FF6B35]" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-[#00000b] mb-2">Support the Workshop</h3>
              <p className="text-[#78767d] font-body text-sm max-w-sm mx-auto leading-relaxed">
                PageCraft is free for everyone. If it saved you time, a small donation goes directly to the developer — zero fees, zero middlemen.
              </p>
            </div>
            <button
              onClick={() => navigate('/donate')}
              className="flex items-center justify-center gap-2 px-10 py-4 bg-[#00000b] text-[#fbf9f4] font-label-accent text-base hover:bg-[#FF6B35] active:translate-y-0.5 active:translate-x-0.5 transition-all shadow-[4px_4px_0px_rgba(26,26,46,0.15)] hand-drawn-border"
            >
              <Heart className="w-4 h-4 fill-current" /> Donate Now
            </button>
            <p className="font-mono text-xs text-[#78767d]">UPI · GPay · PhonePe · Paytm · Zero fees</p>
          </div>

          {/* Ledger of Honor */}
          <div className="lg:col-span-5 bg-[#fbf9f4] hand-drawn-border p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-6 h-6 text-[#FF6B35]" />
                <h3 className="font-display text-xl font-bold text-[#00000b]">Ledger of Honor</h3>
              </div>
              <p className="text-xs text-[#78767d] font-body leading-relaxed mb-6">
                Thank you to everyone who helps keep this independent project going.
              </p>
              <div className="min-h-40 flex items-center justify-center rounded-sm border border-dashed border-[#00000b]/20 bg-white/70 p-6 text-center">
                <p className="text-sm text-[#78767d] font-body leading-relaxed">
                  Supporter names and messages will only be shared here with their permission.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-[#00000b]/10 text-center">
              <span className="font-accent italic text-xs text-[#845400]">
                "Every coin keeps Pip's engines fully greased!"
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
