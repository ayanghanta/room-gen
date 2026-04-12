function TestimonialSection() {
  return (
    <section className="py-24 px-8 bg-emerald-950 text-white rounded-t-[60px]">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <div className="w-20 h-20 bg-emerald-500 rounded-full mx-auto overflow-hidden ring-8 ring-emerald-900/50 shadow-2xl">
          <img src="https://i.pravatar.cc/100?img=45" alt="Review" />
        </div>
        <h2 className="text-3xl md:text-5xl font-light italic leading-tight">
          &quot;The AI understood my style better than I did. It kept my
          grandmother&apos;s vintage bed but modernized the entire vibe around
          it.&quot;
        </h2>
        <div>
          <p className="font-black uppercase tracking-widest text-emerald-400">
            Marcus Sterling
          </p>
          <p className="text-xs opacity-50 uppercase tracking-tighter">
            Architectural Digest Contributor
          </p>
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;
