"use client"

import { Warp } from "@paper-design/shaders-react"
import Image from "next/image"

export default function PinkyNewsLetter() {
  return (
    <main className="relative min-h-screen overflow-hidden" dir="rtl">
      <div className="absolute inset-0">
        <Warp
          style={{ height: "100%", width: "100%" }}
          proportion={0.45}
          softness={1}
          distortion={0.25}
          swirl={0.8}
          swirlIterations={10}
          shape="checks"
          shapeScale={0.1}
          scale={1}
          rotation={0}
          speed={1}
          colors={["#000000", "#0a0d04", "#a5ff14", "#3d5209"]}
        />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 md:px-8">
        <div className="flex w-full max-w-3xl flex-col items-center space-y-10 text-center">
          <Image
            src="/Logo1.png"
            alt="شعار بكسل"
            width={200}
            height={80}
            className="h-auto w-44 object-contain md:w-52"
            priority
          />

          <div className="space-y-6">
            <h1 className="font-thmanyah text-5xl leading-tight text-white md:text-7xl">
              قريباً
            </h1>

            <p className="font-thmanyah text-xl leading-relaxed text-white/95 md:text-2xl">
              من الفكرة إلى منتج جاهز للإطلاق … نبني حلولاً رقمية تنمو معك
            </p>

            <p className="font-thmanyah text-base tracking-wide text-white/75 md:text-lg">
              حلول الذكاء الاصطناعي • المواقع الإلكترونية • منصات البرمجيات كخدمة
            </p>
          </div>

          <p className="font-thmanyah max-w-xl text-lg leading-relaxed font-light text-white/85 md:text-xl">
            نعيد صياغة تجربتك الرقمية من الصفر ترقّب إطلاقاً يجمع الابتكار، السرعة،
            والجودة في مكان واحد.
          </p>
        </div>
      </div>
    </main>
  )
}
