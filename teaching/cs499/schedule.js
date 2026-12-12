let days = {
  resources: [
    {
      name: "Course Syllabus",
      url: "syllabus"
    }
  ],
  assignments: {
    homework: [
    ],
    labs: [
    ],
  },
  lectures: [
    // wk 1
    "<strong>MLK Day<br/>(no class)</strong>",
    "Course syllabus; setting expectations; start Git",
      "Lab: <a href='../cs220/lab.git1'>Git Lab 1</a>"
    ,
    // wk 2
    "Git: ignoring, undoing; Git Lab 1",
    "Github: pulling, pushing; Git Lab on braching",
      "Lab: <a href='../cs220/lab.git2'>Git Lab 2</a>"
    ,
    // wk 3
    "Discussion: Ancient Babylonians",
    "Work or Scrutiny: odds",
      "Reading: <a href='https://drive.google.com/drive/u/0/folders/19TvHQsPn1a_gqAUK1H0biZDQZ-VPRrkD'>Ancient Bablyonian Algos</a>" + "<br>" +
      "",
    // wk 4
    "Discussion: Egyptian Multiplication", // 
    "Work or Scrutiny: evens",
      "Reading: <a href='https://drive.google.com/drive/u/0/folders/1UZkWOCco53ALPhrhpQpDOhWO6cfkBWgo'>Rhind Papyrus</a>" + "<br>" +
      "",
    // wk 5
    "Discussion: Euclid", // 
    "Work or Scrutiny: odds",
      "Reading: "
      ,
    // wk 6
    "Discussion: Ada and Babbage", // tech, resource, and data discussions
    "Work or Scrutiny: evens",
      "Reading: Innovators Chap 1"
      ,
    // wk 7
    "Screening: Calculating Ada",
    "Work or Scrutiny: odds",
      "",
    // wk 8
    "<strong><emph>Spring break</emph></strong>",
    "<strong><emph>Spring break</emph></strong>",
      "",
    // wk 9
    "Show-n-Tell: evens",
    "Show-n-Tell: odds",
      "",
      // wk 10
    "Discussion: Early Computers",
    "Work or Scrutiny: evens",
      "Reading: ",
    // wk 11
    "Discussion: Bell Labs, Transistor",
    "Work or Scrutiny: odds",
      "Reading: ",
    // wk 12
    "Screening: Fairchild Semiconductors",
    "Work or Scrutiny: evens",
      "",
    // wk 13
    "Team-led discussion: Topic TBD",
    "Work or Scrutiny: odds",
      "Reading: ",
    // wk 14
    "Team-led discussion: Topic TBD",
    "Work or Scrutiny: evens",
      "Reading: ",
    // wk 15
    "Team-led discussion: Topic TBD",
    "No classes - Reading Period",
      "Saturday: Math/CS Day Presentations!",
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

