// الخطوة 2: الكلاس والتغليف (Encapsulation)
class Student {
  #grades;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    if (name === null || name.trim() === "") {
      throw new Error("من فضلك أدخل اسم الطالب أولاً!");
    }

    this.name = name.trim();
    this.grades = [grade1, grade2, grade3];
    this.attendance = attendance;
  }

  set grades(gradesArray) {
    let validGrades = [];

    for (let i = 0; i < gradesArray.length; i++) {
      let currentGrade = gradesArray[i];

      if (currentGrade === "" || currentGrade === null || isNaN(currentGrade)) {
        throw new Error(`خطأ: درجة المادة رقم (${i + 1}) مطلوبة ولا يمكن تركها فارغة.`);
      }

      let numericGrade = Number(currentGrade);

      if (numericGrade < 0 || numericGrade > 100) {
        throw new Error(`خطأ: درجة المادة رقم (${i + 1}) يجب أن تكون بين 0 و 100.`);
      }

      validGrades.push(numericGrade);
    }

    this.#grades = validGrades;
  }

  get grades() {
    return this.#grades;
  }

  set attendance(value) {
    if (value === "" || value === null || isNaN(value)) {
      throw new Error("خطأ: يرجى إدخال نسبة الحضور.");
    }

    let numericAttendance = Number(value);

    if (numericAttendance < 0 || numericAttendance > 100) {
      throw new Error("خطأ: نسبة الحضور يجب أن تكون رقم بين 0 و 100.");
    }

    this.#attendance = numericAttendance;
  }

  get attendance() {
    return this.#attendance;
  }

  calculateAverage() {
    let total = this.#grades.reduce(function (sum, grade) {
      return sum + grade;
    }, 0);
    return total / this.#grades.length;
  }
}
لشاشة (DOM & Try/Catch)
let studentsList = [];

const studentNameInput = document.getElementById("studentName");
const sub1Input = document.getElementById("sub1");
const sub2Input = document.getElementById("sub2");
const sub3Input = document.getElementById("sub3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyCommitteeBtn = document.getElementById("mercyCommitteeBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const mercyReportBox = document.getElementById("mercyReportBox");

function displayStudents() {
  if (studentsList.length === 0) {
    studentsListBox.innerHTML = `<p class="text-muted text-center my-2">لم يتم تسجيل أي طالب حتى الآن.</p>`;
    return;
  }

  let htmlContent = "";
  for (let i = 0; i < studentsList.length; i++) {
    let st = studentsList[i];
    let avg = st.calculateAverage().toFixed(1);

    htmlContent += `
      <div class="student-row d-flex justify-content-between align-items-center">
        <div>
          <span class="badge bg-primary me-2">${i + 1}</span>
          <strong>${st.name}</strong>
        </div>
        <div class="text-muted small">
          المتوسط: <span class="fw-bold text-dark">${avg}</span> |
          الحضور: <span class="fw-bold text-dark">${st.attendance}%</span>
        </div>
      </div>
    `;
  }

  studentsListBox.innerHTML = htmlContent;
}

addStudentBtn.onclick = function () {
  try {
    errorBox.classList.add("d-none");
    errorBox.innerText = "";

    let newStudent = new Student(
      studentNameInput.value,
      sub1Input.value,
      sub2Input.value,
      sub3Input.value,
      attendanceInput.value
    );

    studentsList.push(newStudent);
    displayStudents();

    studentNameInput.value = "";
    sub1Input.value = "";
    sub2Input.value = "";
    sub3Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.innerText = error.message;
    errorBox.classList.remove("d-none");
  }
};

// الخطوة 4: لجنة الرأفة (Filter, Map, Reduce)
mercyCommitteeBtn.onclick = function () {
  let strugglingStudents = studentsList.filter(function (student) {
    let avg = student.calculateAverage();
    return avg >= 40 && avg <= 49;
  });

  if (strugglingStudents.length === 0) {
    mercyReportBox.innerHTML = `
      <div class="alert alert-secondary mb-0 text-center">
        لا يوجد طلاب متعثرون (متوسط درجاتهم بين 40 و 49) حالياً.
      </div>
    `;
    return;
  }

  let studentsAfterMercy = strugglingStudents.map(function (student) {
    return {
      name: student.name,
      updatedAvg: student.calculateAverage() + 5
    };
  });

  let sumOfAverages = studentsAfterMercy.reduce(function (total, item) {
    return total + item.updatedAvg;
  }, 0);

  let finalGeneralAverage = sumOfAverages / studentsAfterMercy.length;

  let studentNames = studentsAfterMercy.map(function (item) {
    return item.name;
  }).join(" - ");

  mercyReportBox.innerHTML = `
    <div class="alert alert-success mb-0">
      <h6 class="fw-bold mb-2">تقرير لجنة الرأفة النهائي:</h6>
      <p class="mb-1"><strong>عدد الطلاب المتعثرين:</strong> ${studentsAfterMercy.length} طالب</p>
      <p class="mb-1"><strong>أسماء الطلاب المستفيدين:</strong> ${studentNames}</p>
      <p class="mb-0"><strong>المتوسط العام لدرجاتهم بعد الرأفة:</strong> ${finalGeneralAverage.toFixed(2)}</p>
    </div>
  `;
};
