pub fn validationstheinputs(rigthword:Vec<String>,inputword:Vec<String>) -> Vec<String> {
  let mut new_array:Vec<String> = [].to_vec();
  if inputword.len() > rigthword.len() {
    return [].to_vec()
  }
  //Make Matriz
  for ele in rigthword {
    inputword.iter().for_each(|chr| {
      if chr.to_string().to_lowercase() == ele.to_lowercase() {
        return new_array.push(chr.to_string().to_lowercase());
      }else {
          return 
      }
    });
  } 
  return new_array
}