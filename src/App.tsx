import AnimationScene from './AnimationScene';

function App() {
  return (
    <div className="w-full h-[100dvh] flex items-center justify-center bg-gradient-to-br from-[#fdf2f8] to-[#fce7f3] overflow-hidden">
      {/* Mobile constraint container */}
      <div className="w-full h-full max-w-[430px] mx-auto relative shadow-2xl overflow-hidden bg-gradient-to-br from-[#fdf2f8] to-[#fbcfe8]">
        <AnimationScene />
      </div>
    </div>
  );
}

export default App;
