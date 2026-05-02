import { useState } from 'react';
import { getWeatherRecommendations } from '@/lib/vertexAI-client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, CloudRain, Loader2 } from 'lucide-react';

export default function FestivalWeather() {
  const [festival, setFestival] = useState('');
  const [location, setLocation] = useState('');
  const [dates, setDates] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!festival || !location || !dates) {
      setError('Please fill in all fields to get weather recommendations.');
      return;
    }

    setLoading(true);
    setError('');
    setRecommendations('');

    try {
      const response = await getWeatherRecommendations(festival, location, dates);
      
      if (response.success && response.text) {
        setRecommendations(response.text);
      } else {
        setError(response.error || 'Failed to get weather recommendations. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again later.');
      console.error('Error fetching weather recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl font-bold">
            <CloudRain className="h-6 w-6" />
            Festival Weather Recommendations
          </CardTitle>
          <CardDescription>
            Get AI-powered weather recommendations and packing suggestions for your festival experience.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="festival">Festival Name</Label>
                <Input
                  id="festival"
                  value={festival}
                  onChange={(e) => setFestival(e.target.value)}
                  placeholder="e.g. Tomorrowland, Coachella"
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Festival Location</Label>
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Las Vegas, Belgium"
                  className="w-full"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dates">Festival Dates</Label>
              <Input
                id="dates"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                placeholder="e.g. July 15-18, 2025"
                className="w-full"
              />
            </div>

            {error && (
              <div className="bg-red-50 p-4 rounded-md flex items-start gap-3 text-red-800">
                <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {recommendations && (
              <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <h3 className="text-lg font-medium mb-2">Recommendations</h3>
                <div className="whitespace-pre-line text-sm text-gray-700">
                  {recommendations}
                </div>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Getting Recommendations...
                </>
              ) : (
                'Get Weather Recommendations'
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="text-xs text-gray-500 justify-center">
          Powered by Vertex AI using next-generation AI models
        </CardFooter>
      </Card>
    </div>
  );
}