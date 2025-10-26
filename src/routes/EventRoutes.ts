import { Router } from 'express';
import { EventController } from '@/controllers/EventController';

/**
 * Event Routes
 * Defines event-related API endpoints
 */
export class EventRoutes {
  private router: Router;
  private eventController: EventController;

  constructor() {
    this.router = Router();
    this.eventController = new EventController();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this.router.get('/health', this.eventController.healthCheck.bind(this.eventController));
    this.router.post('/events', this.eventController.processEvent.bind(this.eventController));
  }

  public getRouter(): Router {
    return this.router;
  }
}