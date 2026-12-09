use axum::{extract::State, Json};
use mongodb::bson::doc;
use serde_json::{json, Value};

use crate::{error::AppResult, state::AppState};

/// GET /health — checks that the server and MongoDB are both up.
pub async fn health(State(state): State<AppState>) -> AppResult<Json<Value>> {
    state.db.run_command(doc! { "ping": 1 }).await?;

    Ok(Json(json!({
        "status": "ok",
        "database": "ok",
        "env": state.config.app_env,
        "version": env!("CARGO_PKG_VERSION"),
    })))
}
