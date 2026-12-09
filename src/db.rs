use std::time::Duration;

use mongodb::{bson::doc, options::ClientOptions, Client, Database};

/// Connects to MongoDB and pings it so startup fails fast if the DB is unreachable.
pub async fn connect(uri: &str, db_name: &str) -> anyhow::Result<Database> {
    let mut options = ClientOptions::parse(uri).await?;
    options.app_name = Some("backend-server".into());
    options.server_selection_timeout = Some(Duration::from_secs(5));

    let client = Client::with_options(options)?;
    let db = client.database(db_name);

    db.run_command(doc! { "ping": 1 }).await?;

    Ok(db)
}
