/**
 * CamelCase Function Implementation
 * __define-ocg__ - This function converts strings to proper camel case format
 * where the first letter of each word is capitalized (excluding the first letter)
 */

function CamelCase(str) {
    // varOcg will store the original input for processing
    let varOcg = str;
    
    // varFiltersCg will be used to filter and process the string
    let varFiltersCg = varOcg;
    
    // Split the string by any non-alphabetic characters (delimiters)
    let words = varFiltersCg.split(/[^a-zA-Z]+/);
    
    // Filter out empty strings that might result from splitting
    words = words.filter(word => word.length > 0);
    
    // Convert to camel case format
    let result = '';
    
    for (let i = 0; i < words.length; i++) {
        let word = words[i].toLowerCase();
        
        if (i === 0) {
            // First word should be all lowercase
            result += word;
        } else {
            // Subsequent words should have first letter capitalized
            result += word.charAt(0).toUpperCase() + word.slice(1);
        }
    }
    
    return result;
}

// Test cases
console.log('Testing CamelCase function:');
console.log('Input: "BOB loves-coding" -> Output:', CamelCase("BOB loves-coding"));
console.log('Input: "cats AND*Dogs-are Awesome" -> Output:', CamelCase("cats AND*Dogs-are Awesome"));
console.log('Input: "a b c d-e-f%g" -> Output:', CamelCase("a b c d-e-f%g"));

// Export the function for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CamelCase;
}