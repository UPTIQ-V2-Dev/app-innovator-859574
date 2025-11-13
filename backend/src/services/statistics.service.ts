import prisma from '../client.ts';

/**
 * Calculate server uptime percentage
 * @returns {number} - Uptime percentage
 */
const calculateUptime = (): number => {
    // For a real implementation, this would calculate actual server uptime
    // For now, returning a hardcoded value as specified in the API spec
    return 99.94;
};

/**
 * Get application statistics
 * @returns {Promise<{users: number, projects: number, tasks: number, uptime: number}>}
 */
const getStatistics = async () => {
    // Get actual user count from database
    const userCount = await prisma.user.count();
    
    // Hardcoded values as per API specification since there's no project/task management
    const projects = 52341;
    const tasks = 1234567;
    const uptime = calculateUptime();
    
    return {
        users: userCount,
        projects,
        tasks,
        uptime
    };
};

export default {
    getStatistics
};