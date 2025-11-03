import { useState, useEffect, useRef } from "react";
import miauSound from "../assets/miau.mp3"; // 👈 sonido del gato

export default function Gatito({ onCatClick }) { // ✅ recibimos prop del padre
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const audioRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 6;
      const y = (e.clientY / window.innerHeight - 0.5) * 4;
      setPos({ x, y });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const handleClick = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }

    // 👇 llamamos al callback secreto si existe
    if (onCatClick) onCatClick();
  };

  return (
    <>
      <audio ref={audioRef} src={miauSound} />

      <svg
        width="10vw"
        height="14vw"
        viewBox="0 0 185 259"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
        position: "fixed",
        bottom: "0px",
        right: "20px",
        zIndex: 1000,
        cursor: "pointer",
        width: "160px",
        maxWidth: "20vw",   // nunca más del 20% del ancho de pantalla
        height: "auto",
      }}
        onClick={handleClick} // ✅ dispara el callback
      >
        <path d="M33.6007 24C25.3906 12.8191 17.7362 8.05614 7.1007 3.5C-0.0125933 34.1653 0.600678 46.5 1.6007 56.5C2.60073 66.5 7.10435 81.5683 18.6007 90.5C11.9751 141.237 13.957 168.395 25.6007 215C21.4507 218.15 20.0511 220.435 21.1007 226.5C32.2982 233.037 38.2375 233.307 48.1007 226.5C58.3927 232.283 64.4714 232.754 76.1007 226.5C99.7265 233.439 118.31 228.409 125.101 226.5C149.22 226.761 160.319 227.772 162.101 236C163.356 242.654 158.63 245.426 148.101 250C151.383 254.862 154.373 256.709 165.601 255.5C181.185 250.301 184.231 243.727 181.101 226.5C172.054 212.733 160.245 208.522 129.601 206C135.651 180.648 137.49 166.3 121.101 139C107.579 118.245 98.9834 106.807 80.6007 87C91.9711 75.089 95.8263 66.6259 95.6007 46.5C95.6658 28.9186 94.8864 19.0279 84.1007 1C71.7098 8.26838 66.5201 13.3411 60.1007 24C51.6935 19.4694 46.0157 19.1793 33.6007 24Z" fill="black" stroke="black"/> 
        <path d="M60.0655 63C59.766 52.2816 60.0655 44 70.5655 44C81.0655 44 86.0655 58.5 81.0655 63C76.0655 67.5 72.7592 70.1881 60.0655 63Z" fill="#D9D9D9" stroke="black"/> 
        <path d="M40.952 63C41.2515 52.2816 40.952 44 30.452 44C19.952 44 14.952 58.5 19.952 63C24.952 67.5 28.2583 70.1881 40.952 63Z" fill="#D9D9D9" stroke="black"/> 
        <ellipse cx={28 + pos.x} cy={52 + pos.y} rx="5" ry="6" fill="black" /> 
        <ellipse cx={68 + pos.x} cy={52 + pos.y} rx="5" ry="6" fill="black" /> 
        <ellipse cx="51" cy="70.5" rx="5" ry="3.5" fill="#D9D9D9"/> 
      </svg>
    </>
  );
}
