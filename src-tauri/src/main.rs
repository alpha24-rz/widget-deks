#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use sysinfo::System;
use serde::Serialize;

#[derive(Serialize)]
struct RamInfo {
    percentage: String,
    used: String,
    total: String,
}

#[tauri::command]
fn get_cpu_usage() -> f32 {
    let mut sys = System::new_all();
    sys.refresh_cpu();
    sys.global_cpu_info().cpu_usage()
}

#[tauri::command]
fn get_ram_info() -> RamInfo {
    let mut sys = System::new_all();
    sys.refresh_memory();
    
    let total = sys.total_memory();
    let used = sys.used_memory();
    let percentage = (used as f32 / total as f32) * 100.0;
    
    RamInfo {
        percentage: format!("{:.0}%", percentage),
        used: format!("{:.1} GB", used as f64 / (1024.0 * 1024.0 * 1024.0)),
        total: format!("{:.1} GB", total as f64 / (1024.0 * 1024.0 * 1024.0)),
    }
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_cpu_usage, get_ram_info])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}