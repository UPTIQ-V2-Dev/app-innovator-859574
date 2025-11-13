import { statisticsService } from '../services/index.ts';
import { MCPTool } from '../types/mcp.ts';
import { z } from 'zod';

const statisticsSchema = z.object({
    users: z.number().int().min(0),
    projects: z.number().int().min(0),
    tasks: z.number().int().min(0),
    uptime: z.number().min(0).max(100)
});

const getStatisticsTool: MCPTool = {
    id: 'statistics_get',
    name: 'Get Application Statistics',
    description: 'Get application statistics including user count, projects, tasks, and server uptime',
    inputSchema: z.object({
        // No input parameters required
    }),
    outputSchema: statisticsSchema,
    fn: async () => {
        const stats = await statisticsService.getStatistics();
        return stats;
    }
};

export const statisticsTools: MCPTool[] = [getStatisticsTool];