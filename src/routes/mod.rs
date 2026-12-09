use axum::{routing::get, Router};

use crate::{
    api,
    error::{AppError, AppResult},
    state::AppState,
};

/// All URL paths are defined here. Handlers live in `api/`.
pub fn router(state: AppState) -> Router {
    Router::new()
        .route("/health", get(api::health::health))
        // Future: .nest("/api/v1/auth", auth_routes()) etc.
        .fallback(not_found)
        .with_state(state)
}

async fn not_found() -> AppResult<()> {
    Err(AppError::NotFound)
}
