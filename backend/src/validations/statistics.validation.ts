import Joi from 'joi';

const getStatistics = {
    query: Joi.object().keys({
        // No query parameters required for this endpoint
    })
};

export default {
    getStatistics
};