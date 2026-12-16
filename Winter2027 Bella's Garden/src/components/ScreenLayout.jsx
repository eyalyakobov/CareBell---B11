// Shared frame for all screens: grey background and light green panel
function ScreenLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="w-full max-w-2xl bg-[#effdef] p-8 flex flex-col items-center gap-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">{title}</h1>
          {subtitle && <p className="mt-2 font-semibold">{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}
export default ScreenLayout;
