import Link from "next/link";
import { ArrowLeft, Leaf } from "lucide-react";
import { AssessmentForm } from "@/components/AssessmentForm";

export default function AssessmentPage() {
    return (
        <div className="min-h-screen bg-ayurveda-beige/30">
            {/* Simple Header */}
            <header className="bg-white/80 backdrop-blur-md border-b border-ayurveda-earth/10 sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 text-ayurveda-earth hover:opacity-80 transition-opacity">
                        <ArrowLeft className="w-5 h-5" />
                        <span className="font-medium">Back to Home</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <Leaf className="w-6 h-6 text-ayurveda-earth" />
                        <span className="font-serif text-xl font-bold text-ayurveda-earth">Assessment</span>
                    </div>
                    <div className="w-24"></div> {/* Spacer for centering */}
                </div>
            </header>

            <main className="container mx-auto px-4 py-12">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl md:text-4xl font-serif font-bold text-ayurveda-earth mb-4">
                            Discover Your Prakriti
                        </h1>
                        <p className="text-ayurveda-brown/70">
                            To accurately determine your Dosha, please answer the following questions honestly based on your lifelong tendencies, not just how you feel today.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-xl shadow-ayurveda-earth/5 border border-ayurveda-earth/10 p-6 md:p-10">
                        <AssessmentForm />
                    </div>
                </div>
            </main>
        </div>
    );
}
