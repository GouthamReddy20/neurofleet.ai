'use server';

/**
 * @fileOverview An AI agent to suggest optimized bus routes based on real-time traffic and predicted passenger demand.
 *
 * - getRouteOptimizationSuggestions - A function that takes route and traffic data and returns optimized route suggestions.
 * - RouteOptimizationInput - The input type for the getRouteOptimizationSuggestions function.
 * - RouteOptimizationOutput - The return type for the getRouteOptimizationSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RouteOptimizationInputSchema = z.object({
  currentRoute: z.string().describe('The current bus route, as a list of stop IDs.'),
  trafficData: z.string().describe('Real-time traffic data for the route.'),
  predictedDemand: z.string().describe('Predicted passenger demand for each stop on the route.'),
});
export type RouteOptimizationInput = z.infer<typeof RouteOptimizationInputSchema>;

const RouteOptimizationOutputSchema = z.object({
  optimizedRoute: z.string().describe('The suggested optimized bus route as a list of stop IDs.'),
  reasoning: z.string().describe('The AI reasoning behind the optimized route suggestion.'),
});
export type RouteOptimizationOutput = z.infer<typeof RouteOptimizationOutputSchema>;

export async function getRouteOptimizationSuggestions(input: RouteOptimizationInput): Promise<RouteOptimizationOutput> {
  return routeOptimizationFlow(input);
}

const routeOptimizationPrompt = ai.definePrompt({
  name: 'routeOptimizationPrompt',
  input: {schema: RouteOptimizationInputSchema},
  output: {schema: RouteOptimizationOutputSchema},
  prompt: `You are an AI route optimization expert. Given the current bus route, traffic data, and predicted passenger demand, suggest an optimized route to improve efficiency and reduce delays.

Current Route: {{{currentRoute}}}
Traffic Data: {{{trafficData}}}
Predicted Passenger Demand: {{{predictedDemand}}}

Consider factors such as minimizing travel time, reducing congestion, and accommodating passenger demand at each stop. Provide a clear reasoning for your suggested optimized route.

Optimized Route:`,
});

const routeOptimizationFlow = ai.defineFlow(
  {
    name: 'routeOptimizationFlow',
    inputSchema: RouteOptimizationInputSchema,
    outputSchema: RouteOptimizationOutputSchema,
  },
  async input => {
    const {output} = await routeOptimizationPrompt(input);
    return output!;
  }
);
