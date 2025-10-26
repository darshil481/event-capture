import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * Configuration
 */
export class Config {
  private static instance: Config;

  public readonly redis: {
    host: string;
    port: number;
    password: string | undefined;
    db: number;
  };

  public readonly logging: {
    level: string;
  };

  private constructor() {
    this.redis = {
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379', 10),
      password: process.env.REDIS_PASSWORD || undefined,
      db: parseInt(process.env.REDIS_DB || '1', 10)
    };

    this.logging = {
      level: process.env.LOG_LEVEL || 'info'
    };
  }

  public static getInstance(): Config {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }
}

export default Config.getInstance();