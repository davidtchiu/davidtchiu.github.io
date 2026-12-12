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
      "",
    // wk 2
    "Git: ignoring, undoing; Git Lab 1",
    "Github: pulling, pushing; Git Lab on braching",
      ""
    ,
    // wk 3
    "Discussion: Ancient Babylonians",
    "Work or Scrutiny: odds",
      "",
    // wk 4
    "Discussion: Egyptian Multiplication", // 
    "Work or Scrutiny: evens",
      ""
    ,
    // wk 5
    "Discussion: Euclid", // 
    "Work or Scrutiny: odds",
      ""
      ,
    // wk 6
    "Discussion: Ada and Babbage", // tech, resource, and data discussions
    "Work or Scrutiny: evens",
      ""
      ,
    // wk 7
    "Screening: Calculating Ada",
    "Work or Scrutiny: odds",
      "",
    // wk 8
    "Show-n-Tell: evens",
    "Show-n-Tell: odds",
      "",
    // wk 9
    "<strong><emph>Spring break</emph></strong>",
    "<strong><emph>Spring break</emph></strong>",
      "",
      // wk 10
    "Discussion: Early Computers",
    "Work or Scrutiny: evens",
      "",
    // wk 11
    "Discussion: TBD",
    "Work or Scrutiny: odds",
      "",
    // wk 12
    "Discussion: TBD",
    "Work or Scrutiny: evens",
      "",
    // wk 13
    "Discussion: TBD",
    "Work or Scrutiny: odds",
      "",
    // wk 14
    "Discussion: TBD",
    "Work or Scrutiny: evens",
      "",
    // wk 15
    "Final push",
    "Final push",
      "",
    // wk final
    "<strong>Final Checkin @ 12:00</strong>",
      "",
      ""
    ,
  ],
};


// print out the schedule to HTML
const schedule = new CourseCalendar("1/18/2027", days, MF);
schedule.generateHTMLResources();
schedule.generateHTMLAssigments();
schedule.generateHTMLCalendar();

