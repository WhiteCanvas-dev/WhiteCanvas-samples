// hello-native: the native half of a minimal hybrid extension.
//
// The core starts this program and talks to it over stdin / stdout:
//   - one JSON-RPC 2.0 message per line, in both directions
//   - a request has an "id"; answer it with a "result" or an "error" that has the same "id"
//   - a line without an "id" that this program writes is a notification to the core
//     ("log" goes to the developer console, "notify.post" to the notification center, ...)
//   - anything written to stderr is read by the core and kept for debugging; it is never shown to users
//
// Methods:
//   initialize    sent once right after start         -> { "ok": true }
//   shutdown      sent before the core stops us        -> { "ok": true }, then exit
//   hello/inspect { "path": "<absolute file path>" }   -> { "bytes", "fnv1a64", "head" }
//                 called from plugins/main.js with app.native.call('hello/inspect', { path })
//
// Requests are handled one at a time here to keep the sample short. The core can send several at once,
// so a real extension that does slow work should answer them on worker threads.

use serde_json::{json, Value};
use std::fs::File;
use std::io::{self, BufRead, Read, Write};

/// JSON-RPC error codes. -32601 is the standard "method not found"; -32000 is ours for failed work
const METHOD_NOT_FOUND: i64 = -32601;
const FAILED: i64 = -32000;

fn main() {
    let stdin = io::stdin();
    let mut stdout = io::stdout();

    for line in stdin.lock().lines() {
        let Ok(line) = line else { break };
        if line.trim().is_empty() {
            continue;
        }
        let request: Value = match serde_json::from_str(&line) {
            Ok(v) => v,
            Err(e) => {
                eprintln!("[hello-native] not JSON: {e}");
                continue;
            }
        };
        let id = request.get("id").cloned().unwrap_or(Value::Null);
        let method = request.get("method").and_then(Value::as_str).unwrap_or("");
        let params = request.get("params").cloned().unwrap_or(Value::Null);

        let outcome = match method {
            "initialize" => Ok(json!({ "ok": true })),
            "shutdown" => {
                send(&mut stdout, &response(id, Ok(json!({ "ok": true }))));
                break;
            }
            "hello/inspect" => inspect(&mut stdout, &params),
            other => Err((METHOD_NOT_FOUND, format!("unknown method: {other}"))),
        };
        send(&mut stdout, &response(id, outcome));
    }
}

/// Reads the whole file and returns its size, a 64-bit FNV-1a checksum, and the first 8 bytes in hex
fn inspect(stdout: &mut io::Stdout, params: &Value) -> Result<Value, (i64, String)> {
    let path = params
        .get("path")
        .and_then(Value::as_str)
        .filter(|p| !p.is_empty())
        .ok_or((FAILED, "params.path is required".to_string()))?;

    // A notification: it shows up in the developer console (DevTools), which helps while you build
    send(stdout, &json!({
        "jsonrpc": "2.0", "method": "log",
        "params": { "level": "info", "message": format!("inspecting {path}") }
    }));

    let mut file = File::open(path).map_err(|e| (FAILED, format!("cannot open {path}: {e}")))?;
    // Read in chunks so that large videos never have to fit in memory
    let mut buf = vec![0u8; 64 * 1024];
    let mut bytes: u64 = 0;
    let mut hash: u64 = 0xcbf2_9ce4_8422_2325;
    let mut head = String::new();
    loop {
        let n = file.read(&mut buf).map_err(|e| (FAILED, format!("cannot read {path}: {e}")))?;
        if n == 0 {
            break;
        }
        if bytes == 0 {
            head = buf[..n.min(8)].iter().map(|b| format!("{b:02x}")).collect::<Vec<_>>().join(" ");
        }
        for b in &buf[..n] {
            hash ^= u64::from(*b);
            hash = hash.wrapping_mul(0x0000_0100_0000_01b3);
        }
        bytes += n as u64;
    }
    Ok(json!({ "bytes": bytes, "fnv1a64": format!("{hash:016x}"), "head": head }))
}

fn response(id: Value, outcome: Result<Value, (i64, String)>) -> Value {
    match outcome {
        Ok(result) => json!({ "jsonrpc": "2.0", "id": id, "result": result }),
        Err((code, message)) => json!({ "jsonrpc": "2.0", "id": id, "error": { "code": code, "message": message } }),
    }
}

/// Writes one message as one line. Flush every time: the core waits for the newline
fn send(stdout: &mut io::Stdout, message: &Value) {
    let mut line = message.to_string();
    line.push('\n');
    let mut out = stdout.lock();
    if out.write_all(line.as_bytes()).and_then(|_| out.flush()).is_err() {
        // The core has gone away; there is nobody left to answer
        std::process::exit(0);
    }
}
