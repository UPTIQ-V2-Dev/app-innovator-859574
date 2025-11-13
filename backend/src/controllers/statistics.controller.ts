import { statisticsService } from '../services/index.ts';
import catchAsync from '../utils/catchAsync.ts';
import httpStatus from 'http-status';

const getStatistics = catchAsync(async (req, res) => {
    const stats = await statisticsService.getStatistics();
    res.status(httpStatus.OK).send(stats);
});

export default {
    getStatistics
};