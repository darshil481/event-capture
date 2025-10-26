import { createClient, RedisClientType } from 'redis';
import config from '@/config';
import { Logger } from '@/utils/logger';

/**
 * Redis Connection Manager
 */
export class RedisConnection {
  private static instance: RedisConnection;
  private client!: RedisClientType;
  private logger: Logger;
  private isConnected: boolean = false;

  private constructor() {
    this.logger = Logger.getInstance();
    this.initializeClient();
  }

  public static getInstance(): RedisConnection {
    if (!RedisConnection.instance) {
      RedisConnection.instance = new RedisConnection();
    }
    return RedisConnection.instance;
  }

  private initializeClient(): void {
    this.client = createClient({
      url: `redis://${config.redis.host}:${config.redis.port}`,
      password: config.redis.password || undefined,
      database: config.redis.db
    });

    this.setupEventHandlers();
  }

  private setupEventHandlers(): void {
    this.client.on('connect', () => {
      this.logger.info('Redis connected');
      this.isConnected = true;
    });

    this.client.on('error', (error) => {
      this.logger.error('Redis error', { error: error.message });
      this.isConnected = false;
    });

    this.client.on('end', () => {
      this.logger.info('Redis disconnected');
      this.isConnected = false;
    });
  }

  /**
   * Connect to Redis
   */
  public async connect(): Promise<void> {
    try {
      if (!this.isConnected) {
        await this.client.connect();
        this.logger.info('Redis connection established');
      }
    } catch (error: any) {
      this.logger.error('Failed to connect to Redis', { error: error.message });
      throw error;
    }
  }

  /**
   * Disconnect from Redis
   */
  public async disconnect(): Promise<void> {
    try {
      if (this.isConnected) {
        await this.client.disconnect();
        this.logger.info('Redis disconnected');
      }
    } catch (error: any) {
      this.logger.error('Error disconnecting from Redis', { error: error.message });
    }
  }

  /**
   * Health check
   */
  public async healthCheck(): Promise<{ status: string; connected: boolean }> {
    try {
      if (!this.isConnected) {
        return { status: 'disconnected', connected: false };
      }
      
      await this.client.ping();
      return { status: 'healthy', connected: true };
    } catch (error: any) {
      return { status: 'unhealthy', connected: false };
    }
  }
}

export default RedisConnection.getInstance();
