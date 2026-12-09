use std::sync::Arc;

use mongodb::Database;

use crate::config::Config;

/// Shared state available to every request handler.
#[derive(Clone)]
pub struct AppState {
    pub db: Database,
    pub config: Arc<Config>,
}
