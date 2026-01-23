
import { Heart, Globe, Trophy, RefreshCcw } from "lucide-react"

export default function WhatIsTS() {
  return (
    <section className="w-full bg-slate-50 py-3 px-4">
      <div className="mx-auto max-w-[200vh] rounded-3xl bg-white p-6  shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
        <div className="text-center">
          <h2 className="flex items-center justify-center gap-2 text-2xl sm:text-3xl font-semibold text-slate-800">
            <Heart className="text-red-500" size={26} />
            What is ThinkShift?
          </h2>

          <p className="mt-5 text-slate-600 text-base sm:text-lg leading-relaxed">
            ThinkShift lets you post real problems of city issues or personal challenges and see how they would be solved using a developed countries mindset or a winner/billionaire mindset. You can explore what others asked, compare solutions, and learn how better thinking leads to better outcomes.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 px-6 py-5 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
              <Globe className="text-emerald-600" size={28} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">
                Developed-Countries Thinking
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1">
                See creative solutions from places with fewer resources.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 px-6 py-5 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
              <Trophy className="text-amber-600" size={28} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">
                Think Like a Winner/Billionaire
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1">
                Adopt mental habits champion thinkers use.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 px-6 py-5 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
              <RefreshCcw className="text-blue-600" size={28} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">
                Shift the Question
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1">
                Learn to frame problems in new, powerful ways.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-700 font-medium">
            Thinking changes outcomes.
          </p>
          <p className="text-blue-600 font-semibold mt-1">
            Share and see what works.
          </p>
        </div>
      </div>
    </section>
  )
}
