import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function MemeModePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
      <h1 className="text-4xl font-headline text-center mb-4 animate-pulse text-green-400">
        MEME MODE ACTIVATED
      </h1>
      <p className="text-lg text-center text-gray-400 mb-8 font-code">
        You found the Konami Code. You are a true gamer.
      </p>
      <div className="relative w-full max-w-lg h-80 rounded-lg overflow-hidden border-4 border-green-400 shadow-2xl shadow-green-400/30">
        <Image
          src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZkM28yb2dyMHZrcW1kNjNqem05cDJrN2ZpOTJpZ2JkNWV0c2c1eSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/L1R1tvI9Trax2/giphy.gif"
          alt="Hacker cat typing"
          layout="fill"
          objectFit="cover"
        />
      </div>
      <Link href="/" className="mt-12">
        <Button variant="outline" className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black">
          Return to Reality
        </Button>
      </Link>
    </div>
  );
}
