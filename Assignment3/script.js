// Q1: Remove Indian states starting with a vowel using filter().
function statesWithoutVowelsAtStart() {
    const states = [
        "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
        "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
        "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
        "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
        "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
        "Uttar Pradesh", "Uttarakhand", "West Bengal"
    ];
    return states.filter(state => !/^[aeiou]/i.test(state));
}
function runQ1() {
    document.getElementById("out1").textContent =
        JSON.stringify(statesWithoutVowelsAtStart(), null, 2);
}

// Q2: Reverse the order of words.
function reverseWordOrder(str) {
    return str.trim().split(/\s+/).reverse().join(" ");
}
function runQ2() {
    document.getElementById("out2").textContent =
        reverseWordOrder("I love my India");
}

// Q3: Use splice() to change INDIA into INDONESIA.
function changeIndiaToIndonesia() {
    const letters = "INDIA".split("");
    letters.splice(3, 2, ..."ONESIA");
    return letters.join("");
}
function runQ3() {
    document.getElementById("out3").textContent = changeIndiaToIndonesia();
}

// Q4: Count vowels and consonants in a string.
function countVowelsAndConsonants(str) {
    if (str.length < 20) {
        throw new Error("Please enter at least 20 characters.");
    }
    const letters = str.match(/[a-z]/gi) || [];
    const vowels = letters.filter(letter => "aeiou".includes(letter.toLowerCase())).length;
    return { vowels, consonants: letters.length - vowels };
}
function runQ4() {
    const output = document.getElementById("out4");
    try {
        output.textContent = JSON.stringify(
            countVowelsAndConsonants(document.getElementById("q4input").value), null, 2
        );
    } catch (error) { output.textContent = error.message; }
}

// Q5: Replace a wrong word with the correct word.
function correctfn(string, wrong, correct) {
    return string.replace(wrong, correct);
}
function runQ5() {
    const sentence = document.getElementById("q5sentence").value;
    const wrong = document.getElementById("q5wrong").value;
    const correct = document.getElementById("q5correct").value;
    document.getElementById("out5").textContent =
        correctfn(sentence, wrong, correct);
}

// Q6: Return numbers greater than 5.
function greaterThanFive(inputArr) {
    return inputArr.filter(number => number > 5);
}
function runQ6() {
    const inputArr = [1, 2, 3, 9, 10, 7, 5, 4, 3];
    document.getElementById("out6").textContent =
        JSON.stringify(greaterThanFive(inputArr));
}

// Q7: Use map() and reduce() to calculate student averages.
function getStudentAverages(students) {
    return students.map(student => ({
        name: student.name,
        average: student.scores.reduce((total, score) => total + score, 0) /
            student.scores.length
    }));
}
function runQ7() {
    const students = [
        { name: "Ram", scores: [80, 70, 60] },
        { name: "Mohan", scores: [80, 70, 90] },
        { name: "Sai", scores: [60, 70, 80] },
        { name: "Hemang", scores: [90, 90, 80, 80] }
    ];
    document.getElementById("out7").textContent =
        JSON.stringify(getStudentAverages(students), null, 2);
}

// Q8: Repeatedly add digits until one digit remains.
function repeatedDigitSum(number) {
    if (!Number.isSafeInteger(number) || number < 0) {
        throw new Error("Enter a non-negative safe integer.");
    }
    while (number >= 10) {
        number = String(number)
            .split("")
            .reduce((sum, digit) => sum + Number(digit), 0);
    }
    return number;
}
function runQ8() {
    const value = Number(document.getElementById("q8input").value);
    const output = document.getElementById("out8");
    try { output.textContent = repeatedDigitSum(value); }
    catch (error) { output.textContent = error.message; }
}

// Q9: Count words in a paragraph.
function countWords(paragraph) {
    const trimmed = paragraph.trim();
    return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}
function runQ9() {
    document.getElementById("out9").textContent =
        countWords(document.getElementById("q9input").value);
}

// Q10: Reverse a string.
function reverseString(str) {
    return Array.from(str).reverse().join("");
}
function runQ10() {
    document.getElementById("out10").textContent =
        reverseString(document.getElementById("q10input").value);
}

// Q11: Calculate the average marks for each student object.
function getAverages(studentMarks) {
    return Object.fromEntries(
        Object.entries(studentMarks).map(([student, marks]) => {
            const values = Object.values(marks);
            const total = values.reduce((sum, mark) => sum + mark, 0);
            return [student, { average: total / values.length }];
        })
    );
}
function runQ11() {
    const studentMarks = {
        student1: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
        student2: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
        student3: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 }
    };
    document.getElementById("out11").textContent =
        JSON.stringify(getAverages(studentMarks), null, 2);
}
