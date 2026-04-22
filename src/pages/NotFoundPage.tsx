import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-muted flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full text-center space-y-6"
      >
        {/* Icon */}
        <div className="mx-auto w-fit bg-white p-5 rounded-full shadow">
          <SearchX className="w-10 h-10 text-muted-foreground" />
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h1 className="text-5xl font-bold">404</h1>
          <h2 className="text-xl font-semibold">Halaman Tidak Ditemukan</h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Maaf, halaman yang Anda cari tidak tersedia atau sudah dipindahkan.
          </p>
        </div>

        {/* Button */}
        <Link to="/login">
          <Button className="w-full sm:w-auto cursor-pointer">Kembali ke halaman login</Button>
        </Link>
      </motion.div>
    </div>
  );
}
