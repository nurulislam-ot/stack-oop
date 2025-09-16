type AppConfigOptions = {
  database: {
    url: string
    name: string
    pool_size: number
  }
  security: {
    jwt: string
    cors_origins: string[]
  }
  server: {
    api_url: string
    port: number
  }
}

class AppConfigSimple {
  private static instance: AppConfigSimple
  private readonly options: AppConfigOptions
  private constructor() {
    this.options = this.loadOptions()
  }

  static isDev(): boolean {
    return false
  }
  static getAppName(): string {
    return "Simple App"
  }

  static getInstance(): AppConfigSimple {
    if (!AppConfigSimple.instance) {
      AppConfigSimple.instance = new AppConfigSimple()
    }
    return AppConfigSimple.instance
  }

  private loadOptions(): AppConfigOptions {
    return {
      database: {
        url: "mongodb://localhost:27017",
        name: "simple_app_db",
        pool_size: 10,
      },
      security: {
        jwt: "your_jwt_secret",
        cors_origins: ["http://localhost:3000", "https://example.com"],
      },
      server: {
        api_url: "http://localhost:4000/api",
        port: 4000,
      },
    }
  }
}

console.log(AppConfigSimple.getInstance())
