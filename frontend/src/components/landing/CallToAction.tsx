import { ArrowRight, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CallToAction = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Start Building?
          </h2>
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 leading-relaxed">
            Join thousands of developers who are already using our platform to create 
            amazing applications. Get started today and see the difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg px-8 py-3 gap-2 bg-white text-blue-600 hover:bg-gray-100"
            >
              Get Started Free
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-3 gap-2 border-white text-white hover:bg-white hover:text-blue-600"
            >
              <Github className="h-5 w-5" />
              View on GitHub
            </Button>
          </div>
          <div className="text-blue-100 text-sm">
            No setup required • Deploy in minutes • Cancel anytime
          </div>
        </div>
      </div>
    </section>
  );
};