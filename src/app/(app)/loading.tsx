export default function AppLoading() {
  return (
    <div className="w-full flex flex-col items-center justify-start min-h-screen pt-12 md:pt-24 px-4 pb-20">
      <div className="w-full max-w-4xl flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-muted text-transparent text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-6 sm:mb-8 animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-muted" />
          Loading...
        </div>
        <div className="w-3/4 h-12 sm:h-16 bg-muted rounded-xl animate-pulse mb-6" />
        <div className="w-1/2 h-8 sm:h-10 bg-muted rounded-xl animate-pulse mb-8 sm:mb-10" />
        <div className="w-full max-w-2xl h-14 bg-muted rounded-2xl animate-pulse mb-6" />
        <div className="flex gap-5 mb-12">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-16 h-5 bg-muted rounded-full animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}
