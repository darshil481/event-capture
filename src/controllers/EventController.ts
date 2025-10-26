import { Request, Response } from 'express';
import { EventService } from '@/services/EventService';
import { Logger } from '@/utils/logger';

/**
 * Event Controller
 * Handles event-related HTTP requests
 */
export class EventController {
  private eventService: EventService;
  private logger: Logger;

  constructor() {
    this.eventService = new EventService();
    this.logger = Logger.getInstance();
  }

  /**
   * Process event
   */
  public async processEvent(req: Request, res: Response): Promise<Response> {
    try {
      const { eventType, data } = req.body;

      if (!eventType) {
        return res.status(400).json({
          error: 'Event type is required'
        });
      }

      const result = await this.eventService.processEvent(eventType, data);
      
      return res.json(result);
    } catch (error: any) {
      this.logger.error('Event processing failed', { error: error.message });
      return res.status(500).json({
        error: 'Failed to process event'
      });
    }
  }

  /**
   * Health check
   */
  public healthCheck(req: Request, res: Response): Response {
    return res.json({
      status: 'healthy',
      timestamp: new Date().toISOString()
    });
  }
}
