// Test Case Result Counter

// After a test suite runs, you receive an array of test results (strings: "pass", "fail", "skip"). 
// Write a JavaScript program using a for loop that counts how many tests passed, failed, and were skipped. 
// Print a test report with total tests, counts, pass rate percentage, 
// and a verdict (all passed → ready for release, ≤2 failures → review, >2 failures → block release).


let testResults = ["pass", "pass", "fail", "pass", "skip", "pass", "fail", "pass"];

let passCount = 0;
let failCount = 0;
let skipCount = 0;

// Counting test results using for loop
for (let i = 0; i < testResults.length; i++) {
    if (testResults[i] === "pass") {
        passCount++;
    } else if (testResults[i] === "fail") {
        failCount++;
    } else if (testResults[i] === "skip") {
        skipCount++;
    }
}

let totalTests = testResults.length;

// Pass rate calculation
let passRate = ((passCount / totalTests) * 100).toFixed(2);

// Verdict logic
let verdict;

if (failCount === 0) {
    verdict = "Ready for release - All tests passed.";
} else if (failCount <= 2) {
    verdict = "Minor failures. Review before release.";
} else if (failCount > 2){
    verdict = "Major failures. Block release.";
}

// Print Test Report
console.log("TEST REPORT");
console.log("Total Tests :", totalTests);
console.log("Passed:", passCount);
console.log("Failed:", failCount);
console.log("Skipped:", skipCount);
console.log("Pass Rate:", passRate + "%");
console.log("VERDICT:", verdict);

// Output : 
// TEST REPORT
// Total Tests : 8
// Passed: 5
// Failed: 2
// Skipped: 1
// Pass Rate: 62.50%
// VERDICT: Minor failures. Review before release.