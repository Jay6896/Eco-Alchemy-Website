import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Home, Search, Leaf } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-[#F6F6F2] to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-[#B7E778]/20 rounded-full mb-6">
              <Leaf className="h-16 w-16 text-[#1F8A4D]" />
            </div>
            <h1 className="text-6xl font-bold text-[#0B5D3B] mb-4">404</h1>
            <h2 className="text-3xl font-bold text-[#0B5D3B] mb-4">Page Not Found</h2>
            <p className="text-lg text-[#0B5D3B]/80 mb-8">
              Oops! The page you're looking for seems to have been recycled into something
              else.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-[#1F8A4D] text-white">
              <Link to="/">
                <Home className="mr-2 h-5 w-5" />
                Go Home
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
className="bg-white border-[#1F8A4D] text-[#0B5D3B]"
            >
              <Link to="/about">
                <Search className="mr-2 h-5 w-5" />
                Learn About Us
              </Link>
            </Button>
          </div>

          <div className="mt-12 p-6 bg-white rounded-xl border border-[#1F8A4D]/20">
            <p className="text-sm text-[#0B5D3B]/80">
              "Every end is a new beginning. Just like recycling, we transform what's lost into
              something valuable."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
