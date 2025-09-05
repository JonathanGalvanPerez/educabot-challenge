import { MetricService } from '../../services/metrics/types.ts';
import { Request, Response } from 'express'
import { parseGetBooksMetricsByAuthorToOutput } from './parser.ts';
import { GetBooksMetricsByAuthorToOutput, GetMetricsQuery } from './types.ts';
import { validateMetricsGetInput } from './validators.ts';

const metricsHandler = (metricService: MetricService) => {

  const get = async (req: Request<{}, {}, {}, GetMetricsQuery>, res: Response<GetBooksMetricsByAuthorToOutput>) => {
    console.log('Received request with query:', req.query); // Debug log
    const { author } = validateMetricsGetInput(req.query)
    const response = await metricService.getBooksMetricsByAuthor(author)
    const parsed = parseGetBooksMetricsByAuthorToOutput(response)

    res.status(200).json(parsed)
  }

  return {
    get,
  }
}

export default metricsHandler
