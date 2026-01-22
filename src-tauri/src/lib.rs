// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
mod data_app;
mod utils_functions;

//exports
use data_app::wordlist::WORDLIST;
use utils_functions::get_random_string::{get_random_string,DataString};

use utils_functions::validations::validationstheinputs;

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[tauri::command]
fn confirmations_data(right_word:Vec<String>,input_word:Vec<String>) -> Vec<String>{
    println!("hola?");
    return validationstheinputs(right_word,input_word);
}

#[tauri::command]
fn obtain_string() -> DataString{
    let array_of_word: [&str; 10] = WORDLIST;
    return get_random_string(array_of_word)
}



#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet,obtain_string,confirmations_data])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
