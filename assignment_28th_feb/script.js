let students = [];

function calculateAverage(marks) {
  let sum = 0;
  for (let i = 0; i < marks.length; i++) {
    sum += marks[i];
  }
  return (sum / marks.length).toFixed(2);
}

function addStudent() {
  let name = document.getElementById("name").value;
  let m1 = parseFloat(document.getElementById("m1").value);
  let m2 = parseFloat(document.getElementById("m2").value);
  let m3 = parseFloat(document.getElementById("m3").value);

  let student = {
    name: name,
    marks: [m1, m2, m3]
  };

  students.push(student);
  displayStudents();
}

function displayStudents() {
  let output = document.getElementById("output");
  output.innerHTML = "";

  for (let i = 0; i < students.length; i++) {
    let avg = calculateAverage(students[i].marks);
    output.innerHTML += "<p>" + students[i].name + " - Average: " + avg + "</p>";
  }
}