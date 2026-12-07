
"use client";

export default function VideoSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-emerald-50/60 to-white py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

      

        <div className="mx-auto max-w-5xl rounded-2xl border border-emerald-100 bg-white p-2 shadow-[0_20px_60px_-20px_rgba(5,150,105,0.25)] md:rounded-3xl md:p-3">

          <div className="overflow-hidden rounded-xl md:rounded-2xl">
            <video
              className="block h-auto w-full"
              controls
              playsInline
              preload="none"
              poster="/images/video-thumbnail.jpeg"
            >
              <source
                src="/videos/intro1.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>

        </div>

        <div className="mt-8 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-gradient-to-r from-emerald-500 to-lime-400" />
        </div>

      </div>
    </section>
  );
}
