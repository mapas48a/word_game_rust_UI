use std::collections::HashSet;

pub fn validationstheinputs(rigthword: Vec<String>, inputword: Vec<String>) -> Vec<String> {
    if inputword.len() > rigthword.len() {
        return vec![];
    }
    let right_set: HashSet<String> = rigthword.iter().map(|s| s.to_lowercase()).collect();
    let mut result: Vec<String> = Vec::new();
    for chr in &inputword {
        let lower_chr = chr.to_lowercase();
        if right_set.contains(&lower_chr) && !result.contains(&lower_chr) {
            result.push(lower_chr);
        }
    }
    result
}
