let days = {
  resources: [
    {
      name: "Course Syllabus",
      url: "syllabus"
    }
  ],
  assignments: {
    homework: [
      // {
      //   name: "Hwk 1 (written)",
      //   title: "The Relational Model",
      //   url: "hwk1.rel/",
      //   due: "9/11/2026", // wk2, friday
      // },
    ],
    labs: [
    ],
  },
  lectures: [
    // wk 1
    "<strong>MLK Day<br/>(no class)</strong>",
    "Course syllabus; setting expectations; Start Git",
    "",
    // wk 2
    "Git: ignoring, undoing; Git Lab 1",
    "Github: pulling, pushing; Git Lab on braching",
      "Reading: <a href='https://drive.google.com/file/d/1uh_EGzpqH4xVik-L-jJVr2QsKESkXXVN/view?usp=drive_link'>Babylonian Mathematics</a>" + "<br>" + 
      "Reading: <a href='https://drive.google.com/file/d/1YMTwtQwo0hKZcMlnGkwGc0MscgLVi4x7/view?usp=drive_link'>Ancient Bablyonian Algos</a>" + "<br>" +
      "Lab: <a href='../cs220/lab.git1'>Git Lab 1</a>" + "<br>" +
      "Lab: <a href='../cs220/lab.git2'>Git Lab 2</a>"
    ,
    // wk 3
    "Discussion: Ancient Babylonians",
    "Work or Scrutiny: odds #1",
      "Reading: <a href='https://drive.google.com/file/d/1Gc2KJQo67vMR6yNgouRqii7we0mlHA2F/view?usp=drive_link'>Rhind Papyrus</a>" + "<br>" +
      "",
    // wk 4
    "Discussion: Egyptian Multiplication", 
    "Work or Scrutiny: evens #1",
      "Reading: <a href='https://www.euclids-elements.org/elements/books/bookVII/propositions/propVII2/'>Elements Book VII Prop 2</a>" + "<br>" +  
      "",
    // wk 5
    "Discussion: Euclid", 
    "Work or Scrutiny: odds #2",
      "Reading: The Innovators, Chap 1, pg 7-33"
      ,
    // wk 6
    "Discussion: Babbage's Engines", // tech, resource, and data discussions
    "Work or Scrutiny: evens #2",
      "Reading: <a href='https://writings.stephenwolfram.com/2015/12/untangling-the-tale-of-ada-lovelace/'>Untangling the Tale of Ada Lovelace</a>"  + "<br>" +
      "Optional: <a href='https://www.fourmilab.ch/babbage/sketch.html'>Menabrea Translation</a>" + "<br>" +
      "",
    // wk 7
    "Discussion: A.A.L.",
    "Work or Scrutiny: odds #3",
      "Reading: The Innovators, Chap 2, pp 35-85" + "<br>" +
      "",
    // wk 8
    "<strong><emph>Spring break</emph></strong>",
    "<strong><emph>Spring break</emph></strong>",
      "",
    // wk 9
    "Discussion: Early computers",
    "Work or Scrutiny: evens #3",
      "Reading: The Innovators, Chap 3, pp 85-129",
    // wk 10
    "Show-n-Tell: evens",
    "Show-n-Tell: odds",
      "Reading: The Innovators, Chap 3, pp 85-129",
    // wk 11
    "Discussion: Early Programming",
    "Work or Scrutiny: odds #4",
      "Reading: The Innovators, Chap 4, pg 131-169",
    // wk 12
    "Discussion: Bell Labs, Transistor",
    "Work or Scrutiny: evens #4",
      "Reading: The Innovators, Chap 5, pg 171-199",
    // wk 13
    "Discussion: The Chip",
    "Work or Scrutiny: odds #5",
      "Reading: TBD (students)",
    // wk 14
    "Student-led topic",
    "Work or Scrutiny: evens #5",
      "Reading: TBD (students)",
    // wk 15
    "Student-led topic",
    "<strong><emph>No classes - Reading Period</emph></strong>",
      "<strong><emph>Saturday: Math/CS Day Presentations!</emph></strong>",
    // wk final
    "",
    "<strong>Final Reflections @ 2:00</strong>",
      ""
    ,
  ],
};


// print out the schedule to HTML
const schedule = new CourseCalendar("1/18/2027", days, MF);
schedule.generateHTMLResources();
schedule.generateHTMLAssigments();
schedule.generateHTMLCalendar();

