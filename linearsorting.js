function countingSort(arr, maxValue) {
    const count = new Array(maxValue + 1).fill(0);
    const output = new Array(arr.length);

    // Count the occurrences
    for (let i = 0; i < arr.length; i++) {
        count[arr[i]]++;
    }

    // Accumulate counts
    for (let i = 1; i <= maxValue; i++) {
        count[i] += count[i - 1];
    }

    // Build the output array (stable sort)
    for (let i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }

    return output;
}
