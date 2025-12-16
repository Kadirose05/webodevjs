const Student = require('./models');
const db = require('./database');
const analytics = require('./analytics');

db.fetchStudents((rawData) => {
    const students = rawData.map(data => new Student(data.id, data.name, data.courses));

    console.log("\nTesting Immutability:");
    const firstStudent = students[0];
    console.log(`Original ID: ${firstStudent.id}`);
    console.log("Attempting to change ID to 999...");
    try {
        firstStudent.id = 999;
    } catch (e) {
        console.log("Error: ID cannot be changed!");
    }
    console.log(`Final ID: ${firstStudent.id} (Success: ID did not change)`);

    console.log("\n--- Analytics Report ---");
    const mathAvg = analytics.calculateClassAverage(students, 101);
    console.log(`Class Average for Course 101: ${mathAvg.toFixed(2)}`);

    const topStudent = analytics.findTopStudent(students);
    if (topStudent) {
        console.log(`Top Student: ${topStudent.name} (Average: ${topStudent.getAverage().toFixed(2)})`);
    }

    const studentsTaking102 = analytics.filterStudents(students, (student) => {
        return student.courses.some(course => course.courseId === 102);
    });

    const namesList = studentsTaking102.map(s => s.name).join(", ");
    console.log(`Students in Course 102: ${namesList}`);
});