import { App } from '@/app';
import config from '@/config';
import { Logger } from '@/utils/logger';
import { RedisConnection } from '@/services/RedisConnection';


class EventCaptureApp {
  private app: App;
  private logger: Logger;
  private redisConnection: RedisConnection;

  constructor() {
    this.app = new App();
    this.logger = Logger.getInstance();
    this.redisConnection = RedisConnection.getInstance();
  }

  /**
   * Initialize Redis connection
   */
  private async initializeRedis(): Promise<void> {
    try {
      this.logger.info('Initializing Redis connection...');
      
      await this.redisConnection.connect();
      this.logger.info('Redis connection established');
      
      // Test connection
      const health = await this.redisConnection.healthCheck();
      this.logger.info('Redis health check', health);
      
    } catch (error: any) {
      this.logger.error('Failed to initialize Redis', { error: error.message });
      throw error;
    }
  }

  /**
   * Graceful shutdown
   */
  private async gracefulShutdown(signal: string): Promise<void> {
    this.logger.info(`Received ${signal}, starting graceful shutdown...`);

    try {
      await this.redisConnection.disconnect();
      this.logger.info('Redis disconnected');
      this.logger.info('Graceful shutdown completed');
      process.exit(0);
    } catch (error: any) {
      this.logger.error('Error during graceful shutdown', { error: error.message });
      process.exit(1);
    }
  }

  /**
   * Start the basic app
   */
  public async start(): Promise<void> {
    try {
      await this.initializeRedis();

      // Start Express app
      this.app.start();

      // Setup graceful shutdown
      process.on('SIGTERM', () => this.gracefulShutdown('SIGTERM'));
      process.on('SIGINT', () => this.gracefulShutdown('SIGINT'));

      this.logger.info('Event Capture app started successfully', {
        timestamp: new Date().toISOString()
      });

    } catch (error: any) {
      this.logger.error('Failed to start app', { error: error.message });
      process.exit(1);
    }
  }
}

// Start the event capture app
const app = new EventCaptureApp();
app.start().catch((error: any) => {
  console.error('Failed to start app:', error.message);
  process.exit(1);
});