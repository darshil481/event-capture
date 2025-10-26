import express from 'express';
import cors from 'cors';
import { Logger } from '@/utils/logger';
import { EventRoutes } from '@/routes/EventRoutes';

/**
 * Simple Express App
 */
export class App {
  private app: express.Application;
  private logger: Logger;
  private eventRoutes: EventRoutes;

  constructor() {
    this.app = express();
    this.logger = Logger.getInstance();
    this.eventRoutes = new EventRoutes();
    this.setupMiddleware();
    this.setupRoutes();
  }

  private setupMiddleware(): void {
    // CORS
    this.app.use(cors());

    // JSON parsing
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  private setupRoutes(): void {
    // API routes with prefix
    this.app.use('/api', this.eventRoutes.getRouter());
    
    // Root route
    this.app.get('/', (req, res) => {
      res.json({
        message: 'Event Capture Backend API',
        version: '1.0.0'
      });
    });
  }

  public start(): void {
    const port = 3000;
    this.app.listen(port, () => {
      this.logger.info(`App started on port ${port}`);
    });
  }

  public getApp(): express.Application {
    return this.app;
  }
}
