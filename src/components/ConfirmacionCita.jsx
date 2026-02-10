import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function ConfirmacionCita({ lugar = "Cena Romántica", fecha = "14 de Febrero", hora = "20:00" }) {
  
  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ffffff']
    });
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-pink-100 p-4">
      <Card className="w-full max-w-md rounded-2xl shadow-2xl border-none bg-white/80 backdrop-blur-sm">
        <CardContent className="p-8 text-center space-y-6">
          
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="flex justify-center"
          >
            <Heart className="w-20 h-20 text-red-500 fill-red-500" />
          </motion.div>

          <h2 className="text-3xl font-extrabold text-gray-900">¡Siii! 💖</h2>

          <p className="text-lg text-gray-700 leading-relaxed">
            Me haces la persona más feliz del mundo. <br />
            Anota los detalles de nuestra cita:
          </p>

          <div className="bg-rose-50 p-4 rounded-xl space-y-2 border border-rose-100">
            <p className="font-semibold text-rose-600">📍 {lugar}</p>
            <p className="font-semibold text-rose-600">📅 {fecha}</p>
            <p className="font-semibold text-rose-600">⏰ {hora}</p>
          </div>

          <p className="text-gray-500 italic">¡No puedo esperar a verte! ✨</p>
        </CardContent>
      </Card>
    </div>
  );
}