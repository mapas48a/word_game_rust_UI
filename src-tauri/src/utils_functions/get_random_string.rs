use rand;
use serde::Serialize;

#[derive(Serialize)]
pub struct DataString {
  word:String,
  first_char:char,
  last_char:char
}

pub fn get_random_string(array:[&str;10]) -> DataString
  {

  let random_index: usize = rand::random_range(0..=array.len() - 1);

  let word_random:String = array[random_index].to_string();
  
  let first_chr = word_random.chars().nth(0)
  .expect("hubo un error al recuperar el primer caracter");

  let last_chr = word_random.chars().nth(word_random.len() - 1)
  .expect("hubo un error al recuperar el ultimo caracter");
    println!("{first_chr},{word_random}");

  DataString {
     word: word_random, 
     first_char: first_chr,
     last_char:last_chr
    }
}
