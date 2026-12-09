use std::env;

use anyhow::Context;

#[derive(Debug, Clone)]
pub struct Config {
    pub app_env: String,
    pub host: String,
    pub port: u16,
    pub mongodb_uri: String,
    pub mongodb_db: String,
    pub cors_origins: Vec<String>,
}

impl Config {
    pub fn from_env() -> anyhow::Result<Self> {
        let port = match env::var("PORT") {
            Ok(p) => p.parse().context("PORT must be a number")?,
            Err(_) => 8000,
        };

        let cors_origins = env::var("CORS_ORIGINS")
            .unwrap_or_default()
            .split(',')
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(String::from)
            .collect();

        Ok(Self {
            app_env: env::var("APP_ENV").unwrap_or_else(|_| "development".into()),
            host: env::var("HOST").unwrap_or_else(|_| "127.0.0.1".into()),
            port,
            mongodb_uri: env::var("MONGODB_URI").context("MONGODB_URI is not set")?,
            mongodb_db: env::var("MONGODB_DB").unwrap_or_else(|_| "data_recovery".into()),
            cors_origins,
        })
    }
}
