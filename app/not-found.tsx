import { Button } from "@/components/ui/button";
import Link from "next/link";
export default function notFound() {
  return (
    <div className="w-full h-[90vh] flex flex-col justify-center items-center gap-y-6 text-center">
      <h1 className="text-5xl">
        <span className="text-[#F0A500] text-7xl">Oops!</span> You took a wrong
        turn and got lost
      </h1>
      <p className="text-2xl w-1/2">
        The page you tried to access doesnt exist or may have been moved or
        deleted
      </p>
      <Button
        size="lg"
        className="bg-[#2D4AF0] hover:bg-[#2D4AF0]/80 transition"
      >
        <Link href="/">Back Home</Link>
      </Button>
    </div>
  );
}
