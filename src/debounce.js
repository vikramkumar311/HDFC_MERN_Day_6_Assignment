/**
 * Creates a debounced version of a function that delays invoking func until after delay milliseconds
 * have elapsed since the last time the debounced function was invoked.
 * 
 * @param {Function} fn - The function to debounce
 * @param {number} delay - The number of milliseconds to delay
 * @returns {Function} The debounced function
 */
export function debounce(fn, delay) {
    let timeoutId;
    
    return function debounced(...args) {
        // Clear the previous timeout if it exists
        clearTimeout(timeoutId);
        
        // Set a new timeout
        timeoutId = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
}
