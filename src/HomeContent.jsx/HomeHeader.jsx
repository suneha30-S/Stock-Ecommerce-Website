const HomeHeader = () => {
  return (
    <div className="relative w-full">
      <img
        src="https://ak1.ostkcdn.com/img/mxc/12122022-HP-A1-INTL-V2-1400x550_DSK-INTL.jpg"
        alt="Background"
        className="w-full"
      />

     <img
  src="https://ak1.ostkcdn.com/img/mxc/12122022-HP-A1-INTL-V2-1400x550_DSK-INTL-2.svg"
  alt="Overlay"
  className="absolute top-0 left-0 w-full h-full object-contain pointer-events-none"
/>
    </div>
  );
};

export default HomeHeader;