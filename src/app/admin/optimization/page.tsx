'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getRouteOptimizationSuggestions, type RouteOptimizationOutput } from '@/ai/flows/route-optimization-suggestions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Bot, Route as RouteIcon } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Skeleton } from '@/components/ui/skeleton';
import { routes, stops } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const optimizationSchema = z.object({
  currentRoute: z.string().min(1, 'Please select a route.'),
  trafficData: z.string().min(1, 'Traffic data is required.'),
  predictedDemand: z.string().min(1, 'Predicted demand is required.'),
});

type OptimizationFormValues = z.infer<typeof optimizationSchema>;

export default function OptimizationPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RouteOptimizationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<OptimizationFormValues>({
    resolver: zodResolver(optimizationSchema),
    defaultValues: {
      currentRoute: 'route-1',
      trafficData: 'Moderate congestion on Main St. Heavy traffic near Grand Park.',
      predictedDemand: 'High demand at Central Station. Low demand at Museum of Art.',
    },
  });

  async function onSubmit(data: OptimizationFormValues) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const selectedRoute = routes.find(r => r.id === data.currentRoute);
      if (!selectedRoute) {
        throw new Error('Selected route not found');
      }
      const routeWithStopNames = selectedRoute.stops
        .map(stopId => stops.find(s => s.id === stopId)?.name || stopId)
        .join(', ');

      const input = {
        ...data,
        currentRoute: `Route: ${selectedRoute.name}, Stops: ${routeWithStopNames}`,
      };
      
      const suggestion = await getRouteOptimizationSuggestions(input);
      setResult(suggestion);
    } catch (e) {
      setError('Failed to get optimization suggestions. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Sparkles className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold font-headline">AI Route Optimization</h1>
          <p className="text-muted-foreground">Get intelligent route suggestions based on real-time data.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Optimization Input</CardTitle>
                <CardDescription>Provide data to generate an optimized route.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="currentRoute"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Route</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a route to optimize" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {routes.map(route => (
                            <SelectItem key={route.id} value={route.id}>
                              {route.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="trafficData"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Traffic Data</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Heavy traffic on 5th Ave..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="predictedDemand"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Predicted Passenger Demand</FormLabel>
                       <FormControl>
                        <Textarea placeholder="e.g., High demand at downtown stops..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Optimizing...' : 'Get Suggestion'}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>AI Suggestion</CardTitle>
            <CardDescription>The optimized route suggested by the AI.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {loading && (
              <div className="space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-20 w-full" />
              </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {result && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold font-headline flex items-center gap-2"><RouteIcon className="h-5 w-5 text-primary" /> Optimized Route</h3>
                  <p className="mt-2 rounded-md bg-secondary p-3 font-mono text-sm">{result.optimizedRoute}</p>
                </div>
                <div>
                  <h3 className="font-semibold font-headline flex items-center gap-2"><Bot className="h-5 w-5 text-primary" /> Reasoning</h3>
                  <p className="mt-2 text-muted-foreground">{result.reasoning}</p>
                </div>
              </div>
            )}
            {!loading && !result && !error && (
              <div className="flex h-full min-h-48 items-center justify-center text-center">
                <p className="text-muted-foreground">Your route suggestion will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
